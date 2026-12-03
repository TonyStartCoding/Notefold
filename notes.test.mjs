import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { Notebook, validBody, domainSpec } from './host/store.js';
import { notesRoute, notesTool } from './host/transport.js';

test('domain and table names meet the installed storage naming contract',()=>{
  for (const name of [domainSpec.name,...Object.keys(domainSpec.tables)]) assert.match(name,/^[a-z][a-z0-9_]*$/);
});

function memoryStorage() {
  const tables = {notes:new Map(),folders:new Map()};
  return {async open(spec) {return {table(name) {const data=tables[name];return {get size(){return data.size;},get:key=>structuredClone(data.get(key)),entries:()=>data.entries(),async put(key,value){spec.tables[name].valueSchema.parse(value);data.set(key,structuredClone(value));},async delete(key){return data.delete(key);},async deleteMany(keys){return keys.filter(key=>data.delete(key)).length;}};},async close(){}};}};
}
async function fixture() {return Notebook.open(memoryStorage());}

test('folder paths cap at five, scope duplicate names to siblings, and protect nonempty folders', async () => {
  const store = await fixture();
  const create = (name, parentId) => store.run({action:'createFolder', name, parentId});
  const remove = id => store.run({action:'removeFolder', id});
  const path = [];
  for (let depth = 1; depth <= 5; depth++) {
    const parentId = path.at(-1)?.id ?? null;
    const {folder} = await create('Nested', parentId);
    assert.equal(folder.parentId, parentId);
    path.push(folder);
  }
  assert.equal((await create('nested',path[4].id)).code, 'duplicate');
  const {folder: peer} = await create('Peer',path[4].id);
  assert.equal(peer.parentId,path[3].id);
  assert.equal((await store.run({action:'renameFolder',id:peer.id,name:'Nested'})).code,'duplicate');
  assert.equal((await create('Lost','missing')).code,'not_found');
  assert.equal((await remove(path[0].id)).code,'folder_not_empty');
  const {note} = await store.run({action:'create',folderId:peer.id});
  assert.equal(note.createdAt,note.updatedAt);
  await store.run({action:'trash',id:note.id,expectedVersion:1});
  assert.equal((await remove(peer.id)).code,'folder_not_empty');
  assert.ok((await remove(path[4].id)).ok);
  await store.close();
});

test('explicit recursive removal detaches recoverable notes, preserves prior trash and leaves other folders alone', async () => {
  const store = await fixture();
  const create = async (name, parentId) => (await store.run({action:'createFolder',name,parentId})).folder.id;
  const parent = await create('Parent'), child = await create('Child',parent), other = await create('Other');
  const make = async folderId => (await store.run({action:'create',folderId,body:'keep me'})).note;
  const already = await make(parent), childNote = await make(child), untouched = await make(other);
  const {note: trashed} = await store.run({action:'trash',id:already.id,expectedVersion:1});
  const remove = {action:'removeFolder',id:parent,trashContents:true};
  assert.equal((await store.run({...remove,id:'notes'})).code,'protected');
  assert.equal((await store.run({...remove,trashContents:false})).code,'folder_not_empty');
  const snapshot = await store.run(remove);
  assert.ok(snapshot.ok);assert.equal(snapshot.id,parent);
  assert.deepEqual(snapshot.folders.map(f=>f.id),['notes',other]);
  assert.equal(snapshot.notes.length,3);
  const notes = new Map(snapshot.notes.map(n=>[n.id,n]));
  assert.deepEqual(notes.get(untouched.id),untouched);
  assert.equal(notes.get(already.id).deletedAt,trashed.deletedAt);
  assert.equal(notes.get(already.id).folderId,'notes');
  assert.equal(notes.get(already.id).version,3);
  const n = notes.get(childNote.id);
  assert.ok(n.deletedAt);assert.equal(n.createdAt,childNote.createdAt);assert.equal(n.folderId,'notes');assert.equal(n.version,2);
  assert.equal((await store.run({action:'restore',id:n.id,expectedVersion:2})).note.body,'keep me');
  const tool = notesTool(store);
  assert.deepEqual(await tool.execute({...remove,id:other},{}),{ok:true,id:other});
  await store.close();
});

