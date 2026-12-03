import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Only extract the pure policy helpers. No React factory, DOM, layout simulation
// or browser is instantiated here; behavior in actual contentEditable remains a
// manual integration acceptance item.
const source = await readFile(new URL('./src/editor.js', import.meta.url), 'utf8');
const controls = await readFile(new URL('./src/editor-controls.js',import.meta.url),'utf8');
const start = source.indexOf('function editorInputRule(');
const end = source.indexOf('\nfunction createEditor(', start);
const { rule, fits, partition, kind, attributes, canonicalColor, canonicalHighlight, tailClick } = Function(source.slice(start, end) + ';return {rule:editorInputRule,fits:editorToolbarFits,partition:editorListPartitions,kind:editorListKind,attributes:editorListAttributes,canonicalColor:editorCanonicalColor,canonicalHighlight:editorCanonicalHighlight,tailClick:editorTailClickPolicy};')();
const tagStart = source.indexOf('function editorTagContext(');
const tagEnd = source.indexOf('const editorColorPalette', tagStart);
const { tagContext, tagMatches } = Function((await readFile(new URL('./src/library.js',import.meta.url),'utf8'))+';'+source.slice(tagStart, tagEnd) + ';return {tagContext:editorTagContext,tagMatches:editorTagMatches};')();
const input = (more = {}) => ({ inputType: 'insertText', data: ' ', ...more });

test('tag context distinguishes active query from space-confirmed tag and filters existing tags', () => {
  assert.deepEqual(tagContext('正文 #项', 5, ['项目','其他']), {query:'项',start:3,confirmed:false,suggestions:['项目']});
  assert.equal(tagContext('正文 #项目', 6, ['项目']).confirmed, false);
  assert.equal(tagContext('正文 #项目 ', 7, ['项目']), null);
  assert.equal(tagContext('正文#项', 5, ['项目']), null);
  assert.deepEqual(tagMatches('#项目 and #two'), [{start:0,end:3,token:'#项目'},{start:8,end:12,token:'#two'}]);
});

test('tag picker exposes every matching existing tag and editor owns the localized context menu', () => {
  assert.deepEqual(tagContext('#',1,['项目','计划','其他']), {query:'',start:0,confirmed:false,suggestions:['项目','计划','其他']});
  assert.deepEqual(tagContext('正文 #',4,['项目','计划','其他']).suggestions,['项目','计划','其他']);
  assert.match(source,/onContextMenu: openEditMenu/);
  for(const label of ['editorUndo','editorRedo','editorCut','editorCopy','editorPaste','editorSelectAll']) assert.match(source,new RegExp(label));
  assert.match(source,/className:'notefold-edit-menu'/);
});

test('empty editor has no default copy and tag presentation remains transient', () => {
  assert.match(source,/placeholder: ''/);assert.match(source,/'data-placeholder': ''/);
  assert.match(source,/data-notefold-tag=active/);assert.match(source,/data-notefold-tag=confirmed/);
  assert.match(source,/querySelectorAll\('\[data-notefold-tag\]'\)/);assert.match(source,/cleanChildren/);
  assert.match(source,/scheduleTagPresentation\(\)/);assert.match(source,/data-notefold-tag=active\] \{ color:var\(--dsw-alias-label-secondary\)/);assert.match(source,/data-notefold-tag=confirmed\] \{ color:var\(--notefold-editor-accent\)/);
});

test('exact line-start 1. and dash space select distinct numbered and dashed lists', () => {
  assert.equal(rule(input({ prefix: '1.' })), 'ordered');
  assert.equal(rule(input({ prefix: '-' })), 'dash');
  for (const prefix of ['2.', '01.', '1)', ' 1.', ' -', '--', 'text -', '1. text', '#', '#tag', '##', '＃标签']) {
    assert.equal(rule(input({ prefix })), null, prefix);
  }
  assert.equal(rule(input({ prefix: '1.', data: '\u00a0' })), null);
  assert.equal(rule(input({ prefix: '-', list: 'ul' })), null);
});

test('composition, modifiers and range selections do not run structural shortcuts', () => {
  for (const guard of [{ composing: true }, { modified: true }, { collapsed: false }]) {
    assert.equal(rule(input({ prefix: '1.', ...guard })), null);
    assert.equal(rule({ inputType: 'insertParagraph', list: 'checklist', empty: true, ...guard }), null);
    assert.equal(rule({ inputType: 'deleteContentBackward', checkbox: true, ...guard }), null);
  }
});

test('checklist Enter splits filled items and exits empty items', () => {
  assert.equal(rule({ inputType: 'insertParagraph', list: 'checklist' }), 'split-list');
  assert.equal(rule({ inputType: 'insertParagraph', list: 'checklist', empty: true }), 'exit-list');
  assert.equal(rule({ inputType: 'insertLineBreak', list: 'checklist' }), null);
  assert.equal(rule({ inputType: 'insertParagraph' }), null);
});

