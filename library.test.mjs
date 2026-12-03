import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const code=await readFile(new URL('./src/library.js',import.meta.url),'utf8');
const {noteTags,noteGroups,folderPath,validTagInput,subtreeSummary,scopeNotes}=Function(code+';return {noteTags,noteGroups,folderPath,validTagInput,subtreeSummary,scopeNotes}')();
const nav=await readFile(new URL('./src/navigation.js',import.meta.url),'utf8');
const menuFor=Function(code+';'+nav+';return libraryMenu')();
test('folder menu keeps sort field and direction independent and sends both',()=>{const requests=[];const entries=menuFor({menu:{kind:'folder',id:'f',sub:'sort'},folders:[{id:'f',sortBy:'createdAt',sortOrder:'desc'}],t:key=>key,notebook:{act:(...args)=>requests.push(args)}}); assert.deepEqual(entries.filter(x=>x[2]?.checked).map(x=>x[0]),['createdAt','desc']);entries.find(x=>x[0]==='asc')[1]();assert.deepEqual(requests,[['setFolderSort',{id:'f',sortBy:'createdAt',sortOrder:'asc'}]]);});
test('trash menu only offers restore and confirmed permanent deletion',()=>{const dialogs=[];const entries=menuFor({menu:{kind:'note',id:'n'},notes:[{id:'n',deletedAt:'now'}],t:key=>key,openDialog:(...args)=>dialogs.push(args)});assert.deepEqual(entries.map(x=>x[0]),['restore','erase']);entries[1][1]();assert.deepEqual(dialogs,[['deletePermanently','','n']]);});
const samples=[{id:'a',folderId:'work',title:'Project',preview:'',tags:['🌱']},{id:'b',folderId:'home',title:'',preview:'PROJECT',tags:[]},{id:'c',folderId:'work',title:'project',preview:'',deletedAt:'yesterday',tags:['🌱']}];
test('folder search never leaks notes from other folders or trash',()=>assert.deepEqual(scopeNotes(samples,'work',' project ').map(n=>n.id),['a']));
test('tag, trash and library searches keep distinct scopes',()=>{for(const [s,expected] of [['all',['a','b']],['trash',['c']],['tag:🌱',['a']]])assert.deepEqual(scopeNotes(samples,s,'pro').map(n=>n.id),expected);});
test('folder removal preview counts the subtree without unrelated notes',()=>{const folders=[{id:'a'},{id:'b',parentId:'a'},{id:'c'}];const notes=[{folderId:'a'},{folderId:'b',deletedAt:'today'},{folderId:'c'}];assert.deepEqual(subtreeSummary('a',folders,notes),{children:1,live:1,trashed:1});});
test('tags support Chinese, digits, flags, joined emoji, rich punctuation and normalized deduplication',()=>{
  assert.deepEqual(noteTags('#研发，#123 #👩🏽‍💻 #🇨🇳 #研发。＃café #cafe\u0301'),['研发','123','👩🏽‍💻','🇨🇳','café']);
  for(const valid of ['工作','＃🌱',' #2026 ']) assert.equal(validTagInput(valid),true);
  for(const invalid of ['#','<script>','a b'])assert.equal(validTagInput(invalid),false);
});
test('creation order crosses date groups, leaving pinned notes first',()=>{
  const date=(day)=>new Date(2026,5,day,12).toISOString();const notes=[{id:'new',createdAt:date(8),updatedAt:date(5)},{id:'old',createdAt:date(5),updatedAt:date(8)},{id:'middle',createdAt:date(7),updatedAt:date(7)},{id:'pin',pinned:true,createdAt:date(6),updatedAt:date(6)}];
  const ids=(field,asc)=>noteGroups(notes,field,asc,false,new Date(date(8))).flatMap(([,rows])=>rows.map(n=>n.id));
  assert.deepEqual(ids('createdAt',true),['pin','old','middle','new']);assert.deepEqual(ids('updatedAt',false),['pin','old','middle','new']);assert.deepEqual(ids('createdAt',false),['pin','new','middle','old']);
});
test('nested folder destinations include ancestor names',()=>{const f=[{id:'a'},{id:'b',parentId:'a'},{id:'c',parentId:'b'}];assert.equal(folderPath('c',f,x=>x),'a › b › c');});

