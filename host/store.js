import { randomUUID } from 'node:crypto';
import { z } from 'zod';

const MAX_BODY = 256 * 1024;
const MAX_TOTAL_BODY = 16 * 1024 * 1024;
const MAX_NOTES = 4000;
const MAX_FOLDERS = 256;
const MAX_FOLDER_DEPTH = 5;
const folderDefaults = { parentId: null, sortBy: 'updatedAt', sortOrder: 'desc' };
const defaultFolder = { id: 'notes', name: 'Notes', ...folderDefaults };
// v1 files predate nesting, sort preferences, and creation timestamps.
const readFolder = folder => ({ ...folderDefaults, ...folder });
const readNote = note => ({ ...note, createdAt: note.createdAt ?? note.updatedAt });

// Accept only the editor's serialization. The browser also filters HTML before display.
const allowedTag = /<(?:ul data-list-style="dash"|ul data-checklist="true"|span data-color="(?:default|#000000|#6b7280|#dc2626|#ea580c|#16a34a|#2563eb|#9333ea)"|span data-highlight="(?:none|#fef08a|#fed7aa|#bbf7d0|#bfdbfe|#fecdd3|#e9d5ff)"|\/span|li data-checked="(?:true|false)"|\/?(?:p|div|b|i|u|s|strong|em|strike|h1|h2|h3|blockquote|ol|ul|li)|br\s*\/?)>/y;
export function validBody(body) {
  if (Buffer.byteLength(body, 'utf8') > MAX_BODY || body.includes('\0')) return false;
  let pos = body.indexOf('<');
  while (pos !== -1) {
    allowedTag.lastIndex = pos;
    if (!allowedTag.test(body)) return false;
    pos = body.indexOf('<', allowedTag.lastIndex);
  }
  return true;
}
function escapePlainText(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\r\n?|\n/g, '<br>');
}
const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
const name = z.string().trim().min(1).max(80).regex(/^[^\u0000-\u001f\u007f]+$/);
const title = z.string().max(256).regex(/^[^\u0000]*$/);
const body = z.string().refine(validBody);
const pinned = z.boolean();
const version = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);
const when = z.iso.datetime();
const parentId = id.nullable().optional();
const sortBy = z.enum(['default', 'createdAt', 'updatedAt', 'title']);
const sortOrder = z.enum(['asc', 'desc']);
const folderSchema = z.strictObject({ id, name, parentId, sortBy: sortBy.optional(), sortOrder: sortOrder.optional() });
const noteSchema = z.strictObject({ id, folderId: id, title, body, pinned, createdAt: when.optional(), updatedAt: when, deletedAt: when.nullable(), version });
// Compatibility: retain the existing on-disk domain so renaming never creates an empty library.
export const domainSpec = {
  name: 'local_os_notes', version: 1, layout: 'single',
  tables: { folders: { valueSchema: folderSchema }, notes: { valueSchema: noteSchema } },
};
const fields = { folderId: id.optional(), title: title.optional(), body: body.optional(), pinned: pinned.optional() };
const target = { id, expectedVersion: version };
// appendText accepts untrusted plain text. Keep NUL out before it is escaped into HTML.
const plainText = z.string().refine(text => !text.includes('\0'));
const operations = {
  list: {}, listTargets: {}, get: { id }, create: fields, appendText: { id, text: plainText }, appendFragment: { id, body }, update: { ...target, ...fields }, trash: target, restore: target,
  deletePermanently: target, createFolder: { name, parentId }, renameFolder: { id, name }, removeFolder: { id, trashContents: z.boolean().optional() }, setFolderSort: { id, sortBy, sortOrder },
};
export const actions = Object.keys(operations);
const inputSchema = z.discriminatedUnion('action', Object.entries(operations).map(([action, shape]) => z.strictObject({ action: z.literal(action), ...shape })));
const ok = fields => ({ ok: true, ...fields });
export const fail = (code, message, extra = {}) => ({ ok: false, code, message, ...extra });

export class Notebook {
  #domain;
  #notes;
  #folders;
  #queue = Promise.resolve();
  #closed = false;
  #totalBytes = 0;