test('legacy v1 rows normalize on read and retain creation time and sort settings after edits and reopen', async () => {
  const storage = memoryStorage();
  const domain = await storage.open(domainSpec);
  const timestamp = '2020-01-01T00:00:00.000Z';
  await domain.table('folders').put('notes',{id:'notes',name:'Notes'});
  await domain.table('notes').put('old',{id:'old',folderId:'notes',title:'Old',body:'',pinned:false,updatedAt:timestamp,deletedAt:null,version:7});
  await domain.close();
  const store = await Notebook.open(storage);
  const list = await store.run({action:'list'});
  assert.deepEqual(list.folders[0],{id:'notes',name:'Notes',parentId:null,sortBy:'updatedAt',sortOrder:'desc'});
  assert.equal(list.notes[0].createdAt,timestamp);
  assert.equal((await store.run({action:'update',id:'old',expectedVersion:1,title:'stale'})).current.createdAt,timestamp);
  const {note} = await store.run({action:'update',id:'old',expectedVersion:7,title:'edited'});
  assert.equal(note.createdAt,timestamp);
  assert.notEqual(note.updatedAt,timestamp);
  const tool = notesTool(store);
  const sort = {action:'setFolderSort',id:'notes',sortBy:'createdAt',sortOrder:'asc'};
  assert.equal((await tool.execute(sort,{})).folder.sortOrder,'asc');
  for (const invalid of [{sortBy:'unsupported'},{sortOrder:'ascending'},{sortBy:undefined}]) assert.equal((await store.run({...sort,...invalid})).code,'invalid');
  assert.equal((await store.run({...sort,id:'missing'})).code,'not_found');
  await store.close();
  const reopened = await Notebook.open(storage);
  const persisted = await reopened.run({action:'list'});
  assert.equal(persisted.notes[0].createdAt,timestamp);
  assert.deepEqual(persisted.folders[0],{id:'notes',name:'Notes',parentId:null,sortBy:'createdAt',sortOrder:'asc'});
  await reopened.close();
});

test('folder/note lifecycle, version conflicts and protected deletes',async()=>{
  const store=await fixture();
  const initial=await store.run({action:'list'});assert.equal(initial.folders[0].id,'notes');assert.equal(initial.notes.length,0);
  const {folder}=await store.run({action:'createFolder',name:'项目'});
  assert.equal((await store.run({action:'createFolder',name:'项目'})).code,'duplicate');
  const {note}=await store.run({action:'create',folderId:folder.id,title:'中文备忘录',body:'<ul data-checklist="true"><li data-checked="false">任务</li></ul>'});
  assert.equal(note.version,1);
  const changes=await Promise.all([store.run({action:'update',id:note.id,expectedVersion:1,title:'已编辑'}),store.run({action:'update',id:note.id,expectedVersion:1,title:'冲突'})]);
  assert.equal(changes[0].note.version,2);assert.equal(changes[1].code,'conflict');
  assert.equal((await store.run({action:'removeFolder',id:folder.id})).code,'folder_not_empty');
  assert.equal((await store.run({action:'deletePermanently',id:note.id,expectedVersion:2})).code,'not_in_trash');
  const trashed=await store.run({action:'trash',id:note.id,expectedVersion:2});assert.ok(trashed.note.deletedAt);
  assert.equal((await store.run({action:'update',id:note.id,expectedVersion:3,title:'不能写入'})).code,'in_trash');
  const restored=await store.run({action:'restore',id:note.id,expectedVersion:3});assert.equal(restored.note.deletedAt,null);
  await store.run({action:'trash',id:note.id,expectedVersion:4});
  assert.ok((await store.run({action:'deletePermanently',id:note.id,expectedVersion:5})).ok);
  assert.ok((await store.run({action:'removeFolder',id:folder.id})).ok);
  assert.equal((await store.run({action:'removeFolder',id:'notes'})).code,'protected');
  await store.close();assert.equal((await store.run({action:'list'})).code,'unavailable');
});

