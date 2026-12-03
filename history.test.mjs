import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('./src/editor.js',import.meta.url),'utf8');
const create=Function(source.slice(source.indexOf('function createEditorHistory('),source.indexOf('function createEditor('))+';return createEditorHistory;')();
const state=html=>({html,selection:[html.length,html.length]});
test('structural split and typed text undo independently and redo without losing list kind',()=>{
 const h=create();h.reset(state('<p>alpha</p>'));h.push(state('<ul data-list-style="dash"><li>one</li></ul>'));h.push(state('<ul data-list-style="dash"><li>one</li><li><br></li></ul>'));h.push(state('<ul data-list-style="dash"><li>one</li><li>two</li></ul>'),'insertText',100);
 assert.match(h.move(-1).html,/<li><br><\/li>/);assert.equal(h.move(-1).html,'<ul data-list-style="dash"><li>one</li></ul>');assert.match(h.move(1).html,/<li><br><\/li>/);assert.match(h.move(1).html,/two/);
});
test('typing coalesces, edits after undo discard redo branch, bounded history retains current state',()=>{
 const h=create(3);h.reset(state(''));h.push(state('a'),'insertText',100);h.push(state('ab'),'insertText',200);assert.equal(h.move(-1).html,'');h.push(state('new'));assert.equal(h.move(1),null);h.push(state('two'));h.push(state('three'));assert.equal(h.move(-1).html,'two');assert.equal(h.move(-1).html,'new');assert.equal(h.move(-1),null);
});
test('selection bookmarks are restored with document history',()=>{const h=create();h.reset(state('original'));h.bookmark([2,4]);h.push(state('next'));assert.deepEqual(h.move(-1).selection,[2,4]);});
