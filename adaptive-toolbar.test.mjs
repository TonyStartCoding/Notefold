import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync}from'node:fs';
const source=readFileSync(new URL('./src/editor-controls.js',import.meta.url),'utf8');
const visible=Function(source+';return editorQuickVisibleCount;')();
test('tool overflow keeps the left prefix and progressively removes the right suffix',()=>{
 assert.equal(visible(500),8);assert.equal(visible(328),6);assert.equal(visible(292),5);assert.equal(visible(184),2);assert.equal(visible(148),1);assert.equal(visible(100),0);
 let previous=0;for(let available=32;available<600;available++){
  const count=visible(available);assert.ok(count>=previous);previous=count;
  const width=count===8?364:count===0?32:112+(count-1)*32+(count-1)*4+36;
  assert.ok(width<=available,`${count} tools in ${available}px`);
 }
});
test('touch sizes reserve the overflow target instead of wrapping',()=>{
 const widths=[112,...Array(7).fill(44)];
 for(let available=44;available<700;available++){
  const count=visible(available,widths,44);
  const width=widths.slice(0,count).reduce((sum,n)=>sum+n,0)+Math.max(0,count-1)*4+(count<8?44+(count?4:0):0);
  assert.ok(width<=available);
 }
});