test('listTargets omits bodies and Trash while appendText serially escapes plain text',async()=>{
  const store=await fixture();
  const first=(await store.run({action:'create',title:'First',body:'<p>one</p>'})).note;
  await new Promise(resolve=>setTimeout(resolve,2));
  const second=(await store.run({action:'create',title:'Second',body:'<p>two</p>'})).note;
  const targets=await store.run({action:'listTargets'});
  assert.deepEqual(targets.targets,[
    {id:second.id,title:'Second',folderId:'notes',updatedAt:second.updatedAt},
    {id:first.id,title:'First',folderId:'notes',updatedAt:first.updatedAt},
  ]);
  assert.ok(targets.targets.every(target=>!Object.hasOwn(target,'body')));
  assert.deepEqual(targets.folders,[{id:'notes',name:'Notes',parentId:null,sortBy:'updatedAt',sortOrder:'desc'}]);
  await store.run({action:'trash',id:first.id,expectedVersion:1});
  assert.deepEqual((await store.run({action:'listTargets'})).targets.map(target=>target.id),[second.id]);
  const [one,two]=await Promise.all([
    store.run({action:'appendText',id:second.id,text:'<one>\r\ntwo'}),
    store.run({action:'appendText',id:second.id,text:' &amp; three'}),
  ]);
  assert.ok(one.ok&&two.ok);
  const appended=await store.run({action:'get',id:second.id});
  assert.equal(appended.note.body,'<p>two</p><p>&lt;one&gt;<br>two</p><p> &amp;amp; three</p>');
  assert.equal(appended.note.version,3);
  assert.equal((await store.run({action:'appendText',id:first.id,text:'blocked'})).code,'in_trash');
  await store.close();
});

test('appendText respects the single-note body limit',async()=>{
  const store=await fixture();
  const {note}=await store.run({action:'create',body:'x'.repeat(256*1024)});
  const result=await store.run({action:'appendText',id:note.id,text:'x'});
  assert.equal(result.code,'limit');
  assert.equal((await store.run({action:'get',id:note.id})).note.version,1);
  await store.close();
});

test('appendFragment preserves supported rich text and survives reopening without schema migration',async()=>{
  const storage=memoryStorage(),store=await Notebook.open(storage);
  assert.equal(domainSpec.version,1);
  const original='<p>existing <b>note</b></p>';
  const fragment='<p><b>Bold</b> and <i>italic</i><br>next line</p><ul><li>dot</li></ul><ul data-list-style="dash"><li>dash</li></ul><ol><li>number</li></ol>';
  const {note}=await store.run({action:'create',title:'Keep title',body:original,pinned:true});
  const appended=await store.run({action:'appendFragment',id:note.id,body:fragment});
  assert.equal(appended.ok,true);assert.equal(appended.note.body,original+fragment);
  assert.equal(appended.note.version,2);assert.equal(appended.note.title,note.title);
  assert.equal(appended.note.folderId,note.folderId);assert.equal(appended.note.pinned,true);
  assert.equal(appended.note.createdAt,note.createdAt);assert.ok(Date.parse(appended.note.updatedAt)>=Date.parse(note.updatedAt));
  await store.close();const reopened=await Notebook.open(storage);
  assert.equal((await reopened.run({action:'get',id:note.id})).note.body,original+fragment);
  await reopened.close();
});

test('concurrent rich and plain append read the latest body in the same queue',async()=>{
  const store=await fixture();
  const {note}=await store.run({action:'create',body:'<p>base</p>'});
  const fragments=['<ul><li>first</li></ul>','<ol><li><b>second</b></li></ol>'];
  const results=await Promise.all([
    store.run({action:'appendFragment',id:note.id,body:fragments[0]}),
    store.run({action:'appendFragment',id:note.id,body:fragments[1]}),
    store.run({action:'appendText',id:note.id,text:'<literal>\ntext'}),
  ]);
  assert.ok(results.every(result=>result.ok));assert.deepEqual(results.map(result=>result.note.version),[2,3,4]);
  const latest=(await store.run({action:'get',id:note.id})).note;
  assert.equal(latest.body,'<p>base</p>'+fragments.join('')+'<p>&lt;literal&gt;<br>text</p>');
  assert.equal(latest.version,4);await store.close();
});

