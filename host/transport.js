import { actions, fail } from './store.js';

const requestByteLimit = 2 * 1024 * 1024;
const statuses = { invalid: 400, not_found: 404, conflict: 409, duplicate: 409, folder_not_empty: 409, protected: 409, not_in_trash: 409, in_trash: 409, limit: 413, unavailable: 503, storage_error: 503 };
const json = (result, status) => Response.json(result, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nnotefoldiff' } });

export function notesRoute(notebook) {
  return {
    path: '/api/local-notefold/v1', methods: ['POST'], requestBody: 'streaming',
    async fetch(request) {
      if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
        return json(fail('invalid', 'Send application/json.'), 415);
      }
      const tooLarge = () => json(fail('limit', 'Request is too large.'), 413);
      if (Number(request.headers.get('content-length')) > requestByteLimit) return tooLarge();
      const reader = request.body?.getReader();
      if (!reader) return json(fail('invalid', 'A JSON request is required.'), 400);
      let input;
      try {
        const chunks = [];
        let bytes = 0;
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          bytes += value.byteLength;
          if (bytes > requestByteLimit) {
            await reader.cancel();
            return tooLarge();
          }
          chunks.push(value);
        }
        input = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks, bytes)));
      } catch { return json(fail('invalid', 'Invalid UTF-8 or JSON request.'), 400); }
      finally { reader.releaseLock(); }
      const result = await notebook.run(input, request.signal);
      return json(result, result.ok ? 200 : (statuses[result.code] ?? 500));
    },
  };
}

function omitBody({ body, ...metadata }) { return metadata; }

export function notesTool(notebook) {
  return {
    name: 'notefold',
    description: 'Read and edit the local Host notebook shared across sessions. listTargets returns undeleted note targets without bodies for safe selection. appendText appends escaped plain text without an expectedVersion. appendFragment appends allowlisted HTML from body to the latest note in the Host queue, without get/update or expectedVersion, preserving supported lists, emphasis and paragraphs. list returns note metadata, including Trash. Get returns the note and a page of HTML. Only deletePermanently removes a trashed note irreversibly. removeFolder only removes empty folders unless trashContents is explicitly true.',
    parameters: {
      type: 'object', required: ['action'], additionalProperties: false,
      properties: {
        action: { type: 'string', enum: actions },
        id: { type: 'string', description: 'Target note or folder ID.' },
        expectedVersion: { type: 'integer', description: 'Latest observed note version for update, trash, restore and deletePermanently.' },
        folderId: { type: 'string', description: 'Destination folder for create or update. Create defaults to notes.' },
        title: { type: 'string', description: 'Plain text, up to 256 UTF-16 code units.' },
        body: { type: 'string', description: 'For create/update, the full body; for appendFragment, a strictly allowlisted HTML fragment appended verbatim to the latest body under the Host queue (no expectedVersion). Up to 256 KiB using p/div/br/b/i/u/s/strong/em/strike/h1/h2/h3/blockquote/ol/ul/li and closing /span. A span must have exactly one data-color="default|#000000|#6b7280|#dc2626|#ea580c|#16a34a|#2563eb|#9333ea" OR exactly one data-highlight="none|#fef08a|#fed7aa|#bbf7d0|#bfdbfe|#fecdd3|#e9d5ff" attribute; bare span, style/class/events, unknown values, and both attributes are rejected. ul data-list-style="dash" or ul data-checklist="true" are the only permitted ul attributes; li data-checked="true|false" is the only permitted li attribute.' },
        text: { type: 'string', description: 'Plain text for appendText. HTML is escaped, line breaks are kept, and the text is added as a new paragraph.' },
        pinned: { type: 'boolean' },
        trashContents: { type: 'boolean', description: 'For removeFolder only: true removes the folder and all descendants and moves their notes to Trash in the default Notes folder. Omit to refuse nonempty folders.' },
        name: { type: 'string', description: 'Folder name for createFolder or renameFolder.' },
        parentId: { anyOf: [{ type: 'string' }, { type: 'null' }], description: 'Parent for createFolder. Omit or use null for a root folder. Under a fifth-level folder, creates a sibling instead.' },
        sortBy: { type: 'string', enum: ['default', 'createdAt', 'updatedAt', 'title'], description: 'Sort field for setFolderSort; default inherits the global field (Date edited for All notes). Provide both sort fields.' },
        sortOrder: { type: 'string', enum: ['asc', 'desc'], description: 'Direction for setFolderSort.' },
        offset: { type: 'integer', description: 'List note offset (100 per page) or get HTML offset (8192 UTF-16 code units per page). Default 0.' },
      },
    },
    output: { schema: { type: 'object', properties: { ok: { type: 'boolean' } }, required: ['ok'], additionalProperties: true }, render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }] },
    async execute({ offset, ...input }, exec) {
      if (offset !== undefined && ((!['list', 'get'].includes(input.action)) || !Number.isSafeInteger(offset) || offset < 0)) return fail('invalid', 'Provide a nonnegative offset for list or get only.');
      const start = offset ?? 0;
      const result = await notebook.run(input, exec.signal);
      if (result.current) return { ...result, current: omitBody(result.current) };
      if (!result.ok) return result;
      if (input.action === 'removeFolder') return { ok: true, id: result.id };
      if (input.action === 'list') {
        const notes = result.notes.slice(start, start + 100).map(omitBody);
        return { ok: true, folders: result.folders, notes, nextOffset: start + notes.length < result.notes.length ? start + notes.length : null };
      }
      if (input.action === 'get') {
        const body = result.note.body.slice(start, start + 8192);
        return { ok: true, note: { ...result.note, body }, nextOffset: start + body.length < result.note.body.length ? start + body.length : null };
      }
      return result.note ? { ok: true, note: omitBody(result.note) } : result;
    },
  };
}