test('ordered and toolbar-bullet Enter explicitly split lists; empty items exit', () => {
  for (const list of ['ol', 'ul', 'dash']) {
    assert.equal(rule({ inputType: 'insertParagraph', list }), 'split-list');
    assert.equal(rule({ inputType: 'insertParagraph', list, empty: true }), 'exit-list');
  }
});

test('repeated Enter policy for numbered items is split then exit, never an unordered-list action', () => {
  const actions=[
    rule({ inputType:'insertParagraph',list:'ol',empty:false }),
    rule({ inputType:'insertParagraph',list:'ol',empty:true }),
    rule({ inputType:'insertParagraph',list:'',empty:true }),
  ];
  assert.deepEqual(actions,['split-list','exit-list',null]);
  assert.equal(rule(input({prefix:'-'})),'dash');
  for(const list of ['ol', 'ul', 'dash', 'checklist'])assert.equal(rule(input({prefix:'-',list})),null);
});

test('list structural replacement does not pass through native insertHTML normalization', () => {
  // Source contract only: this does not instantiate or verify a browser DOM.
  const replace=source.slice(source.indexOf('    function replaceList('),source.indexOf('    function changeListItem('));
  assert.match(replace,/list\.replaceWith\(fragment\)/);
  assert.doesNotMatch(replace,/execCommand/);
  assert.doesNotMatch(replace,/data-notefold-caret/);
  const edit=source.slice(source.indexOf('    function changeListItem('),source.indexOf('    function format('));
  assert.match(edit,/clean\.cloneNode\(false\)/);
  assert.match(edit,/cleanItem\.after\(next\); out\.appendChild\(clean\)/);
  assert.doesNotMatch(edit,/createElement\('ul'\)/);
  const keyboard=source.slice(source.indexOf('    function keyDown('),source.indexOf('    function beforeInput('));
  assert.doesNotMatch(keyboard,/if\s*\(event\.repeat\)\s*return/);
});

test('Backspace at checklist start or on an empty task removes list semantics only', () => {
  assert.equal(rule({ inputType: 'deleteContentBackward', list: 'checklist', atStart: true }), 'exit-list');
  assert.equal(rule({ inputType: 'deleteContentBackward', list: 'checklist', empty: true }), 'exit-list');
  assert.equal(rule({ inputType: 'deleteContentBackward', list: 'checklist' }), null);
  assert.equal(rule({ inputType: 'deleteContentForward', list: 'checklist', atStart: true }), null);
  assert.equal(rule({ inputType: 'deleteContentForward', list: 'checklist', atStart: true, beforeCheckbox: true }), 'exit-list');
  assert.equal(rule({ inputType: 'deleteContentForward', list: 'checklist', empty: true }), 'exit-list');
  assert.equal(rule({ inputType: 'deleteContentBackward', list: 'ul', atStart: true }), null);
});

test('focused checkbox Delete/Backspace exits task while Enter and typing remain native', () => {
  for (const inputType of ['deleteContentBackward', 'deleteContentForward']) {
    assert.equal(rule({ inputType, list: 'checklist', checkbox: true }), 'exit-list');
  }
  assert.equal(rule({ inputType: 'insertParagraph', list: 'checklist', checkbox: true }), null);
  assert.equal(rule(input({ checkbox: true })), null);
});

test('exiting first, middle or last list item preserves all siblings in order', () => {
  const items = ['before', 'selected text', 'after'];
  assert.deepEqual(partition(items, 1), { before: ['before'], current: 'selected text', after: ['after'] });
  assert.deepEqual(partition(items, 0), { before: [], current: 'before', after: ['selected text', 'after'] });
  assert.deepEqual(partition(items, 2), { before: ['before', 'selected text'], current: 'after', after: [] });
  assert.deepEqual(partition(['empty item'], 0), { before: [], current: 'empty item', after: [] });
  assert.deepEqual(items, ['before', 'selected text', 'after']);
  assert.equal(partition(items, -1), null); assert.equal(partition(items, 3), null);
});

test('dash is a persisted semantic kind separate from bullets, numbers and checklist', () => {
  assert.equal(kind('ul',undefined,'dash'),'dash');
  assert.equal(kind('ul',undefined,undefined),'ul');
  assert.equal(kind('ol',undefined,'dash'),'ol');
  assert.equal(kind('ul','true','dash'),'checklist');
  assert.equal(kind('ul',undefined,'arbitrary'),'ul');
  assert.equal(kind('p',undefined,'dash'),'');
  assert.deepEqual(attributes('dash'),{'data-list-style':'dash'});
  assert.deepEqual(attributes('checklist'),{'data-checklist':'true'});
  for(const value of ['ul','ol','unknown'])assert.deepEqual(attributes(value),{});
});