test('appendFragment rejects unsafe HTML, unsupported fields and oversized input without changing the note',async()=>{
  const store=await fixture(),{note}=await store.run({action:'create',body:'<p>safe</p>'});
  for(const body of ['<script>x</script>','<p onclick="x">x</p>','<img src=x>','<ul data-list-style="other"><li>x</li></ul>','<ul data-list-style="dash" data-checklist="true"><li>x</li></ul>','<p>\0</p>','x'.repeat(256*1024+1)]){
    assert.equal((await store.run({action:'appendFragment',id:note.id,body})).code,'invalid');
  }
  for(const extra of [{expectedVersion:1},{text:'not a body'},{title:'replace title'}])
    assert.equal((await store.run({action:'appendFragment',id:note.id,body:'<p>ok</p>',...extra})).code,'invalid');
  assert.deepEqual((await store.run({action:'get',id:note.id})).note,note);await store.close();
});

test('format7 spans accept every color/highlight value, close correctly, and preserve rich blocks across lifecycle',async()=>{
  const colors=['default','#000000','#6b7280','#dc2626','#ea580c','#16a34a','#2563eb','#9333ea'];
  const highlights=['none','#fef08a','#fed7aa','#bbf7d0','#bfdbfe','#fecdd3','#e9d5ff'];
  const spans=[...colors.map(v=>`<span data-color="${v}">C</span>`),...highlights.map(v=>`<span data-highlight="${v}">H</span>`)].join('');
  const body=`<h1>Heading</h1><s>Strike</s><blockquote>Quote</blockquote><p>${spans}<span data-color="#dc2626"><span data-highlight="#bfdbfe">Nested</span></span></p>`;
  const storage=memoryStorage(),store=await Notebook.open(storage);const created=await store.run({action:'create',body});assert.equal(created.ok,true);assert.equal(created.note.body,body);
  const updated=await store.run({action:'update',id:created.note.id,expectedVersion:1,body:`<h1>Updated</h1>${body}`});assert.equal(updated.ok,true);
  const appended=await store.run({action:'appendFragment',id:created.note.id,body:'<p><span data-highlight="none">Tail</span></p>'});assert.equal(appended.ok,true);assert.ok(appended.note.body.endsWith('<p><span data-highlight="none">Tail</span></p>'));
  await store.close();const reopened=await Notebook.open(storage);assert.equal((await reopened.run({action:'get',id:created.note.id})).note.body,appended.note.body);await reopened.close();
});

test('format7 rejects bare or mixed span attributes and leaves the note unchanged',async()=>{
  const store=await fixture(),{note}=await store.run({action:'create',body:'<p>safe</p>'});
  const invalid=['<span>x</span>','<span data-color="#fff">x</span>','<span data-highlight="#ffffff">x</span>','<span data-color="#000000" data-highlight="none">x</span>','<span data-color="#000000" style="color:red">x</span>','<span data-color="#000000" class="x">x</span>','<span data-color="#000000" onclick="x">x</span>','<span data-color="red">x</span>','<span data-highlight="none" data-other="x">x</span>','<span data-color="#000000"><em>x</em></span foo>'];
  for(const body of invalid){assert.equal(validBody(body),false,body);assert.equal((await store.run({action:'create',body})).code,'invalid',body);assert.equal((await store.run({action:'update',id:note.id,expectedVersion:1,body})).code,'invalid',body);assert.equal((await store.run({action:'appendFragment',id:note.id,body})).code,'invalid',body);}
  assert.equal((await store.run({action:'get',id:note.id})).note.body,'<p>safe</p>');await store.close();
});

test('appendFragment enforces combined single-note UTF-8 bytes and leaves failed writes unchanged',async()=>{
  const store=await fixture();
  const fragment='<p>中</p>',bytes=Buffer.byteLength(fragment);
  const {note}=await store.run({action:'create',body:'x'.repeat(256*1024-bytes)});
  const exact=await store.run({action:'appendFragment',id:note.id,body:fragment});
  assert.equal(exact.ok,true);assert.equal(Buffer.byteLength(exact.note.body),256*1024);
  assert.equal((await store.run({action:'appendFragment',id:note.id,body:'x'})).code,'limit');
  assert.deepEqual((await store.run({action:'get',id:note.id})).note,exact.note);await store.close();
});

