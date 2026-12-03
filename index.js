import Schema from '@deepseek-ai/schemastery';
import { isAbsolute, resolve } from 'node:path';
import { Notebook, fail } from './host/store.js';
import { notesRoute, notesTool } from './host/transport.js';

export const inject = ['storageDomain', 'connection', 'tools', 'sandboxPolicy'];
export const Config = Schema.object({
  agentWorkspaces: Schema.array(Schema.string()).default([]).description('Absolute workspace paths whose local root agents may access the entire notebook. Empty disables agent access. Read-only sessions may only list or get.'),
});

export async function apply(ctx, config = {}) {
  const roots = new Set((config.agentWorkspaces ?? []).map(path => {
    if (!isAbsolute(path) || path.includes('\0')) throw new Error('agentWorkspaces entries must be absolute local workspace paths.');
    return resolve(path);
  }));
  const store = await Notebook.open(ctx.storageDomain);
  ctx.effect(() => () => store.close());
  ctx.effect(() => ctx.connection.fetch.register(notesRoute(store)));
  if (!roots.size) return;

  function trusted(agent) {
    const session = agent?.session;
    const header = session?.header;
    if (!header?.cwd || header.parentSession || header.origin === 'subagent' || !roots.has(resolve(header.cwd))) return false;
    // GUI records non-owner callers on user messages. Never let a shared conversation
    // obtain profile data, even when its workspace also has local agent access.
    return !session.snapshotEvents().some(event => event.type === 'user/message' && event.data.source?.principal !== undefined);
  }
  const tool = notesTool(store);
  const execute = tool.execute;
  tool.execute = (input, exec) => {
    if (!trusted(exec.agent)) return Promise.resolve(fail('forbidden', 'Agent access is not enabled for this local workspace and session.'));
    if (!['list', 'listTargets', 'get'].includes(input.action) && ctx.sandboxPolicy.resolve({ session: exec.agent.session }).mode === 'read-only') {
      return Promise.resolve(fail('forbidden', 'The session is read-only.'));
    }
    return execute(input, exec);
  };
  ctx.effect(() => ctx.tools.register(tool, { when: ({ agent }) => trusted(agent) }));
}
