import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('./src/editor.js',import.meta.url),'utf8');
const {offset,point}=Function(source.slice(source.indexOf('function editorCaretStructural('),source.indexOf('function createEditor(React)'))+';return {offset:editorCaretOffset,point:editorCaretPoint};')();
const text=value=>({nodeType:3,nodeName:'#text',length:value.length,childNodes:[],parentNode:null});
function element(name,...children){const node={nodeType:1,nodeName:name,childNodes:children,parentNode:null};for(const child of children)child.parentNode=node;return node;}
test('adjacent empty paragraphs have distinct restorable caret positions after a tagged paragraph',()=>{
 const tagged=element('P',element('SPAN',text('#tag')),text(' ')),a=element('P',element('BR')),b=element('P',element('BR')),root=element('DIV',tagged,a,b);
 const positions=[offset(root,tagged,tagged.childNodes.length),offset(root,a,0),offset(root,b,0)];
 assert.equal(new Set(positions).size,3);
 for(const paragraph of [a,b])assert.deepEqual(point(root,offset(root,paragraph,0)),[paragraph,0]);
});
test('soft break and empty paragraph after quote cannot restore to the previous text endpoint',()=>{
 const prefix=text('outside'),br=element('BR'),tail=text('after'),paragraph=element('P',prefix,br,tail),empty=element('P',element('BR')),root=element('DIV',element('BLOCKQUOTE',element('P',text('quote'))),paragraph,empty);
 assert.notEqual(offset(root,prefix,prefix.length),offset(root,paragraph,2));
 assert.deepEqual(point(root,offset(root,paragraph,2)),[paragraph,2]);
 assert.deepEqual(point(root,offset(root,empty,0)),[empty,0]);
});
test('transient tag wrappers and checkbox inputs do not change serialized caret coordinates',()=>{
 const inside=text('#tag'),wrapped=element('DIV',element('P',element('SPAN',inside),text(' ')),element('P',element('BR')));
 const plain=text('#tag'),clean=element('DIV',element('P',plain,text(' ')),element('P',element('BR')));
 assert.equal(offset(wrapped,inside,2),offset(clean,plain,2));
 const li=element('LI',element('INPUT'),text('todo')),root=element('DIV',element('UL',li));
 const saved=offset(root,li.childNodes[1],2);li.childNodes.shift();assert.equal(offset(root,li.childNodes[0],2),saved);
});

test('empty formatting wrappers get a visible caret placeholder, while content and existing breaks survive',()=>{
 const start=source.indexOf('  function ensureCaretPlaceholders('),end=source.indexOf('  function bodyValue(',start);
 const ensure=Function(source.slice(start,end)+';return ensureCaretPlaceholders;')();
 const empty={textContent:'',querySelector:()=>null,replaceChildren(node){this.replacement=node;}};
 const written={textContent:'keep',querySelector:()=>null,replaceChildren(){throw Error('must preserve text');}};
 const broken={textContent:'',querySelector:()=>({nodeName:'BR'}),replaceChildren(){throw Error('must preserve break');}};
 ensure({querySelectorAll:()=>[empty,written,broken],ownerDocument:{createElement:name=>({nodeName:name.toUpperCase()})}});
 assert.deepEqual(empty.replacement,{nodeName:'BR'});
});

test('tag replacement starts in the actual caret line after empty paragraphs',()=>{
 const start=Function(source.slice(source.indexOf('function editorTagStart('),source.indexOf('function createEditor(React)'))+';return editorTagStart;')();
 const first=text('FIRST'),hash=text('#'),last=element('P',hash);element('DIV',element('P',first),element('P',element('BR')),element('P',element('BR')),last);
 assert.deepEqual(start(last,hash,1,1),[hash,0]);
});
test('tag start walks split inline text but never consumes a soft line break',()=>{
 const start=Function(source.slice(source.indexOf('function editorTagStart('),source.indexOf('function createEditor(React)'))+';return editorTagStart;')();
 const hash=text('#'),query=text('abc'),block=element('P',text('before'),element('BR'),hash,element('B',query));
 assert.deepEqual(start(block,query,3,4),[hash,0]);
 const after=text('ab'),soft=element('P',text('#'),element('BR'),after);
 assert.equal(start(soft,after,2,3),null);
});
