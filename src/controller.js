async function notesRequest(input) {
  const send = window.__DSH_TRANSPORT__?.fetch ?? window.fetch.bind(window);
  const response = await send('api/local-notefold/v1', {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input)
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw Object.assign(new Error(result.message || `HTTP ${response.status}`), { code: result.code, current: result.current });
  return result;
}

// Lives with the plugin, so switching to another panel does not cancel a save.
function createNotebook(request, t) {
  let folders = [], notes = [], ready = false, problem = null, busy = false;
  const listeners = new Set(), drafts = new Map();
  let chain = Promise.resolve(), timer, snapshot;
  function publish() {
    snapshot = { folders, notes: notes.map(n => ({ ...n, ...drafts.get(n.id)?.patch })), ready, problem, busy, dirty: drafts.size > 0 };
    for (const notify of listeners) notify();
  }
  function queue(operation) {
    const next = chain.then(operation);
    chain = next.catch(() => {});
    return next;
  }
  function put(note) { notes = [...notes.filter(n => n.id !== note.id), note]; }
  function accept(action, result) {
    if (result.folders) { folders = result.folders; notes = result.notes; ready = true; }
    if (result.note) put(result.note);
    if (result.folder) folders = folders.some(f=>f.id===result.folder.id)
      ? folders.map(f=>f.id===result.folder.id ? result.folder : f) : [...folders,result.folder];
    if (action === 'deletePermanently') notes = notes.filter(n => n.id !== result.id);
    if (action === 'removeFolder') folders = folders.filter(f => f.id !== result.id);
  }
  async function flush() {
    while (drafts.size) {
      const [id, draft] = drafts.entries().next().value;
      const sent = draft.patch;
      try {
        const {note} = await request({ action: 'update', id, expectedVersion: draft.version, ...sent });
        put(note);
        if (sent === draft.patch) drafts.delete(id);
        else draft.version = note.version;
        publish();
      } catch (error) { error.draftId = id; throw error; }
    }
  }
  function run(work, flushFirst = true) {
    return queue(async () => {
      busy = true; publish();
      try {
        if (flushFirst) await flush();
        const result = await work(); problem = null; return result;
      } catch (error) { problem = error; return null; }
      finally { busy = false; publish(); }
    });
  }
  function save() { clearTimeout(timer); return run(() => true); }
  function edit(id, patch) {
    const base = notes.find(n => n.id === id);
    if (!base || base.deletedAt) return;
    let draft = drafts.get(id);
    if (!draft) { draft = {version: base.version, patch: {}, original: base}; drafts.set(id, draft); }
    draft.patch = {...draft.patch, ...patch}; publish();
    clearTimeout(timer); timer = setTimeout(save, 300);
  }
  function act(action, args = {}) {
    return run(async () => {
      const input = {...args, action};
      if (['trash','restore','deletePermanently','update'].includes(action)) input.expectedVersion = notes.find(n => n.id === args.id)?.version;
      const result = await request(input); accept(action, result); return result;
    });
  }
  function saveCopy() {
    return run(async () => {
      const id = problem?.draftId, draft = drafts.get(id);
      if (!draft) return;
      const patch = draft.patch, content = {...draft.original, ...patch};
      const result = await request({action: 'create', title: (content.title || t('untitled')).slice(0,180) + t('copySuffix'), body: content.body, folderId: 'notes'});
      put(result.note);
      if (draft.patch === patch) drafts.delete(id);
      else { drafts.delete(id); drafts.set(result.note.id, {version: result.note.version, patch: draft.patch, original: result.note}); }
      accept('list', await request({action:'list'})); return result;
    }, false);
  }
  publish();
  return {get: () => snapshot, subscribe(fn) {listeners.add(fn); return () => listeners.delete(fn);}, save, edit, act, saveCopy,
    dispose() { clearTimeout(timer); if (drafts.size) void save(); }};
}
