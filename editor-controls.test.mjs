import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const source=await readFile(new URL('./src/editor-controls.js',import.meta.url),'utf8');
const {options,pressed}=Function(source+';return {options:editorQuickBlockOptions,pressed:editorQuickPressed};')();

test('block selector metadata keeps the requested eight types and correct heading labels',()=>{
  assert.deepEqual(options.map(([command])=>command),['h1','h2','h3','p','ul','dash','ol','blockquote']);
  assert.equal(options[1][1],'editorSubtitle');assert.equal(options[2][1],'editorSubheading');
});
test('flat button pressed state follows exact commands rather than hidden-menu state',()=>{
  assert.equal(pressed('bold italic','bold'),true);assert.equal(pressed('notbold','bold'),false);
  assert.equal(pressed({strike:true},'strike'),true);assert.equal(pressed('', 'underline'),false);
});
test('built client contains the current editor, quick controls and quote implementation',async()=>{
  const client=await readFile(new URL('./client.js',import.meta.url),'utf8');assert.ok(client.includes(source));
  for(const name of ['editor.js','quote-edit.js'])assert.ok(client.includes(await readFile(new URL('./src/'+name,import.meta.url),'utf8')));
});
test('quick controls expose the requested stable component contract without imports',()=>{
  assert.match(source,/function EditorQuickControls\(\{/);
  assert.match(source,/paintContent/);assert.match(source,/paintOpen/);assert.match(source,/onTogglePaint/);assert.match(source,/paintRef/);assert.match(source,/paintButtonRef/);assert.match(source,/paintPanelRef/);assert.match(source,/paintId/);
  assert.doesNotMatch(source,/^\s*(?:import|export)\s/m);
});

test('one block/list selector covers all block and list commands',()=>{
  for(const command of ['h1','h2','h3','p','ul','dash','ol','blockquote'])assert.match(source,new RegExp(`['"]${command}['"]`));
  assert.match(source,/className: 'notefold-quick-block'/);assert.match(source,/editorQuickBlockGlyph/);assert.match(source,/notefold-quick-caret/);assert.match(source,/aria-haspopup': 'listbox'/);
  assert.match(source,/role: 'listbox'/);assert.match(source,/role: 'option'/);assert.match(source,/top:calc\(100% \+ 6px\)/);assert.doesNotMatch(source,/<select/);
});

test('inline text controls remain flat and forward semantic commands',()=>{
  for(const command of ['bold','italic','underline','strike','checklist','blockquote']){
    assert.match(source,new RegExp(`button\\('${command}'`));
  }
  assert.match(source,/onPointerDown: onRememberSelection/);
  assert.match(source,/onMouseDown: event => event\.preventDefault\(\)/);
  assert.match(source,/if \(!composing\) onCommand\(command\)/);
});

test('paint control is independent from text-style buttons and exposes accessible popup wiring',()=>{
  assert.match(source,/className: 'notefold-quick-paint'/);
  assert.match(source,/aria-controls': paintId/);
  assert.match(source,/aria-expanded': !!paintOpen/);
  assert.match(source,/id: paintId/);assert.match(source,/ref: paintPanelRef/);assert.match(source,/ref: paintButtonRef/);
  assert.match(source,/paintOpen && h\('div'/);
  assert.match(source,/disabled: !!composing/);
});

test('paint toggle keeps native focus so opening the popup can move focus into it',()=>{
  const start=source.indexOf("className: 'notefold-quick-paint-toggle'");
  const end=source.indexOf("paintOpen && h('div'",start);
  assert.ok(start>=0 && end>start);
  assert.doesNotMatch(source.slice(start,end),/onMouseDown/);
});

test('quickbar exposes named controls and an overflow dialog',()=>{
  assert.match(source,/role:\s*'group'/);assert.doesNotMatch(source,/role: 'toolbar'/);assert.match(source,/flex-wrap:wrap/);
  assert.match(source,/max-width:100%/);
  assert.match(source,/@media\(any-pointer:coarse\)/);
  assert.match(source,/min-height:44px/);
  assert.match(source,/notefold-quickbar/);
});

test('paint popup flips upward with the editor placement state',()=>{
  assert.match(source,/\.notefold-editor\[data-paint-placement=up\] \.notefold-quick-paint-panel/);
  assert.match(source,/bottom:calc\(100% \+ 6px\)/);
});
