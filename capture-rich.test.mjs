import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validBody} from './host/store.js';

const source=await readFile(new URL('./src/capture-rich.js',import.meta.url),'utf8');
const api=Function(`${source}\nreturn {captureRichSelection,captureTreePayload,wrapCaptureTree,captureRichTag,fallbackBody,normalizeText,serializeCaptureTree,captureListKind,captureListAttrs,stripProjectedListMarkers};`)();
const {captureRichSelection,captureTreePayload,wrapCaptureTree,captureRichTag,fallbackBody,normalizeText,serializeCaptureTree,captureListKind,captureListAttrs,stripProjectedListMarkers}=api;

test('rich selection has a safe plain-text fallback without a browser selection',()=>{
  assert.deepEqual(captureRichSelection('第一行\n第二行',null),{body:'<p>第一行<br>第二行</p>',text:'第一行\n第二行',rich:false});
  assert.equal(fallbackBody('<&>\n二'),'<p>&lt;&amp;&gt;<br>二</p>');
});

test('authoritative comparison normalizes only whitespace',()=>{
  assert.equal(normalizeText('  第一\n\t第二  '),'第一 第二');
  assert.equal(normalizeText('第一•第二'),'第一•第二');
  assert.notEqual(normalizeText('第一•第二'),normalizeText('第一 第二'));
});

test('pure serializer preserves paragraphs, line breaks, emphasis and partial list ancestors',()=>{
  const tree={tag:null,children:[
    {tag:'p',children:[{tag:'b',children:[{text:'粗体'}]},{text:'第一'}]},
    {tag:'p',children:[{tag:'i',children:[{text:'斜体'}]},{tag:'br'},{text:'第二'}]},
  ]};
  const result=serializeCaptureTree(tree);
  assert.equal(result.html,'<p><b>粗体</b>第一</p><p><i>斜体</i><br>第二</p>');
  assert.equal(normalizeText(result.text),'粗体第一 斜 体 第二'.replace('斜 体','斜体'));
  const partial={tag:null,children:[{tag:'li',children:[{text:'选中项'}]}]};
  const wrapped={tag:null,children:[{tag:'ul',listKind:'ul',children:partial.children}]};
  assert.equal(serializeCaptureTree(wrapped).html,'<ul><li>选中项</li></ul>');
});

test('pure serializer preserves numbered, dash, checklist metadata and nested lists',()=>{
  const tree={tag:null,children:[
    {tag:'ol',listKind:'ol',children:[{tag:'li',children:[{text:'编号'}]}]},
    {tag:'ul',listKind:'dash',children:[{tag:'li',children:[{text:'短划线'}]}]},
    {tag:'ul',listKind:'checklist',children:[{tag:'li',checked:true,children:[{text:'已办'}]}]},
  ]};
  const html=serializeCaptureTree(tree).html;
  assert.equal(html,'<ol><li>编号</li></ol><ul data-list-style="dash"><li>短划线</li></ul><ul data-checklist="true"><li data-checked="true">已办</li></ul>');
});

test('IR list metadata is mutually exclusive and unknown tags are absent from serializer output',()=>{
  assert.equal(captureListKind('ul',undefined,'dash'),'dash');
  assert.equal(captureListKind('ul','true','dash'),'checklist');
  assert.equal(captureListKind('ol',undefined,'dash'),'ol');
  assert.deepEqual(captureListAttrs('dash'),{'data-list-style':'dash'});
  assert.deepEqual(captureListAttrs('checklist'),{'data-checklist':'true'});
  const unknown={tag:'div',children:[{text:'保留文本'}]};
  assert.equal(serializeCaptureTree(unknown).html,'<div>保留文本</div>');
});

