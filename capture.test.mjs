import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Notebook,domainSpec,validBody} from './host/store.js';
const read=name=>readFile(new URL('./'+name,import.meta.url),'utf8');
const {captureBody,captureTargets,captureTitle,makeCaptureWrites}=Function(await read('src/capture.js')+';return {captureBody,captureTargets,captureTitle,makeCaptureWrites}')();
test('reopened picker shares pending append; deliberate writes after receipt still work',async()=>{let calls=0,finish;const save=makeCaptureWrites({act:()=>{calls++;return new Promise(r=>finish=r);}});const a=save('s','target','text','title'),b=save('s','target','text','title');assert.equal(a,b);assert.equal(calls,1);finish({ok:true});await a;const c=save('s','target','text','title');assert.equal(calls,2);finish({ok:true});await c;});
test('rich capture appends a fragment atomically and creates without escaping its formatting',async()=>{
 const calls=[];const save=makeCaptureWrites({act:async(action,args)=>{calls.push({action,args});return {ok:true};}});
 const selected={text:'first\nsecond',body:'<ul><li><b>first</b></li><li><i>second</i></li></ul>',rich:true};
 await save('s','target',selected,'title');await save('s',null,selected,'new');
 assert.deepEqual(calls[0],{action:'appendFragment',args:{id:'target',body:selected.body}});
 assert.deepEqual(calls[1],{action:'create',args:{title:'new',body:selected.body,folderId:'notes'}});
 assert.ok(validBody(selected.body));
});
test('plain fallback never forwards untrusted fragment body',async()=>{
 const calls=[];const save=makeCaptureWrites({act:async(action,args)=>{calls.push({action,args});return {ok:true};}});
 const selected={text:'<plain>\n& text',body:'<script>not allowed</script>',rich:false};
 await save('s','target',selected,'title');await save('s',null,selected,'new');
 assert.deepEqual(calls[0],{action:'appendText',args:{id:'target',text:selected.text}});
 assert.equal(calls[1].args.body,captureBody(selected.text));assert.ok(validBody(calls[1].args.body));
});
test('capture deduplication includes formatting and does not conflate two styled selections',async()=>{
 let calls=0;const finish=[];const save=makeCaptureWrites({act:()=>{calls++;return new Promise(r=>finish.push(r));}});
 const a={text:'same',body:'<p><b>same</b></p>',rich:true},b={text:'same',body:'<p><i>same</i></p>',rich:true};
 const first=save('s','target',a,'title'),duplicate=save('s','target',{...a},'title'),different=save('s','target',b,'title');
 assert.equal(first,duplicate);assert.notEqual(first,different);assert.equal(calls,2);
 for(const resolve of finish)resolve({ok:true});await Promise.all([first,duplicate,different]);
});
test('new note from selection keeps breaks and treats markup and entities as literal text',()=>{
 const html=captureBody('<svg/onload=1>\r\na &amp; b\rc');assert.equal(html,'<p>&lt;svg/onload=1&gt;<br>a &amp;amp; b<br>c</p>');assert.ok(validBody(html));
});
test('capture titles use short first lines without truncating long sentences into titles',()=>{
 const fallback='来自对话的备忘录';
 assert.equal(captureTitle('  项目计划\r第二段正文',fallback),'项目计划');
 assert.equal(captureTitle('这是一条完整句子。\n正文',fallback),fallback);
 assert.equal(captureTitle('长'.repeat(41),fallback),fallback);
 assert.equal(captureTitle('🌱'.repeat(40)+'\n完整正文',fallback),'🌱'.repeat(40));
 assert.equal(captureTitle('   ',fallback),fallback);
});
test('uncertain capture writes never offer blind retry, and success can open the saved note',async()=>{
 const source=await read('src/capture.js');
 assert.match(source,/stage==='loadError'\|\|stage==='draftError'/);
 assert.doesNotMatch(source,/stage==='loadError'\|\|stage==='writeError'/);
 assert.match(source,/openNote\(savedNote\)/);
 assert.match(source,/setSavedNote\(result.note\)/);
 assert.match(source,/selection.current=captureRichSelection\(selected\)/);
 assert.match(source,/inputActions.insertQuote\(s\)/);
 assert.match(source,/selection.current=null/);
 assert.match(source,/catch\{selection.current=\{text:selected,body:captureBody\(selected\),rich:false\}/);
 assert.match(source,/code==='invalid'\?'captureInvalid'/);
 assert.doesNotMatch(source,/notebook\.act\('get'/);
});
test('picker can disambiguate identical titles by folder path',()=>{
 const a=[{title:'Meeting',path:'Notes › Design'},{title:'Meeting',path:'Notes › Research'}];assert.deepEqual(captureTargets(a,'  reSEARCH '),[a[1]]);assert.deepEqual(captureTargets(a,'meet'),a);
});
test('test build uses isolated storage, fetch URL, client id, sidebar and selection binding',async()=>{
 const manifest=JSON.parse(await read('package.json')),panel=await read('src/panel.js'),client=await read('client.js');assert.equal(domainSpec.name,'local_os_notes');assert.equal(manifest.name,'@local/notefold');assert.ok(client.includes("api/local-notefold/v1"));assert.ok(client.includes("id:'@local/notefold'"));assert.ok(client.includes(panel));assert.ok(client.includes(await read('src/capture-rich.js')));assert.ok(client.includes(await read('src/capture.js')));assert.ok(panel.includes("const panelId = 'local-notefold'"));assert.match(panel,/name:'sidebar.panellist',id:panelId/);assert.match(panel,/name:'conversation.chat.text-interaction',key:'quote',priority:-\d+,locale:'messageQuotes'/);assert.equal(typeof Notebook.open,'function');
});