  static async open(storageDomain) {
    const domain = await storageDomain.open(domainSpec);
    try {
      const store = new Notebook(domain);
      if (!store.#folders.get(defaultFolder.id)) {
        if (store.#notes.size || store.#folders.size) throw new Error('The notebook is missing its default folder.');
        await store.#folders.put(defaultFolder.id, { ...defaultFolder });
      }
      return store;
    } catch (error) {
      await domain.close();
      throw error;
    }
  }

  constructor(domain) {
    this.#domain = domain;
    this.#folders = domain.table('folders');
    this.#notes = domain.table('notes');
    for (const [key, folder] of this.#folders.entries()) {
      if (key !== folder.id) throw new Error('The stored folder ID is inconsistent.');
      this.#folderDepth(folder); // Reject cycles, dangling parents and corrupt over-depth paths.
    }
    for (const [key, note] of this.#notes.entries()) {
      if (key !== note.id || !this.#folders.get(note.folderId)) throw new Error('The stored note or folder reference is inconsistent.');
      this.#totalBytes += Buffer.byteLength(note.body);
    }
  }

  // All preconditions and the corresponding durable write share one Host queue.
  run(input, signal) {
    if (this.#closed) return Promise.resolve(fail('unavailable', 'The notebook is closed.'));
    const checked = inputSchema.safeParse(input);
    if (!checked.success) {
      const field = checked.error.issues[0]?.path.join('.') || 'request';
      return Promise.resolve(fail('invalid', `Invalid ${field}. Check the action, field types, length and supported HTML.`));
    }
    const task = this.#queue.then(async () => {
      signal?.throwIfAborted();
      try { return await this.#perform(checked.data); }
      catch { return fail('storage_error', 'The notebook storage is unavailable. Reload before retrying.'); }
    });
    this.#queue = task.then(() => {}, () => {});
    return task;
  }

  async close() {
    this.#closed = true;
    await this.#queue;
    await this.#domain.close();
  }

  #snapshot() {
    return { folders: [...this.#folders.entries()].map(([, f]) => readFolder(f)), notes: [...this.#notes.entries()].map(([, n]) => readNote(n)) };
  }

  async #perform(input) {
    const { action } = input;
    if (action === 'list') return ok(this.#snapshot());
    if (action === 'listTargets') {
      const targets = [...this.#notes.entries()]
        .map(([, note]) => note)
        .filter(note => note.deletedAt === null)
        .map(note => ({ id: note.id, title: note.title, folderId: note.folderId, updatedAt: note.updatedAt }))
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      return ok({ targets, folders: [...this.#folders.entries()].map(([, folder]) => readFolder(folder)) });
    }
    if (action.endsWith('Folder') || action === 'setFolderSort') return this.#changeFolder(input);
    if (action === 'create') {
      if (this.#notes.size >= MAX_NOTES) return fail('limit', 'The notebook has reached its note limit.');
      const now = new Date().toISOString();
      const note = { id: randomUUID(), folderId: input.folderId ?? 'notes', title: input.title ?? '', body: input.body ?? '', pinned: input.pinned ?? false, createdAt: now, updatedAt: now, deletedAt: null, version: 1 };
      return this.#putNote(note);
    }
    const stored = this.#notes.get(input.id);
    if (!stored) return fail('not_found', 'Note not found.');
    const current = readNote(stored);
    if (action === 'get') return ok({ note: current });
    if (action === 'appendText' || action === 'appendFragment') {
      if (current.deletedAt !== null) return fail('in_trash', 'Restore this note first.');
      if (!Number.isSafeInteger(current.version + 1)) return fail('limit', 'The note version limit has been reached.');
      // Both actions read the latest durable body inside run's queue. A fragment
      // has already passed the same strict body allowlist as create/update;
      // appendText deliberately remains escaped plain text in a new paragraph.
      const fragment = action === 'appendFragment' ? input.body : `<p>${escapePlainText(input.text)}</p>`;
      const note = { ...current, body: current.body + fragment, updatedAt: new Date().toISOString(), version: current.version + 1 };
      if (!validBody(note.body) || Buffer.byteLength(note.body, 'utf8') > MAX_BODY) return fail('limit', 'The note body has reached its size limit.');
      return this.#putNote(note, current);
    }
    if (current.version !== input.expectedVersion) return fail('conflict', 'This note changed. Reload it or keep your draft as a copy.', { current });
    if ((action === 'update' || action === 'trash') && current.deletedAt !== null) return fail('in_trash', 'Restore this note first.');
    if ((action === 'restore' || action === 'deletePermanently') && current.deletedAt === null) return fail('not_in_trash', 'This action requires a trashed note.');
    if (action === 'deletePermanently') {
      await this.#notes.delete(current.id);
      this.#totalBytes -= Buffer.byteLength(current.body);
      return ok({ id: current.id });
    }
    const updatedAt = new Date().toISOString();
    const note = { ...current, updatedAt, version: current.version + 1 };
    if (!Number.isSafeInteger(note.version)) return fail('limit', 'The note version limit has been reached.');
    if (action === 'update') {
      const keys = Object.keys(fields).filter(key => Object.hasOwn(input, key));
      if (!keys.length) return fail('invalid', 'Provide at least one field to update.');
      for (const key of keys) note[key] = input[key];
    } else note.deletedAt = action === 'trash' ? updatedAt : null;
    return this.#putNote(note, current);
  }

  async #putNote(note, old) {
    if (!this.#folders.get(note.folderId)) return fail('not_found', 'Folder not found.');
    const bytes = this.#totalBytes + Buffer.byteLength(note.body) - Buffer.byteLength(old?.body ?? '');
    if (bytes > MAX_TOTAL_BODY && bytes > this.#totalBytes) return fail('limit', 'The notebook has reached its storage limit.');
    await this.#notes.put(note.id, note);
    this.#totalBytes = bytes;
    return ok({ note });
  }

  #folderDepth(folder) {
    let depth = 1;
    while (folder.parentId != null) {
      folder = this.#folders.get(folder.parentId);
      if (!folder || ++depth > MAX_FOLDER_DEPTH) throw new Error('The stored folder hierarchy is inconsistent.');
    }
    return depth;
  }

  async #trashFolderTree(id) {
    const folders = [...this.#folders.entries()];
    const subtree = new Set([id]);
    for (const parent of subtree) {
      for (const [key, folder] of folders) if (folder.parentId === parent) subtree.add(key);
    }
    if (subtree.has(defaultFolder.id)) return fail('protected', 'The default folder is protected.');
    const notes = [...this.#notes.entries()].filter(([, n]) => subtree.has(n.folderId));
    if (notes.some(([, n]) => !Number.isSafeInteger(n.version + 1))) return fail('limit', 'The note version limit has been reached.');
    const now = new Date().toISOString();
    // No cross-table transactions: detach notes first, then delete folders in one batch.
    // If a write fails, all references still resolve and retry ignores already detached notes.
    for (const [key, n] of notes) {
      await this.#notes.put(key, { ...readNote(n), folderId: defaultFolder.id, deletedAt: n.deletedAt ?? now, updatedAt: now, version: n.version + 1 });
    }
    await this.#folders.deleteMany([...subtree]);
    return ok({ id, ...this.#snapshot() });
  }

  async #changeFolder({ action, id, name, parentId = null, sortBy, sortOrder, trashContents }) {
    let folder;
    if (action === 'createFolder') {
      if(parentId===defaultFolder.id)parentId=null;
      if (parentId !== null) {
        const parent = this.#folders.get(parentId);
        if (!parent) return fail('not_found', 'Parent folder not found.');
        if (this.#folderDepth(parent) === MAX_FOLDER_DEPTH) parentId = parent.parentId;
      }
      if (this.#folders.size >= MAX_FOLDERS) return fail('limit', 'The notebook has reached its folder limit.');
      folder = { ...folderDefaults, sortBy:'default', id: randomUUID(), name, parentId };
    } else {
      const stored = this.#folders.get(id);
      if (!stored) return fail('not_found', 'Folder not found.');
      folder = readFolder(stored);
      if (action === 'setFolderSort') {
        Object.assign(folder, { sortBy, sortOrder });
      } else {
        if (id === defaultFolder.id) return fail('protected', 'The default folder is protected.');
        if (action === 'removeFolder') {
          if (trashContents) return this.#trashFolderTree(id);
          if ([...this.#folders.entries()].some(([, f]) => f.parentId === id)) return fail('folder_not_empty', 'The folder contains subfolders.');
          if ([...this.#notes.entries()].some(([, n]) => n.folderId === id)) return fail('folder_not_empty', 'The folder contains notes, including those in Trash.');
          await this.#folders.delete(id);
          return ok({ id });
        }
        folder.name = name;
      }
    }
    if (name !== undefined) {
      const foldedName = name.normalize('NFC').toLowerCase();
      if ([...this.#folders.entries()].some(([key, f]) => key !== id && key !== defaultFolder.id && (f.parentId ?? null) === folder.parentId && f.name.normalize('NFC').toLowerCase() === foldedName)) return fail('duplicate', 'A sibling folder already has that name.');
    }
    await this.#folders.put(folder.id, folder);
    return ok({ folder });
  }
}
