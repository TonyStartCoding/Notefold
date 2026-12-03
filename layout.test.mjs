import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=name=>readFile(new URL('./'+name,import.meta.url),'utf8');
const resize=await read('src/resize.js');
const {notePaneWidth,notePaneWidths}=Function(resize+';return {notePaneWidth,notePaneWidths}')();

test('pane widths clamp independently to 200–300px and round fractional input',()=>{
  assert.equal(notePaneWidth(99),200);assert.equal(notePaneWidth(900),300);
  assert.equal(notePaneWidth(245.8),246);
  assert.deepEqual(notePaneWidths({folders:199,list:301}),{folders:200,list:300});
  assert.deepEqual(notePaneWidths({folders:300,list:200}),{folders:300,list:200});
});
test('missing or corrupted saved widths restore safe defaults',()=>{
  for(const value of [null,undefined,{},false,'200',{folders:'250',list:NaN},{folders:Infinity,list:-Infinity}])
    assert.deepEqual(notePaneWidths(value),{folders:220,list:260});
});
test('splitters preserve keyboard and pointer accessibility without document listeners',()=>{
  assert.match(resize,/role:'separator'/);assert.match(resize,/'aria-orientation':'vertical'/);
  assert.match(resize,/'aria-valuemin':200,'aria-valuemax':300/);
  for(const key of ['ArrowLeft','ArrowRight','Home','End'])assert.ok(resize.includes(key));
  assert.match(resize,/onPointerCancel:finish,onLostPointerCapture:finish/);
  assert.match(resize,/setPointerCapture/);assert.doesNotMatch(resize,/document\.addEventListener/);
});
test('layout applies independent widths, hides splitters in single-pane mode, and removes inactive row stripe',async()=>{
  const panel=await read('src/panel.js'),css=await read('src/panel.css'),library=await read('src/library.css');
  assert.match(panel,/paneResizer\('folders'\)/);assert.match(panel,/paneResizer\('list'\)/);
  assert.match(css,/grid-template-columns:var\(--notefold-folders-width,220px\) var\(--notefold-list-width,260px\)/);
  assert.match(css,/@container notefoldotes \(max-width:580px\)\{\.notefold-pane-resize\{display:none\}/);
  assert.match(css,/padding-inline-end:var\(--notefold-resize-hit\)/);
  assert.doesNotMatch(library,/box-shadow:inset 2px/);
  assert.match(css,/data-window-focused=true\] \.notefold-list:focus-within/);
  assert.match(panel,/window\.removeEventListener\('blur',blur\)/);
  assert.match(panel,/headerBefore:/);assert.match(panel,/headerAfter:/);
  assert.match(panel,/onContextMenu:e=>openMenu\(e,'note'/);assert.doesNotMatch(panel,/notefold-note-more/);
  assert.doesNotMatch(panel,/className:'notefold-list-foot'/);assert.match(css,/notefold-list-foot-removed\{display:none/);
  assert.match(await read('src/design-system.css'),/body\[data-ds-dark-theme\]/);assert.match(css,/height:52px/);assert.match(css,/min-height:52px;height:auto/);assert.doesNotMatch(css,/\.notefold-list-head\{height:52px/);assert.match(css,/editor-min:320px/);assert.match(css,/min-width:901px\) and \(max-width:1100px\)/);assert.match(css,/prefers-reduced-motion:reduce/);assert.match(css,/margin-inline-start:auto;text-align:end/);assert.match(panel,/aria-label':t\(state\.problem\?\.draftId\?'unsaved'/);assert.match(css,/\.notefold-status>span\{display:none\}/);
});

test('tag index updates and offers localized context operations',async()=>{
  const panel=await read('src/panel.js'),navigation=await read('src/navigation.js');
  assert.match(panel,/onContextMenu:e=>openMenu\(e,'tag'/);
  assert.match(panel,/setTagSort/);assert.match(panel,/updateTagReferences/);
  assert.match(navigation,/kind==='tag'/);for(const key of ['renameTag','deleteTag','sort'])assert.match(navigation,new RegExp(key));
});

test('folder tree aligns icons and selected background across the full branch row',async()=>{
  const navigation=await read('src/navigation.js');
  const library=await read('src/library.css');
  assert.match(navigation,/notefold-disclose-placeholder/);
  assert.match(library,/\.notefold-folder>svg\s*\{width:var\(--notefold-side-hit\)/);
  assert.match(library,/notefold-branch:has\(\.notefold-folder\[aria-current\]\)/);
  assert.match(library,/flex:0 0 34px;width:34px/);
  assert.match((await read('src/panel.css')),/notefold-folders-body> \.notefold-folder\{padding-inline-start:12px\}/);
});
