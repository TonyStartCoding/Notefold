import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('./src/quote-edit.js',import.meta.url),'utf8');
// These are real pure editing policies, not a simulated DOM or React renderer.
const {quotePlan,quoteEmpty,quotePartitions,quoteTextLines,quoteTextBreaks,quotePlaceholderBreak}=Function(`${source}\nreturn {quotePlan,quoteEmpty,quotePartitions,quoteTextLines,quoteTextBreaks,quotePlaceholderBreak};`)();

test('quote Enter continues one container and exits only from an empty line',()=>{
  assert.equal(quotePlan({collapsed:true,insideQuote:true,empty:false}),'split-quote-line');
  assert.equal(quotePlan({collapsed:true,insideQuote:true,empty:true}),'exit-empty-line');
  assert.equal(quotePlan({collapsed:true,insideQuote:false}),'wrap-current-line');
  assert.equal(quotePlan({collapsed:false,insideQuote:false}),'wrap-selection');
  assert.equal(quotePlan({collapsed:false,insideQuote:true}),'merge-selection');
});
test('blank quote lines ignore zero-width and whitespace but preserve meaningful or embedded content',()=>{
  for(const value of ['',null,'  ','\u200b'])assert.equal(quoteEmpty(value,false),true);
  assert.equal(quoteEmpty('quoted',false),false);assert.equal(quoteEmpty('',true),false);
});
test('first middle last and sole empty-line exits keep both sides in order',()=>{
  const lines=['before','empty','after'];
  assert.deepEqual(quotePartitions(lines,1),{before:['before'],current:'empty',after:['after']});
  assert.deepEqual(quotePartitions(lines,0),{before:[],current:'before',after:['empty','after']});
  assert.deepEqual(quotePartitions(lines,2),{before:['before','empty'],current:'after',after:[]});
  assert.deepEqual(quotePartitions(['empty'],0),{before:[],current:'empty',after:[]});
  assert.equal(quotePartitions(lines,-1),null);assert.equal(quotePartitions(lines,3),null);
  assert.deepEqual(lines,['before','empty','after']);
});
test('line normalization preserves consecutive CR/LF lines and never doubles placeholder BRs',()=>{
  assert.deepEqual(quoteTextLines('first\r\nsecond\r\n\r\nlast'),['first','second','','last']);
  assert.deepEqual(quoteTextLines('a\nb\r'),['a','b','']);
  assert.equal(quotePlaceholderBreak({terminalBreak:true,caretAfter:false}),true);
  assert.equal(quotePlaceholderBreak({terminalBreak:true,caretAfter:true}),false);
  assert.equal(quotePlaceholderBreak({terminalBreak:false,caretAfter:false}),false);
});
test('raw CR/LF text uses precise offsets so a current middle line does not quote the entire note',()=>{
  assert.deepEqual(quoteTextBreaks('AA\nBB\nCC'),[{start:2,end:3},{start:5,end:6}]);
  assert.deepEqual(quoteTextBreaks('AA\r\nBB\rCC'),[{start:2,end:4},{start:6,end:7}]);
  assert.deepEqual(quoteTextBreaks('one paragraph'),[]);
  assert.match(source,/createTreeWalker\(scope,4\)/);assert.match(source,/quoteTextBreaks\(text.data\)/);
  assert.match(source,/quoteRangeMetadata/);assert.match(source,/quoteTrimBoundary\(left\)/);
});
test('DOM contract keeps root identity and scopes selected quote between preserved before/after fragments',()=>{
  assert.match(source,/root\.replaceChildren\(left,wrap,right\)/);
  assert.doesNotMatch(source,/root\.replaceWith\(/);
  assert.doesNotMatch(source,/out\.selectNodeContents\(root\);return out/);
  assert.match(source,/before\.cloneContents\(\),right=after\.cloneContents\(\)/);
  assert.match(source,/quoteExpandedRange\(root,point\)/);
  assert.match(source,/atNextStart/);
  assert.match(source,/scope\.querySelectorAll\('br'\)/);
  assert.doesNotMatch(source,/execCommand|innerHTML/);
});
test('quote continuation and exit contract maintains one line on each quote and a connected normal paragraph',()=>{
  assert.match(source,/paragraph\.replaceWith\(left,right\)/);
  assert.match(source,/replacement\.appendChild\(outside\)/);
  assert.match(source,/quote\.replaceWith\(replacement\)/);
  assert.match(source,/replacement\.appendChild\(right\)/);
  assert.match(source,/quote\.replaceChildren\(quoteNormalize\(quote,doc\)\)/);
  assert.match(source,/quoteRangeAtMarker/);assert.match(source,/quoteClearMarkers/);
  assert.match(source,/return \{handled:true,range:quoteCaret\(doc,outside\)\}/);
});
