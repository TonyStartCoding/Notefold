import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const extras=Object.fromEntries(['ja','es','fr','de','ru','pt'].map(lang=>[lang,JSON.parse(read('src/locales/'+lang+'.json'))]));
const ed=read('src/editor.js'),cap=read('src/capture.js');
const code=[read('src/ui.js'),read('src/theme.js'),read('src/library.js'),read('src/navigation.js'),ed.slice(0,ed.indexOf('// Pure input policy')),cap.slice(0,cap.indexOf('function ')),read('src/panel.js').split('const plugin =')[0].replace('const Editor = createEditor(React);','')].join('\n');
const {messages,countWord,errorText}=Function('extraNotesLocales',code+';return {messages:notesLocaleDictionaries(),countWord:notesCountWord,errorText:notesErrorText};')(extras);
test('all eight DSH languages register complete product dictionaries and localized metadata',()=>{
 assert.deepEqual(Object.keys(messages).sort(),['de','en','es','fr','ja','pt','ru','zh']);
 const keys=Object.keys(messages.en).sort();
 for(const [lang,dict]of Object.entries(messages)){
  assert.deepEqual(Object.keys(dict).sort(),keys,lang);
  for(const [key,value]of Object.entries(dict))assert.ok(typeof value==='string'&&(value.length||key==='editorPlaceholder'),lang+':'+key);
  const meta=JSON.parse(read('locale/'+lang+'.json')).meta;assert.ok(meta.title&&meta.description,lang);
 }
});
test('Russian, French, German and Japanese note counts use native plural forms',()=>{
 const label=(lang,n)=>countWord(lang,n,key=>messages[lang][key]);
 for(const [lang,values]of Object.entries({ru:['заметок','заметка','заметки','заметок','заметка','заметки','заметок'],en:['notes','note','notes','notes','notes','notes','notes']}))assert.deepEqual([0,1,2,5,21,22,25].map(n=>label(lang,n)),values);
 assert.equal(label('fr',1),'note');assert.equal(label('de',1),'Notiz');assert.equal(label('de',2),'Notizen');assert.equal(label('ja',1),'件のメモ');
});
test('known server error codes use translated product messages, never raw server English',()=>{
 for(const [lang,dict]of Object.entries(messages))for(const code of ['not_found','limit','duplicate','invalid','protected','folder_not_empty','in_trash','not_in_trash','storage_error','unavailable','conflict','unknown'])assert.ok(Object.values(dict).includes(errorText(code,key=>dict[key])),lang+code);
});