test('dash Enter continues and exits without becoming bullets or raw hyphen text', () => {
  assert.equal(rule({inputType:'insertParagraph',list:'dash'}),'split-list');
  assert.equal(rule({inputType:'insertParagraph',list:'dash',empty:true}),'exit-list');
  assert.equal(rule(input({prefix:'-',composing:true})),null);
  assert.equal(rule(input({prefix:'#'})),null);
  // Source contracts, not browser rendering assertions.
  assert.match(controls,/\['dash', 'editorDash'/);
  assert.match(source,/ul\[data-list-style=dash\] \{ list-style-type: '–  ';/);
  assert.match(source,/editorListAttributes\(kind\)/);
  assert.match(source,/clean\.cloneNode\(false\)/);
});

test('quickbar combines the unified block selector and flat styles with a separate paint menu',()=>{
  assert.match(source,/h\(EditorQuickControls/);assert.match(controls,/className: 'notefold-quick-block'/);
  for(const command of ['h1','h2','h3','p','ul','dash','ol','blockquote'])assert.ok(controls.includes("['"+command+"'"));
  for(const command of ['bold','italic','underline','strike'])assert.ok(controls.includes("button('"+command+"'"));
  assert.match(source,/foreColor/);assert.match(source,/hiliteColor/);assert.match(source,/editorColorPalette/);
  assert.match(source,/onClick:\(\)=>applyPaint\(kind,value\)/);assert.doesNotMatch(source,/setActiveColor\(value.*format\('color'\)/);
  assert.match(controls,/paintOpen && h\('div'/);assert.match(source,/max-width:760px/);
  assert.doesNotMatch(source,/\.notefold-sheet :is\(\.notefold-note-title,\.notefold-body\):focus-visible \{ outline:/);
  assert.match(source,/paintPanelRef:formatPanel/);assert.match(source,/filter\(Boolean\)/);
});

test('empty-area clicks append only below the content and never steal ordinary edits or selections',()=>{
  const base={y:200,bodyTop:60,contentBottom:120};assert.equal(tailClick(base),true);
  for(const extra of [{y:119},{y:122},{y:50},{y:NaN},{button:2},{modified:true},{composing:true},{locked:true},{excluded:true},{dragged:true}])assert.equal(tailClick({...base,...extra}),false);
  assert.match(source,/onClick:clickBelowContent/);assert.match(source,/root\.appendChild\(paragraph\)/);
  assert.match(source,/paragraph\.localName==='p'/);assert.match(source,/Math\.hypot/);
});

test('quote entry commands and Enter share the protected structural path instead of native per-line quote formatting',()=>{
  assert.match(source,/quoteContainer\(root,range\.startContainer\)\?quoteRemove:quoteApply/);assert.match(source,/changeQuote\(quoteEnter,range\)/);
  assert.match(source,/quoteRemove\(root,range\)/);assert.match(source,/inputType==='insertParagraph' && !type/);
  assert.match(source,/snapshot=bodyValue\(root\)/);assert.match(source,/setBody\(cleanHTML\(doc,snapshot\)\)/);
  assert.doesNotMatch(source,/\['h1','h2','h3','p','blockquote'\].*execCommand\('formatBlock'/);
});

test('color and highlight canonicalization accepts only fixed palettes and browser RGB equivalents',()=>{
  assert.equal(canonicalColor('default'),'default');assert.equal(canonicalColor('#DC2626'),'#dc2626');
  assert.equal(canonicalColor('rgb(220,38,38)'),'#dc2626');assert.equal(canonicalColor('rgb(220, 38, 38)'),'#dc2626');
  assert.equal(canonicalColor('#010203'),'default');assert.equal(canonicalHighlight('rgb(1, 2, 4)'),'none');
  assert.equal(canonicalHighlight('#fef08a'),'#fef08a');assert.equal(canonicalHighlight('rgb(254, 215, 170)'),'#fed7aa');assert.equal(canonicalHighlight('none'),'none');
  for(const value of ['red','#ffffff','url(x)','var(--x)','rgb(999,0,0)','rgba(0,0,0,.5)'])assert.equal(canonicalColor(value),null);
  for(const value of ['yellow','#ff0000','transparent','inherit'])assert.equal(canonicalHighlight(value),null);
});
test('native paint output is normalized before save and default remains theme-relative',()=>{
  assert.match(source,/normalizePaintNodes\(root\);\s*ensureCaretPlaceholders\(root\);\s*value = bodyValue\(root\)/);
  assert.match(source,/spanHighlight/);assert.match(source,/data-highlight/);
  assert.match(source,/data-color=default\].*--dsw-alias-label-primary/);
  assert.match(source,/data-highlight=none\].*--dsw-alias-bg-base/);
  assert.match(source,/editorStrike:\s*'S'/);assert.match(source,/editorQuote:/);
});

test('toolbar fit uses editor header space, chrome and actual tool widths', () => {
  assert.equal(fits(800, 160, 140, 264, 32, 16), true);
  assert.equal(fits(440, 80, 100, 264, 16, 10), false);
  assert.equal(fits(300, 60, 60, 264, 16, 10), false);
  assert.equal(fits(0, 0, 0, 264), false);
  assert.equal(fits(400, 40, 50, 264, 20, 26), true);
  assert.equal(fits(399, 40, 50, 264, 20, 26), false);
});
