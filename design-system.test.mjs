import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('./src/ui.js',import.meta.url),'utf8');
function popupCase({anchorRect,clipRect,popupWidth=208,placement='top'}){
  const rect={left:0,top:0,right:1000,bottom:800},panel={getBoundingClientRect:()=>rect};
  const parent={parentElement:panel,getBoundingClientRect:()=>clipRect};
  const popup={parentElement:parent,closest:()=>panel,offsetParent:{getBoundingClientRect:()=>clipRect},style:{},scrollHeight:210,offsetWidth:popupWidth,offsetHeight:210,querySelector:()=>null};
  const anchor={getBoundingClientRect:()=>anchorRect};
  const React={useRef:x=>({current:x}),useLayoutEffect:fn=>fn(),useEffect:()=>{}};
  const hook=Function('React','window','getComputedStyle','innerWidth','innerHeight',source+';return useNotesPopup;')(React,{},()=>({overflowX:'hidden',overflowY:'hidden'}),1000,800);
  hook(true,{current:anchor},{current:popup},()=>{},placement);
  return popup.style;
}
test('theme menu stays inside the clipped folder pane and uses its coordinate origin',()=>{
  const style=popupCase({anchorRect:{left:410,right:490,top:740,bottom:772},clipRect:{left:250,right:510,top:0,bottom:800}});
  assert.equal(style.left,'44px');
  assert.equal(style.top,'524px');
  assert.equal(style.maxWidth,'244px');
});
test('format selector flips upward when there is insufficient space below',()=>{
  const style=popupCase({placement:'bottom',anchorRect:{left:740,right:820,top:660,bottom:692},clipRect:{left:600,right:1000,top:0,bottom:800}});
  assert.equal(style.top,'444px');
  assert.equal(style.left,'140px');
});
test('all theme action fills keep readable button labels in light and dark mode',()=>{
  const css=readFileSync(new URL('./src/design-system.css',import.meta.url),'utf8');
  const luminance=hex=>{let str=hex.slice(1);if(str.length===3)str=[...str].map(c=>c+c).join('');return str.match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);};
  const colors=[...css.matchAll(/--notefold-action:(#[0-9a-f]+)(?=[;}])/g)].map(x=>x[1]);
  assert.equal(colors.length,10);
  for(const [i,color] of colors.entries()){
    const a=luminance(color),b=luminance(i===0?'#241f00':i<5?'#fff':'#191b1d');
    assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,`${color} label contrast`);
  }
});

test('icon tooltip clamps at both horizontal edges and flips above a low control',()=>{
  const position=Function(source+';return notesTooltipPosition;')();
  const bounds={left:200,right:600,top:0,bottom:400};
  assert.deepEqual(position({left:200,right:232,top:30,bottom:62},180,32,bounds),{left:208,top:70});
  assert.deepEqual(position({left:568,right:600,top:350,bottom:382},180,32,bounds),{left:412,top:310});
});

test('dark overlay primary and secondary labels remain readable on the shared dark surface',()=>{
 const css=source.match(/body\[data-ds-dark-theme\]\{--notefold-overlay-surface:[^}]+/)[0];
 const read=name=>css.match(new RegExp('--notefold-overlay-'+name+':(#[0-9a-f]+)'))[1];
 const lum=hex=>hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
 for(const key of ['ink','muted'])assert.ok((lum(read(key))+.05)/(lum(read('surface'))+.05)>=4.5);
});