test('appendFragment enforces total notebook capacity atomically',async()=>{
  const store=await fixture(),full='x'.repeat(256*1024);
  // 63 full bodies plus the target consume exactly 16 MiB after the first append.
  for(let i=0;i<63;i++)assert.ok((await store.run({action:'create',body:full})).ok);
  const {note}=await store.run({action:'create',body:'x'.repeat(256*1024-1)});
  const exact=await store.run({action:'appendFragment',id:note.id,body:'x'});assert.equal(exact.ok,true);
  const {note:empty}=await store.run({action:'create'});
  assert.equal((await store.run({action:'appendFragment',id:empty.id,body:'<p>x</p>'})).code,'limit');
  assert.deepEqual((await store.run({action:'get',id:empty.id})).note,empty);
  assert.deepEqual((await store.run({action:'get',id:note.id})).note,exact.note);await store.close();
});

test('appendFragment refuses missing, trashed and exhausted-version targets',async()=>{
  const storage=memoryStorage(),store=await Notebook.open(storage);
  assert.equal((await store.run({action:'appendFragment',id:'missing',body:'<p>x</p>'})).code,'not_found');
  const {note}=await store.run({action:'create',body:'keep'});
  const trashed=await store.run({action:'trash',id:note.id,expectedVersion:1});
  assert.equal((await store.run({action:'appendFragment',id:note.id,body:'<p>x</p>'})).code,'in_trash');
  assert.deepEqual((await store.run({action:'get',id:note.id})).note,trashed.note);
  await store.close();
  const domain=await storage.open(domainSpec);
  const exhausted={...note,version:Number.MAX_SAFE_INTEGER};await domain.table('notes').put(note.id,exhausted);await domain.close();
  const reopened=await Notebook.open(storage);
  assert.equal((await reopened.run({action:'appendFragment',id:note.id,body:'<p>x</p>'})).code,'limit');
  assert.deepEqual((await reopened.run({action:'get',id:note.id})).note,exhausted);await reopened.close();
});