test('partial list context preserves every selected ancestor without copying sibling text',()=>{
  const selected={tag:null,children:[{text:'only selected'}]};
  const wrapped=wrapCaptureTree(selected,[{tag:'b'},{tag:'li'},{tag:'ul',kind:'dash'}]);
  const result=captureTreePayload(wrapped,'only selected');
  assert.equal(result.rich,true);assert.equal(result.body,'<ul data-list-style="dash"><li><b>only selected</b></li></ul>');
  assert.ok(validBody(result.body));
  const inner={tag:null,children:[{tag:'ul',children:[{tag:'li',children:[{text:'nested'}]}]}]};
  const outer=wrapCaptureTree(inner,[{tag:'li'},{tag:'ul',kind:'dash'}]);
  assert.equal(serializeCaptureTree(outer).html,'<ul data-list-style="dash"><li><ul><li>nested</li></ul></li></ul>');
});
test('strong/em aliases, void breaks and inline-before-list boundaries produce valid bodies',()=>{
  assert.equal(captureRichTag('strong'),'b');assert.equal(captureRichTag('em'),'i');
  const tree={tag:null,children:[{tag:'p',children:[{tag:'strong',children:[{text:'bold'}]},{tag:'br'},{tag:'em',children:[{text:'italic'}]}]},{tag:'ul',children:[{tag:'li',children:[{text:'parent'},{tag:'ol',children:[{tag:'li',children:[{text:'child'}]}]}]}]}]};
  const result=captureTreePayload(tree,'bold\nitalic\nparent\nchild');
  assert.equal(result.rich,true);assert.ok(validBody(result.body));assert.ok(result.body.includes('<b>bold</b><br><i>italic</i>'));
  assert.ok(!result.body.includes('</br>'));
});
test('projected list markers in DSH authority text do not demote rich list capture',()=>{
  const cases=[
    [{tag:'ul',children:[{tag:'li',children:[{text:'第一项'}]},{tag:'li',children:[{text:'第二项'}]}]},'• 第一项\n• 第二项'],
    [{tag:'ol',children:[{tag:'li',children:[{text:'第一项'}]},{tag:'li',children:[{text:'第二项'}]}]},'1. 第一项\n2. 第二项'],
    [{tag:'ul',listKind:'dash',children:[{tag:'li',children:[{text:'第一项'}]},{tag:'li',children:[{text:'第二项'}]}]},'– 第一项\n– 第二项'],
  ];
  for(const [tree,authority] of cases){
    const result=captureTreePayload(tree,authority);
    assert.equal(result.rich,true,authority);
    assert.match(result.body,/^<(?:ul|ol)/);
    assert.ok(!result.body.includes('• ')&&!result.body.includes('1. ')&&!result.body.includes('– '));
  }
  assert.equal(stripProjectedListMarkers('• 第一项\n• 第二项'),'第一项\n第二项');
  assert.equal(stripProjectedListMarkers('普通 - 文本'),'普通 - 文本');
});

test('only actual serialized text may pass the authority gate; unsupported or incomplete output falls back',()=>{
  const mismatch=captureTreePayload({tag:'p',children:[{text:'partial'}]},'complete selected text');
  assert.equal(mismatch.rich,false);assert.equal(mismatch.body,'<p>complete selected text</p>');
  const unsafe=captureTreePayload({tag:'script',children:[{text:'secret'}]},'secret');
  assert.equal(unsafe.rich,false);assert.equal(unsafe.body,'<p>secret</p>');
  const escaped=captureTreePayload({tag:'p',children:[{text:'<&> &amp;'}]},'<&> &amp;');
  assert.equal(escaped.rich,true);assert.equal(escaped.body,'<p>&lt;&amp;&gt; &amp;amp;</p>');assert.ok(validBody(escaped.body));
});
test('IR depth, node count and UTF-8 capacity overflow keep the full authoritative plain text',()=>{
  let tree={text:'selected'};for(let i=0;i<30;i++)tree={tag:null,children:[tree]};
  assert.equal(captureTreePayload(tree,'selected').rich,false);
  assert.equal(captureTreePayload({tag:null,children:Array.from({length:10001},()=>({text:'x'}))},'x'.repeat(10001)).rich,false);
  const oversized='中'.repeat(90000),result=captureTreePayload({tag:'p',children:[{text:oversized}]},oversized);
  assert.equal(result.rich,false);assert.equal(result.text,oversized);assert.equal(result.body,fallbackBody(oversized));
});

test('mixed top-level inline text is wrapped in paragraphs before appending after an existing note',()=>{
  const tree={tag:null,children:[{text:'intro'},{tag:'b',children:[{text:' bold'}]},{tag:'ul',children:[{tag:'li',children:[{text:'item'}]}]},{text:'tail'}]};
  const result=captureTreePayload(tree,'intro bold\nitem\ntail');
  assert.equal(result.rich,true);
  assert.equal(result.body,'<p>intro<b> bold</b></p><ul><li>item</li></ul><p>tail</p>');
  assert.ok(validBody('existing raw note'+result.body));
});

test('capture-rich source contract separates DOM adapter from pure IR serializer',()=>{
  assert.match(source,/range\.cloneContents\(\)/);
  assert.match(source,/function captureDomTree\(/);
  assert.match(source,/function serializeCaptureTree\(/);
  assert.match(source,/const rendered=serializeCaptureTree\(captureBlockRoot\(tree\)\)/);
  assert.match(source,/\[data-text-interaction-source\]/);
  assert.match(source,/startSource!==endSource/);
  assert.match(source,/\[hidden\],\[inert\],\[data-text-interaction-exclude\]/);
  assert.match(source,/MAX_NODES = 10000/);
  assert.match(source,/MAX_DEPTH = 24/);
  assert.match(source,/MAX_BODY_BYTES = 256 \* 1024/);
  assert.match(source,/normalizeText\(rendered\.text\)/);
  assert.doesNotMatch(source,/document\.querySelector(All)?\(/);
  assert.match(source,/No ES module export/);
});

test('dash marker comes only from computed list CSS in DOM adapter, never ordinary characters',()=>{
  assert.match(source,/getComputedStyle\(element\)/);
  assert.match(source,/listStyleType/);
  assert.match(source,/Only an explicit dash keyword/);
  assert.match(source,/marker\.replace/);
  assert.doesNotMatch(source,/dash\|\[–—-\]/);
  assert.doesNotMatch(source,/textContent.*dash|startsWith\(['"]-['"]\)/);
});
