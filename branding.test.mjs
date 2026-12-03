import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {domainSpec} from './host/store.js';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const storage=values=>({getItem:key=>values[key]??null,setItem:(key,value)=>values[key]=value});
test('Notefold release identities retain the existing disk library',()=>{
 assert.equal(JSON.parse(read('package.json')).name,'@local/notefold');
 assert.equal(domainSpec.name,'local_os_notes');
 assert.match(read('src/panel.js'),/const panelId = 'local-notefold'/);
 assert.match(read('host/transport.js'),/path: '\/api\/local-notefold\/v1'/);
 assert.match(read('host/transport.js'),/name: 'notefold'/);
 for(const lang of ['zh','en','ja','de','es','fr','pt','ru'])assert.equal(JSON.parse(read('locale/'+lang+'.json')).meta.title,'Notefold');
});
test('existing theme and pane widths survive the rename, and new preferences win',()=>{
 const values={'@local/os-notes:color-palette:v2':'iris','@local/os-notes:pane-widths:v1':'{"folders":260,"list":285}'};
 const window={localStorage:storage(values)};
 const theme=Function('window',read('src/theme.js')+';return {load:loadNotesTheme,save:saveNotesTheme}')(window);
 const pane=Function('window',read('src/resize.js')+';return {load:loadNotePaneWidths,save:saveNotePaneWidths}')(window);
 assert.equal(theme.load(),'iris');assert.deepEqual(pane.load(),{folders:260,list:285});
 theme.save('fern');pane.save({folders:210,list:230});
 assert.equal(theme.load(),'fern');assert.deepEqual(pane.load(),{folders:210,list:230});
 assert.equal(values['@local/os-notes:color-palette:v2'],'iris');
});