test('appendFragment HTTP and agent callers share state and validation',async()=>{
  const store=await fixture(),route=notesRoute(store),tool=notesTool(store);
  const request=data=>new Request('http://localhost/api/local-notefold/v1',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
  const call=async data=>{const response=await route.fetch(request(data));return {status:response.status,result:await response.json()};};
  assert.ok(tool.parameters.properties.action.enum.includes('appendFragment'));assert.match(tool.parameters.properties.body.description,/appendFragment/);
  const created=await call({action:'create',body:'<p>base</p>'}),id=created.result.note.id;
  const one='<ul><li><b>HTTP</b></li></ul>',two='<ul data-list-style="dash"><li><i>agent</i></li></ul>';
  assert.equal((await call({action:'appendFragment',id,body:one})).status,200);
  const appended=await tool.execute({action:'appendFragment',id,body:two},{});
  assert.equal(appended.ok,true);assert.equal(appended.note.version,3);assert.ok(!Object.hasOwn(appended.note,'body'));
  assert.equal((await call({action:'get',id})).result.note.body,'<p>base</p>'+one+two);
  assert.equal((await tool.execute({action:'get',id},{})).note.body,'<p>base</p>'+one+two);
  const bad='<p style="color:red">unsafe</p>';
  assert.equal((await call({action:'appendFragment',id,body:bad})).status,400);
  assert.equal((await tool.execute({action:'appendFragment',id,body:bad},{})).code,'invalid');
  await store.close();
});

test('stored data reopens through the domain facility',async()=>{
  const storage=memoryStorage();const a=await Notebook.open(storage);
  const {note}=await a.run({action:'create',title:'保留'});await a.close();
  const b=await Notebook.open(storage);assert.equal((await b.run({action:'get',id:note.id})).note.title,'保留');await b.close();
});

test('dash list create, update, append and reopen preserve distinct list types without migration',async()=>{
  const storage=memoryStorage();const store=await Notebook.open(storage);
  assert.equal(domainSpec.version,1);
  const dash='<ul data-list-style="dash"><li>短划线一</li><li>短划线二</li></ul>';
  const legacy='<ul><li>圆点</li></ul><ol><li>编号</li></ol><ul data-checklist="true"><li data-checked="true">待办</li></ul>';
  for(const body of [dash,legacy])assert.equal(validBody(body),true);
  const created=await store.run({action:'create',title:'Distinct lists',body:dash+legacy});
  assert.equal(created.ok,true);assert.equal(created.note.body,dash+legacy);
  const updatedDash='<ul data-list-style="dash"><li><b>修改后</b></li><li>下一项</li></ul>';
  const updated=await store.run({action:'update',id:created.note.id,expectedVersion:1,body:updatedDash+legacy});
  assert.equal(updated.ok,true);assert.equal(updated.note.body,updatedDash+legacy);
  const appended=await store.run({action:'appendText',id:created.note.id,text:'<保留类型>\n新增段落'});
  const expected=updatedDash+legacy+'<p>&lt;保留类型&gt;<br>新增段落</p>';
  assert.equal(appended.ok,true);assert.equal(appended.note.body,expected);assert.equal(appended.note.version,3);
  await store.close();
  const reopened=await Notebook.open(storage);
  const result=await reopened.run({action:'get',id:created.note.id});
  assert.equal(result.note.body,expected);assert.equal(result.note.version,3);
  const tool=notesTool(reopened);
  assert.ok(tool.parameters.properties.body.description.includes('ul data-list-style="dash"'));
  const toolRead=await tool.execute({action:'get',id:created.note.id},{});
  assert.equal(toolRead.note.body,expected);
  await reopened.close();
});

test('dash list attributes are an exact single-attribute allowlist',async()=>{
  const store=await fixture();
  const invalid=[
    '<ul data-list-style="disc"><li>x</li></ul>',
    '<ul data-list-style="DASH"><li>x</li></ul>',
    '<ul data-list-style="dash "><li>x</li></ul>',
    '<ul data-list-style=dash><li>x</li></ul>',
    "<ul data-list-style='dash'><li>x</li></ul>",
    '<ol data-list-style="dash"><li>x</li></ol>',
    '<li data-list-style="dash">x</li>',
    '<ul style="list-style-type:dash"><li>x</li></ul>',
    '<ul data-list-style="dash" data-checklist="true"><li>x</li></ul>',
    '<ul data-checklist="true" data-list-style="dash"><li>x</li></ul>',
    '<ul data-list-style="dash" data-list-style="dash"><li>x</li></ul>',
    '<ul data-list-style="dash" onclick="alert(1)"><li>x</li></ul>',
    '<ul data-list-style="dash" style="color:red"><li>x</li></ul>',
    '<ul data-list-style="dash" data-other="x"><li>x</li></ul>',
    '<ul data-list-style="dash"><li>x</li></ul data-list-style="dash">',
    '<ul data-list-style="dash"><script>alert(1)</script></ul>',
  ];
  const {note}=await store.run({action:'create',body:'<p>unchanged</p>'});
  for(const body of invalid){
    assert.equal(validBody(body),false,body);
    assert.equal((await store.run({action:'create',body})).code,'invalid',body);
    assert.equal((await store.run({action:'update',id:note.id,expectedVersion:1,body})).code,'invalid',body);
  }
  assert.equal((await store.run({action:'get',id:note.id})).note.body,'<p>unchanged</p>');
  await store.close();
});

test('unsafe HTML, invalid fields and byte limits are rejected',async()=>{
  for(const body of ['<script>alert(1)</script>','<img src=x>','<p onclick="x">x</p>','<iframe></iframe>','<svg></svg>','a'.repeat(262145)]) assert.equal(validBody(body),false);
  assert.equal(validBody('<p>Hi &lt;world&gt; <b>bold</b></p>'),true);
  assert.equal(validBody('<h1>标题</h1><h2>小标题</h2><h3>副标题</h3><span data-color="#dc2626">红字</span>'),true);
  assert.equal(validBody('<span>x</span>'),false);
  assert.equal(validBody('<span data-color="#dc2626" class="extra">x</span>'),false);
  for(const color of ['#ffffff','red','rgb(220,38,38)',''])assert.equal(validBody(`<span data-color="${color}">x</span>`),false);
  const store=await fixture();assert.equal((await store.run({action:'create',body:'<img src=x>'})).code,'invalid');
  assert.equal((await store.run({action:'create',unexpected:true})).code,'invalid');await store.close();
});

test('HTTP and agent operations share the same note state',async()=>{
  const store=await fixture();const route=notesRoute(store);const tool=notesTool(store);
  assert.ok(tool.parameters.properties.text);
  const request=data=>new Request('http://localhost/api/local-notefold/v1',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
  const result=await (await route.fetch(request({action:'create',title:'共享调用'}))).json();assert.ok(result.ok);
  const read=await tool.execute({action:'get',id:result.note.id},{signal:new AbortController().signal});assert.equal(read.note.title,'共享调用');
  const edit=await tool.execute({action:'update',id:result.note.id,expectedVersion:1,title:'来自工具'},{signal:new AbortController().signal});assert.ok(edit.ok);
  const listed=await (await route.fetch(request({action:'list'}))).json();assert.equal(listed.notes[0].title,'来自工具');
  const targets=await tool.execute({action:'listTargets'},{signal:new AbortController().signal});assert.equal(targets.targets[0].title,'来自工具');assert.ok(!Object.hasOwn(targets.targets[0],'body'));
  const appended=await tool.execute({action:'appendText',id:result.note.id,text:'<agent>'},{signal:new AbortController().signal});assert.equal(appended.note.title,'来自工具');assert.ok(!Object.hasOwn(appended.note,'body'));
  const bad=await route.fetch(new Request('http://localhost/api/local-notefold/v1',{method:'POST',body:'not JSON'}));assert.equal(bad.status,415);
  await store.close();
});

async function controller(request) {
  const source=await readFile(new URL('./src/controller.js',import.meta.url),'utf8');
  const context=vm.createContext({setTimeout,clearTimeout});
  vm.runInContext(source+'\nglobalThis.make = createNotebook;',context);
  return context.make(request,key=>key);
}

test('autosave preserves edits typed during an in-flight save',async()=>{
  let note={id:'test',folderId:'notes',title:'',body:'',version:1,deletedAt:null};
  let unlock, started;const gate=new Promise(resolve=>{started=resolve;});let paused=false;
  const calls=[];
  const model=await controller(async input=>{
    calls.push(input);
    if(input.action==='list')return {ok:true,folders:[{id:'notes',name:'Notes'}],notes:[{...note}]};
    if(!paused){paused=true;started();await new Promise(resolve=>{unlock=resolve;});}
    assert.equal(input.expectedVersion,note.version);note={...note,...input,version:note.version+1};return {ok:true,note:{...note}};
  });
  await model.act('list');model.edit('test',{body:'first'});const saving=model.save();await gate;
  model.edit('test',{body:'second'});unlock();await saving;
  assert.equal(note.body,'second');assert.equal(model.get().dirty,false);assert.equal(calls.filter(c=>c.action==='update').length,2);model.dispose();
});

test('failed autosave retains the draft and can save a conflict copy',async()=>{
  const original={id:'test',title:'old',folderId:'notes',body:'old body',version:1,deletedAt:null};let copy;
  const model=await controller(async input=>{
    if(input.action==='list')return {ok:true,folders:[{id:'notes',name:'Notes'}],notes:copy?[original,copy]:[original]};
    if(input.action==='update')throw Object.assign(new Error('conflict'),{code:'conflict'});
    if(input.action==='create'){copy={...original,...input,id:'copy',version:1};return {ok:true,note:copy};}
  });
  await model.act('list');model.edit('test',{body:'draft body'});await model.save();
  assert.equal(model.get().notes[0].body,'draft body');assert.equal(model.get().dirty,true);
  assert.ok(await model.saveCopy());assert.equal(copy.body,'draft body');assert.equal(model.get().dirty,false);model.dispose();
});

test('capture-style append flushes the current draft before writing selection',async()=>{
  let note={id:'test',title:'Note',folderId:'notes',body:'old body',version:1,deletedAt:null};const order=[];
  const model=await controller(async input=>{
    if(input.action==='list')return {ok:true,folders:[{id:'notes',name:'Notes'}],notes:[note]};
    if(input.action==='update'){order.push('update');note={...note,body:input.body,version:note.version+1};return {ok:true,note};}
    if(input.action==='appendText'){order.push('append');note={...note,body:note.body+'<p>selection</p>',version:note.version+1};return {ok:true,note};}
  });
  await model.act('list');model.edit('test',{body:'draft body'});
  assert.ok(await model.act('appendText',{id:'test',text:'selection'}));
  assert.deepEqual(order,['update','append']);assert.equal(model.get().dirty,false);assert.equal(note.body,'draft body<p>selection</p>');model.dispose();
});

test('capture-style rich append flushes drafts through the shared store before appending',async()=>{
  const store=await fixture(),{note}=await store.run({action:'create',title:'Rich target',body:'old'}),order=[];
  const model=await controller(async input=>{
    order.push(input.action);const result=await store.run(input);
    if(!result.ok)throw Object.assign(new Error(result.message),{code:result.code});
    return result;
  });
  await model.act('list');model.edit(note.id,{body:'<p>unsaved <b>draft</b></p>'});
  const fragment='<ol><li><i>selected item</i></li></ol>';
  assert.ok(await model.act('appendFragment',{id:note.id,body:fragment}));
  assert.deepEqual(order,['list','update','appendFragment']);assert.equal(model.get().dirty,false);
  const actual=(await store.run({action:'get',id:note.id})).note;
  assert.equal(actual.body,'<p>unsaved <b>draft</b></p>'+fragment);assert.equal(actual.version,3);
  model.dispose();await store.close();
});

test('failed draft flush never appends; retry flushes first and appends exactly once',async()=>{
  let note={id:'test',title:'Note',folderId:'notes',body:'old',version:1,deletedAt:null};let failOnce=true,appends=0;
  const model=await controller(async input=>{
    if(input.action==='list')return {ok:true,folders:[{id:'notes',name:'Notes'}],notes:[note]};
    if(input.action==='update'){
      if(failOnce){failOnce=false;throw Object.assign(new Error('temporary failure'),{code:'storage_error'});}
      note={...note,body:input.body,version:note.version+1};return {ok:true,note};
    }
    if(input.action==='appendText'){appends++;note={...note,body:note.body+'<p>selection</p>',version:note.version+1};return {ok:true,note};}
  });
  await model.act('list');model.edit('test',{body:'draft'});
  assert.equal(await model.act('appendText',{id:'test',text:'selection'}),null);
  assert.equal(appends,0);assert.equal(model.get().dirty,true);assert.equal(model.get().problem.draftId,'test');
  assert.ok(await model.act('appendText',{id:'test',text:'selection'}));
  assert.equal(appends,1);assert.equal(note.body,'draft<p>selection</p>');assert.equal(model.get().dirty,false);model.dispose();
});

test('title and default sorting preferences survive reopening the root notebook',async()=>{
 const storage=memoryStorage(),store=await Notebook.open(storage);
 assert.equal((await store.run({action:'setFolderSort',id:'notes',sortBy:'title',sortOrder:'asc'})).folder.sortBy,'title');
 await store.close();const reopened=await Notebook.open(storage);
 assert.equal((await reopened.run({action:'list'})).folders[0].sortBy,'title');
 assert.equal((await reopened.run({action:'setFolderSort',id:'notes',sortBy:'default',sortOrder:'desc'})).folder.sortBy,'default');
 await reopened.close();
});

test('hidden root metadata does not reserve a user folder name and new folders inherit global sorting',async()=>{
 const store=await fixture();
 const result=await store.run({action:'createFolder',name:'Notes',parentId:'notes'});
 assert.equal(result.ok,true);assert.equal(result.folder.parentId,null);assert.equal(result.folder.sortBy,'default');
 assert.equal((await store.run({action:'createFolder',name:'Notes'})).code,'duplicate');
 await store.close();
});