const {tagSpaceConfirmed,confirmedTextTags,confirmedBodyTags}=Function(code+';return {tagSpaceConfirmed,confirmedTextTags,confirmedBodyTags}')();
test('only horizontal spaces confirm manually typed tags, never blur/save/end or line breaks',()=>{
 for(const suffix of ['', '\n', '\r\n', '\t', '\n ', '\n\u00a0'])assert.equal(tagSpaceConfirmed(suffix),false,JSON.stringify(suffix));
 for(const suffix of [' ', '\u00a0', '\u3000', ' next'])assert.equal(tagSpaceConfirmed(suffix),true);
 assert.deepEqual(confirmedTextTags('#待确认'),[]);
 assert.deepEqual(confirmedTextTags('#已确认 #待确认'),['已确认']);
 assert.deepEqual(confirmedTextTags('#换行\n#制表\t#全角\u3000#不换行\u00a0#普通 '),['全角','不换行','普通']);
 assert.deepEqual(confirmedTextTags('#甲, #乙。 #丙\n '),[]);
 assert.deepEqual(confirmedTextTags('#cafe\u0301 #👩🏽‍💻 #中文 #123 #中文 '),['café','👩🏽‍💻','中文','123']);
 assert.deepEqual(confirmedTextTags('#确认 ').concat(confirmedTextTags('#确认')),['确认']);
});
test('body tag indexing preserves spaces across formatting but does not confirm through a paragraph or BR',()=>{
 const text=data=>({nodeType:3,data});
 const element=(nodeName,...childNodes)=>({nodeType:1,nodeName,childNodes});
 const samples=new Map([
  ['pending',element('FRAGMENT',element('P',text('#末尾')),element('P',element('BR')))],
  ['soft',element('FRAGMENT',element('P',text('#软换行'),element('BR'),text(' 后续')))],
  ['formatted',element('FRAGMENT',element('P',text('#'),element('B',text('已确认')),text('\u00a0')))],
  ['siblings',element('FRAGMENT',element('P',text('#段落结束')),text(' '))],
 ]);
 const mockDocument={createElement(){return {set innerHTML(value){this.content=samples.get(value);}};}};
 const parse=Function('document',code+';return confirmedBodyTags;')(mockDocument);
 assert.deepEqual(parse('pending'),[]);
 assert.deepEqual(parse('soft'),[]);
 assert.deepEqual(parse('siblings'),[]);
 assert.deepEqual(parse('formatted'),['已确认']);
});

test('All notes exposes only new folder and sort, with screenshot ordering in its submenu',()=>{
 const input={menu:{kind:'folder',id:'all'},folders:[{id:'notes',sortBy:'updatedAt',sortOrder:'desc'}],t:k=>k,notebook:{act:()=>{}}};
 assert.deepEqual(menuFor(input).map(x=>x[0]),['addFolder','sort']);
 assert.deepEqual(menuFor({...input,menu:{...input.menu,sub:'sort'}}).map(x=>x[2].key),['default','updatedAt','createdAt','title','asc','desc']);
});
test('title sorting is natural, keeps pinned notes first, and dates follow the selected field',()=>{
 const {noteStamp,effectiveNoteSort}=Function(code+';return {noteStamp,effectiveNoteSort}')();
 const notes=[{id:'b',title:'Note 10'},{id:'a',title:'Note 2'},{id:'p',title:'Z',pinned:true}];
 assert.deepEqual(noteGroups(notes,'title',true,false,new Date(),'en').flatMap(([,r])=>r.map(n=>n.id)),['p','a','b']);
 assert.equal(effectiveNoteSort({sortBy:'default'},[{id:'notes',sortBy:'createdAt'}]),'createdAt');
 assert.equal(effectiveNoteSort({sortBy:'title'},[{id:'notes',sortBy:'createdAt'}]),'title');
 const n={createdAt:'2020-01-01',updatedAt:'2026-01-01',deletedAt:'2026-02-01'};
 assert.equal(noteStamp(n,'createdAt'),n.createdAt);assert.equal(noteStamp(n,'updatedAt'),n.updatedAt);
});
