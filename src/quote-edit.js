// Quote structure is owned by this editable root. Never replace the root itself.
function quoteElement(node){return node?.nodeType===1?node:node?.parentElement ?? null;}
function quoteInside(root,node){return !!node && (root===node || root.contains(node));}
function quoteNearest(root,node,selector){const el=quoteElement(node)?.closest(selector);return el && el!==root && root.contains(el)?el:null;}
function quoteContainer(root,node){let quote=quoteNearest(root,node,'blockquote');if(!quote)return null;for(let parent=quoteNearest(root,quote.parentElement,'blockquote');parent;parent=quoteNearest(root,quote.parentElement,'blockquote'))quote=parent;return quote;}
function quoteEmpty(text,hasEmbeddedContent=false){return !hasEmbeddedContent && !String(text ?? '').replace(/\u200b/g,'').trim();}
function quotePlan({collapsed=false,insideQuote=false,empty=false}){
  if(!collapsed)return insideQuote?'merge-selection':'wrap-selection';
  return insideQuote?(empty?'exit-empty-line':'split-quote-line'):'wrap-current-line';
}
function quotePartitions(items,index){if(!Number.isInteger(index)||index<0||index>=items.length)return null;return {before:items.slice(0,index),current:items[index],after:items.slice(index+1)};}
function quoteTextLines(text){return String(text).replace(/\r\n?/g,'\n').split('\n');}
function quotePlaceholderBreak({terminalBreak=false,caretAfter=false}){return terminalBreak && !caretAfter;}
const quoteStructuralTags=new Set(['P','DIV','H1','H2','H3','BLOCKQUOTE','UL','OL']);
function quotePoint(doc,node,offset){const r=doc.createRange();r.setStart(node,offset);r.collapse(true);return r;}
function quoteCaret(doc,node){const r=doc.createRange();r.selectNodeContents(node);r.collapse(true);return r;}
function quoteIndex(node){return Array.prototype.indexOf.call(node.parentNode.childNodes,node);}
const quoteRangeMetadata=new WeakMap();
function quoteTextBreaks(text){return Array.from(String(text).matchAll(/\r\n?|\n/g),match=>({start:match.index,end:match.index+match[0].length}));}
function quoteLineRange(root,node,offset){
  const doc=root.ownerDocument,point=quotePoint(doc,node,offset),block=quoteNearest(root,node,'p,div,h1,h2,h3,li'),scope=block || root;
  const out=doc.createRange();out.selectNodeContents(scope);
  const candidates=[],placeholder=quoteTrailingPlaceholder(Array.from(scope.childNodes));
  for(const br of scope.querySelectorAll('br'))if(br!==placeholder?.node || placeholder?.kind!=='br')candidates.push({start:quotePoint(doc,br.parentNode,quoteIndex(br)),end:quotePoint(doc,br.parentNode,quoteIndex(br)+1),lineBreak:true});
  const walker=doc.createTreeWalker(scope,4);let text;
  while((text=walker.nextNode()))for(const part of quoteTextBreaks(text.data)){
    candidates.push({start:quotePoint(doc,text,part.start),end:quotePoint(doc,text,part.end),lineBreak:true});
    if(candidates.length>10000)throw new Error('too many quote lines');
  }
  if(block && !candidates.length){out.selectNode(block);return out;}
  if(scope===root)for(const child of root.children)if(quoteStructuralTags.has(child.tagName) && !child.contains(node))candidates.push({start:quotePoint(doc,root,quoteIndex(child)),end:quotePoint(doc,root,quoteIndex(child)+1),lineBreak:false});
  let trimBefore=false;
  for(const boundary of candidates){
    if(boundary.end.compareBoundaryPoints(0,point)<=0 && boundary.end.compareBoundaryPoints(0,out)>0){out.setStart(boundary.end.startContainer,boundary.end.startOffset);trimBefore=boundary.lineBreak;}
    const endOfOut=out.cloneRange();endOfOut.collapse(false);
    if(boundary.start.compareBoundaryPoints(0,point)>=0 && boundary.start.compareBoundaryPoints(0,endOfOut)<0){const end=boundary.lineBreak?boundary.end:boundary.start;out.setEnd(end.startContainer,end.startOffset);}
  }
  if(block){
    const before=doc.createRange();before.selectNodeContents(block);before.setEnd(out.startContainer,out.startOffset);
    const after=doc.createRange();after.selectNodeContents(block);after.setStart(out.endContainer,out.endOffset);
    const prefix=before.cloneContents(),suffix=after.cloneContents();
    if(quoteEmpty(prefix.textContent,!!prefix.querySelector('br,ul,ol,input')))out.setStartBefore(block);
    if(quoteEmpty(suffix.textContent,!!suffix.querySelector('br,ul,ol,input')))out.setEndAfter(block);
  }
  quoteRangeMetadata.set(out,{trimBefore});return out;
}
function quoteExpandedRange(root,range){
  const a=quoteLineRange(root,range.startContainer,range.startOffset);
  if(range.collapsed)return a;
  const b=quoteLineRange(root,range.endContainer,range.endOffset),probe=b.cloneRange();
  probe.setEnd(range.endContainer,range.endOffset);
  // A selection ending at the next paragraph's offset zero excludes that line.
  const atNextStart=probe.toString()==='';
  const out=root.ownerDocument.createRange();out.setStart(a.startContainer,a.startOffset);
  out.setEnd(atNextStart?b.startContainer:b.endContainer,atNextStart?b.startOffset:b.endOffset);
  quoteRangeMetadata.set(out,quoteRangeMetadata.get(a) || {});return out;
}
function quoteTrailingPlaceholder(nodes){
  const leaves=[];
  function scan(node){if(node.nodeType===3 && node.data.length || node.nodeType===1 && (node.tagName==='BR'||node.hasAttribute('data-notefold-quote-caret')))leaves.push(node);else for(const child of node.childNodes ?? [])scan(child);}
  for(const node of nodes)scan(node);
  let last=-1;for(let i=leaves.length-1;i>=0;i--){if(!(leaves[i].nodeType===1 && leaves[i].hasAttribute('data-notefold-quote-caret'))){last=i;break;}}
  const terminal=leaves[last],caretAfter=leaves.slice(last+1).some(node=>node.nodeType===1&&node.hasAttribute('data-notefold-quote-caret'));
  const kind=terminal?.nodeName==='BR'?'br':terminal?.nodeType===3 && /(?:\r\n?|\n)$/.test(terminal.data)?'text':null;
  return quotePlaceholderBreak({terminalBreak:!!kind,caretAfter})?{node:terminal,kind}:null;
}
function quoteInlineLines(nodes,doc){
  const ignore=quoteTrailingPlaceholder(nodes),lines=[doc.createDocumentFragment()];
  function append(leaf,path){let parent=lines[lines.length-1];for(const wrapper of path)parent=parent.appendChild(wrapper.cloneNode(false));parent.appendChild(leaf);}
  function visit(node,path){
    if(node.nodeType===3){const value=ignore?.node===node&&ignore.kind==='text'?node.data.replace(/(?:\r\n?|\n)$/,''):node.data;const parts=quoteTextLines(value);parts.forEach((text,index)=>{if(index)lines.push(doc.createDocumentFragment());if(text)append(doc.createTextNode(text),path);});return;}
    if(node.nodeType!==1)return;
    if(node.tagName==='BR'){if(node!==ignore?.node)lines.push(doc.createDocumentFragment());return;}
    if(!node.childNodes.length){append(node.cloneNode(false),path);return;}
    for(const child of node.childNodes)visit(child,[...path,node]);
  }
  for(const node of nodes)visit(node,[]);
  return lines.map(line=>{const p=doc.createElement('p');p.appendChild(line);if(!p.textContent && !p.querySelector('br,input,ul,ol'))p.appendChild(doc.createElement('br'));return p;});
}
function quoteTrimBoundary(fragment){
  const walker=fragment.ownerDocument.createTreeWalker(fragment,5);let node,last=null;
  while((node=walker.nextNode()))if(node.nodeType===3&&node.data.length || node.nodeType===1&&node.tagName==='BR')last=node;
  if(last?.nodeType===3)last.data=last.data.replace(/(?:\r\n?|\n)$/,'');else if(last?.tagName==='BR')last.remove();
}
function quoteNormalize(fragment,doc){
  const output=doc.createDocumentFragment();let inline=[];
  const flush=()=>{if(inline.length){for(const p of quoteInlineLines(inline,doc))output.appendChild(p);inline=[];}};
  function collect(nodes){for(const node of nodes){
    if(node.nodeType===1 && (node.tagName==='UL'||node.tagName==='OL')){
      flush();const list=node.cloneNode(true);
      for(const nested of list.querySelectorAll('blockquote'))nested.replaceWith(...Array.from(nested.childNodes));
      output.appendChild(list);continue;
    }
    if(node.nodeType===1 && quoteStructuralTags.has(node.tagName)){
      flush();
      if(node.querySelector('p,div,h1,h2,h3,blockquote,ul,ol'))collect(Array.from(node.childNodes));
      else for(const p of quoteInlineLines(Array.from(node.childNodes),doc))output.appendChild(p);
      continue;
    }
    inline.push(node);
  }}
  collect(Array.from(fragment.childNodes));flush();
  if(!output.childNodes.length){const p=doc.createElement('p');p.appendChild(doc.createElement('br'));output.appendChild(p);}
  return output;
}
function quoteMarker(doc){const marker=doc.createElement('span');marker.setAttribute('data-notefold-quote-caret','true');return marker;}
function quoteClearMarkers(root){for(const marker of root.querySelectorAll('[data-notefold-quote-caret]'))marker.remove();}
function quoteRangeAtMarker(root,fallback){
  const doc=root.ownerDocument,marker=root.querySelector('[data-notefold-quote-caret]');
  const range=marker?quotePoint(doc,marker.parentNode,quoteIndex(marker)):quoteCaret(doc,fallback);
  quoteClearMarkers(root);return range;
}
function quoteRemove(root,range){
  const quote=quoteContainer(root,range?.startContainer);
  if(!quote || !quoteInside(root,range.commonAncestorContainer))return {handled:false,range:null};
  const doc=root.ownerDocument,collapsed=range.collapsed;quoteClearMarkers(root);
  const end=quoteMarker(doc),finish=range.cloneRange();finish.collapse(false);finish.insertNode(end);
  let start=null;
  if(!collapsed){start=quoteMarker(doc);const begin=range.cloneRange();begin.collapse(true);begin.insertNode(start);}
  quote.replaceWith(...Array.from(quote.childNodes));
  const restored=doc.createRange();
  if(start){restored.setStartAfter(start);restored.setEndBefore(end);}else{restored.setStartBefore(end);restored.collapse(true);}
  quoteClearMarkers(root);return {handled:true,range:restored};
}
function quoteApply(root,range){
  if(!root || !range || !quoteInside(root,range.commonAncestorContainer))return {handled:false,range:null};
  const doc=root.ownerDocument,startQuote=quoteContainer(root,range.startContainer),endQuote=quoteContainer(root,range.endContainer);
  if(startQuote && startQuote===endQuote)return {handled:true,range};
  quoteClearMarkers(root);
  const collapsed=range.collapsed;
  let point=range.cloneRange();
  if(collapsed){const marker=quoteMarker(doc);point.insertNode(marker);point=quotePoint(doc,marker.parentNode,quoteIndex(marker));}
  const expanded=quoteExpandedRange(root,point);
  const before=doc.createRange();before.selectNodeContents(root);before.setEnd(expanded.startContainer,expanded.startOffset);
  const after=doc.createRange();after.selectNodeContents(root);after.setStart(expanded.endContainer,expanded.endOffset);
  const left=before.cloneContents(),right=after.cloneContents();let selected=expanded.cloneContents();
  if(quoteRangeMetadata.get(expanded)?.trimBefore)quoteTrimBoundary(left);
  const common=quoteElement(expanded.commonAncestorContainer);
  if(common && (common.tagName==='UL'||common.tagName==='OL')){const list=common.cloneNode(false);list.appendChild(selected);selected=doc.createDocumentFragment();selected.appendChild(list);}
  const wrap=doc.createElement('blockquote');wrap.appendChild(quoteNormalize(selected,doc));
  // Replace children, not the React-owned editable. Before/after clones retain
  // unselected paragraph/list/paint structure and are never included in the quote.
  root.replaceChildren(left,wrap,right);
  let caret;
  if(collapsed)caret=quoteRangeAtMarker(root,wrap.firstChild);
  else{quoteClearMarkers(root);caret=doc.createRange();caret.selectNodeContents(wrap);caret.collapse(false);}
  return {handled:true,range:caret};
}
function quoteEnter(root,range){
  if(!root || !range || !quoteInside(root,range.commonAncestorContainer))return {handled:false,range:null};
  const quote=quoteContainer(root,range.startContainer);
  if(!quote || quote!==quoteContainer(root,range.endContainer) || quoteNearest(root,range.startContainer,'li'))return {handled:false,range:null};
  if(!range.collapsed){range.deleteContents();range.collapse(true);}
  const doc=root.ownerDocument;quoteClearMarkers(root);
  const marker=quoteMarker(doc);range.insertNode(marker);
  quote.replaceChildren(quoteNormalize(quote,doc));
  const current=quote.querySelector('[data-notefold-quote-caret]');
  const paragraph=quoteNearest(quote,current,'p');
  if(!current || !paragraph)throw new Error('quote caret could not be restored');
  const parts=quotePartitions(Array.from(quote.childNodes),Array.prototype.indexOf.call(quote.childNodes,paragraph));
  const plan=quotePlan({collapsed:true,insideQuote:true,empty:quoteEmpty(paragraph.textContent,!!paragraph.querySelector('ul,ol,input'))});
  if(plan==='exit-empty-line'){
    const left=doc.createElement('blockquote'),right=doc.createElement('blockquote'),outside=doc.createElement('p');outside.appendChild(doc.createElement('br'));
    left.append(...parts.before);right.append(...parts.after);quoteClearMarkers(left);quoteClearMarkers(right);
    const replacement=doc.createDocumentFragment();
    if(!quoteEmpty(left.textContent,!!left.querySelector('ul,ol,li')))replacement.appendChild(left);
    replacement.appendChild(outside);
    if(!quoteEmpty(right.textContent,!!right.querySelector('ul,ol,li')))replacement.appendChild(right);
    quote.replaceWith(replacement);quoteClearMarkers(root);
    return {handled:true,range:quoteCaret(doc,outside)};
  }
  const leftRange=doc.createRange();leftRange.selectNodeContents(paragraph);leftRange.setEndBefore(current);
  const rightRange=doc.createRange();rightRange.selectNodeContents(paragraph);rightRange.setStartAfter(current);
  const left=doc.createElement('p'),right=doc.createElement('p');left.appendChild(leftRange.cloneContents());right.appendChild(rightRange.cloneContents());
  if(!left.textContent && !left.querySelector('br'))left.appendChild(doc.createElement('br'));
  if(!right.textContent && !right.querySelector('br'))right.appendChild(doc.createElement('br'));
  paragraph.replaceWith(left,right);quoteClearMarkers(root);
  return {handled:true,range:quoteCaret(doc,right)};
}
