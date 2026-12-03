import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL('./src/'+name,import.meta.url),'utf8');
const source=read('theme.js');
const theme=Function('window',source+';return {load:loadNotesTheme,keys:[...notesThemes.keys()]};');
test('removed palettes migrate without exposing retired choices',()=>{
 for(const [stored,expected] of [['amber','classic'],['graphite','classic'],['fern','fern'],['iris','iris'],['blueprint','blueprint'],['unknown','classic']]){
  const t=theme({localStorage:{getItem:()=>stored}});assert.equal(t.load(),expected);assert.deepEqual(t.keys,['classic','blueprint','clay','fern','iris']);
 }
});
test('English and Chinese product dictionaries cover the same interface keys',()=>{
 const ui=Function(read('ui.js')+';return {words,workspaceWords};')();
 const editor=Function(read('editor.js').slice(0,read('editor.js').indexOf('// Pure input policy'))+';return {en:editorEn,zh:editorZh};')();
 const library=Function(read('library.js')+';return libraryWords;')();
 const palettes=Function(source+';return themeWords;')();
 const capture=Function(read('capture.js').slice(0,read('capture.js').indexOf('function '))+';return captureWords;')();
 for(const pair of [ui.words,ui.workspaceWords,editor,library,palettes,capture]){
  assert.deepEqual(Object.keys(pair.en).sort(),Object.keys(pair.zh).sort());
  for(const text of Object.values(pair.en))assert.doesNotMatch(text,/[\u4e00-\u9fff]/);
 }
});
