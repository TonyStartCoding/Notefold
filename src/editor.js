const editorEn = {
  editorTitle: 'Title', editorBody: 'Note body', editorPlaceholder: '', editorTagSuggestions: 'Existing tags', editorTagEmpty: 'No matching tags', editorUndo:'Undo', editorRedo:'Redo', editorCut:'Cut', editorCopy:'Copy', editorPaste:'Paste', editorSelectAll:'Select all', editorClipboardError:'Clipboard unavailable. Use the keyboard paste shortcut.',
  editorFormat: 'Format', editorTools: 'Text formatting', editorType: 'Text', editorLists: 'Lists',
  editorHeading: 'Title', editorSubtitle: 'Heading', editorSubheading: 'Subheading', editorBodyText: 'Body', editorBold: 'Bold', editorItalic: 'Italic',
  editorUnderline: 'Underline', editorStrike: 'Strikethrough', editorQuote: 'Quote', editorBullets: 'Bulleted list', editorDash: 'Dash list', editorNumbers: 'Numbered list', editorColors: 'Text color', editorHighlight: 'Highlight color', editorSize: 'Text size', colorDefault:'Default',colorNone:'None',colorBlack:'Black',colorGray:'Gray',colorRed:'Red',colorOrange:'Orange',colorGreen:'Green',colorBlue:'Blue',colorPurple:'Purple',colorYellow:'Yellow',colorPink:'Pink',
  editorChecklist: 'Checklist', editorToggle: 'Mark item complete', editorUntoggle: 'Mark item incomplete',
  editorQuoteError:'Couldn’t apply quote formatting. Select the text and try again.', editorTrash: 'Recently deleted · Read-only', editorLimit: 'This edit exceeds the note size limit (256 KiB).',
};
const editorZh = {
  editorTitle: '标题', editorBody: '笔记正文', editorPlaceholder: '', editorTagSuggestions: '已有标签', editorTagEmpty: '没有匹配的标签', editorUndo:'撤销', editorRedo:'重做', editorCut:'剪切', editorCopy:'复制', editorPaste:'粘贴', editorSelectAll:'全选', editorClipboardError:'无法读取剪贴板，请使用快捷键粘贴。',
  editorFormat: '格式', editorTools: '文本格式', editorType: '文字', editorLists: '列表',
  editorHeading: '标题', editorSubtitle: '小标题', editorSubheading: '副标题', editorBodyText: '正文', editorBold: '粗体', editorItalic: '斜体',
  editorUnderline: '下划线', editorStrike: '删除线', editorQuote: '引用块', editorBullets: '项目符号列表', editorDash: '短划线列表', editorNumbers: '编号列表', editorColors: '文字颜色', editorHighlight:'文字高亮',editorSize:'字号',colorDefault:'默认',colorNone:'无高亮',colorBlack:'黑色',colorGray:'灰色',colorRed:'红色',colorOrange:'橙色',colorGreen:'绿色',colorBlue:'蓝色',colorPurple:'紫色',colorYellow:'黄色',colorPink:'粉色',
  editorChecklist: '核对清单', editorToggle: '标记为已完成', editorUntoggle: '标记为未完成',
  editorQuoteError:'当前引用选区未能安全转换，请重新选择文本。', editorTrash: '最近删除 · 只读', editorLimit: '本次编辑超出了笔记大小限制（256 KiB）。',
};

// Pure input policy shared by desktop keydown and mobile beforeinput. Never parse
// headings: #words remain ordinary text so the notebook's tag index stays intact.
function editorInputRule({ inputType, data = '', prefix = '', list = '', empty = false, atStart = false, beforeCheckbox = false, checkbox = false, collapsed = true, composing = false, modified = false }) {
  if (composing || modified || !collapsed) return null;
  if (checkbox && (inputType === 'deleteContentBackward' || inputType === 'deleteContentForward')) return 'exit-list';
  if (checkbox) return null;
  if (list === 'checklist' && (inputType === 'deleteContentBackward' && (atStart || empty) || inputType === 'deleteContentForward' && (beforeCheckbox || empty))) return 'exit-list';
  if (inputType === 'insertParagraph' && ['ol', 'ul', 'dash', 'checklist'].includes(list)) return empty ? 'exit-list' : 'split-list';
  // Dash and dot are separate list markers, never interchangeable styles.
  if (inputType === 'insertText' && data === ' ' && !list) return prefix === '1.' ? 'ordered' : prefix === '-' ? 'dash' : null;
  return null;
}
function editorListKind(tag, checklist, style) {
  return tag === 'ol' ? 'ol' : tag === 'ul' ? checklist === 'true' ? 'checklist' : style === 'dash' ? 'dash' : 'ul' : '';
}
function editorListAttributes(kind) {
  return kind === 'checklist' ? {'data-checklist':'true'} : kind === 'dash' ? {'data-list-style':'dash'} : {};
}
function editorTagContext(text, offset, tags=[]) {
  const value=String(text??''), at=Math.max(0,Math.min(Number.isFinite(offset)?offset:value.length,value.length));
  const line=value.slice(0,at), match=/(^|[\s>])#([\p{L}\p{M}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200d_\-]*)$/u.exec(line);
  if(!match)return null;
  const query=match[2], known=[...new Set(tags.map(String))];
  return {query,start:at-query.length-1,confirmed:tagSpaceConfirmed(value.slice(at)),suggestions:known.filter(tag=>tag.toLocaleLowerCase().startsWith(query.toLocaleLowerCase()))};
}
function editorTagMatches(text) {
  const matches=[];
  const re=/(^|[\s>])([#＃][\p{L}\p{M}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200d_\-]+)/gu;
  for(const match of String(text??'').matchAll(re)){const token=match[2],start=(match.index??0)+match[1].length;matches.push({start,end:start+token.length,token});}
  return matches;
}
const editorColorPalette = [
  ['default', 'default'], ['gray', '#6b7280'], ['red', '#dc2626'],
  ['orange', '#ea580c'], ['green', '#16a34a'], ['blue', '#2563eb'], ['purple', '#9333ea'],
];
const editorHighlightPalette = [['none','none'],['yellow','#fef08a'],['orange','#fed7aa'],['green','#bbf7d0'],['blue','#bfdbfe'],['pink','#fecdd3'],['purple','#e9d5ff']];
const editorHighlightValues = new Set(editorHighlightPalette.map(([,value])=>value));
const editorColorValues = new Set(editorColorPalette.map(([, value]) => value).filter(Boolean));
function editorPaintValue(value) {
  const raw=String(value ?? '').trim().toLowerCase();
  const match=/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/.exec(raw);
  if(match && match.slice(1).every(n=>Number(n)<=255))return '#'+match.slice(1).map(n=>Number(n).toString(16).padStart(2,'0')).join('');
  return raw;
}
function editorCanonicalColor(value) {
  const raw=editorPaintValue(value),canonical=raw==='#010203'?'default':raw;
  return editorColorValues.has(canonical)?canonical:null;
}
function editorCanonicalHighlight(value) {
  const raw=editorPaintValue(value),canonical=raw==='#010204'?'none':raw;
  return editorHighlightValues.has(canonical)?canonical:null;
}
function editorTailClickPolicy({button=0,modified=false,composing=false,locked=false,excluded=false,dragged=false,y,bodyTop,contentBottom}) {
  return button===0 && !modified && !composing && !locked && !excluded && !dragged &&
    Number.isFinite(y) && Number.isFinite(bodyTop) && Number.isFinite(contentBottom) && y>=bodyTop && y>contentBottom+3;
}
function editorToolbarFits(width, before, after, tools, padding = 0, gaps = 0) {
  return width > 0 && width - before - after - padding - gaps >= tools;
}
function editorListPartitions(items, index) {
  if (!Number.isInteger(index) || index < 0 || index >= items.length) return null;
  return { before: items.slice(0, index), current: items[index], after: items.slice(index + 1) };
}

// Bounded document history includes structural DOM edits and native input alike.
function createEditorHistory(limit=100, byteLimit=4*1024*1024) {
  let entries=[], index=-1, lastGroup='', lastTime=0;
  return {
    reset(value){entries=[value];index=0;lastGroup='';lastTime=0;},
    push(value,group='',now=Date.now()){
      if(entries[index]?.html===value.html)return;
      entries=entries.slice(0,index+1);
      if(group && group===lastGroup && now-lastTime<650 && index>0)entries[index]=value;
      else {entries.push(value);index++;}
      lastGroup=group;lastTime=now;
      while(entries.length>1 && (entries.length>limit || entries.reduce((n,e)=>n+e.html.length*2,0)>byteLimit)){entries.shift();index--;}
    },
    move(delta){const next=index+delta;if(next<0||next>=entries.length)return null;index=next;lastGroup='';return entries[index];},
    bookmark(selection){if(entries[index]){if(JSON.stringify(entries[index].selection)!==JSON.stringify(selection))lastGroup='';entries[index].selection=selection;}},
  };
}

// Logical positions count structural boundaries as well as text. Empty sibling
// paragraphs and soft breaks must never share the previous paragraph's endpoint.
function editorCaretStructural(node){return node.nodeType===1 && /^(P|DIV|LI|UL|OL|BLOCKQUOTE|H[1-6])$/.test(node.nodeName);}
function editorCaretWeight(node){
  if(node.nodeType===3)return node.length;
  if(node.nodeType!==1)return 0;
  if(node.nodeName==='INPUT')return 0;
  if(node.nodeName==='BR')return 1;
  return (editorCaretStructural(node)?2:0)+Array.from(node.childNodes).reduce((sum,child)=>sum+editorCaretWeight(child),0);
}
function editorCaretOffset(root,node,offset){
  let value=node.nodeType===3?offset:(node!==root&&editorCaretStructural(node)?1:0)+Array.from(node.childNodes).slice(0,offset).reduce((sum,child)=>sum+editorCaretWeight(child),0);
  for(let child=node;child!==root&&child.parentNode;child=child.parentNode){
    const parent=child.parentNode;
    for(const sibling of parent.childNodes){if(sibling===child)break;value+=editorCaretWeight(sibling);}
    if(parent!==root&&editorCaretStructural(parent))value++;
  }
  return value;
}
function editorCaretPoint(root,offset){
  function inside(parent,value){
    const children=Array.from(parent.childNodes);
    for(let i=0;i<children.length;i++){
      const node=children[i],weight=editorCaretWeight(node);
      if(!weight)continue;
      if(value===0)return [parent,i];
      if(value<=weight){
        if(node.nodeType===3)return [node,Math.min(value,node.length)];
        if(node.nodeName==='BR')return [parent,i+1];
        if(editorCaretStructural(node)){
          if(value===weight)return [parent,i+1];
          return inside(node,value-1);
        }
        return inside(node,value);
      }
      value-=weight;
    }
    return [parent,children.length];
  }
  return inside(root,Math.max(0,offset));
}

// Walk backwards from the real caret. A text-count roundtrip would collapse
// empty paragraphs and soft breaks into the preceding line's endpoint.
function editorTagStart(scope,node,offset,length){
  let remaining=length;
  while(node){
    if(node.nodeType===3){
      const take=Math.min(offset,remaining);offset-=take;remaining-=take;
      if(!remaining)return [node,offset];
    }else if(offset>0){
      node=node.childNodes[offset-1];
      if(node.nodeName==='BR'||node.nodeName==='INPUT')return null;
      offset=node.nodeType===3?node.length:node.childNodes.length;
      continue;
    }
    if(node===scope)return null;
    const parent=node.parentNode;if(!parent)return null;
    offset=Array.from(parent.childNodes).indexOf(node);node=parent;
  }
  return null;
}

function createEditor(React) {
  const { createElement: h, useState, useRef, useEffect, useLayoutEffect } = React;
  const bodyLimit = 256 * 1024;
  const htmlNS = 'http://www.w3.org/1999/xhtml';
  const tags = new Set('p div br b i u s h1 h2 h3 blockquote ul ol li span'.split(' '));
  const aliases = new Map([['strong', 'b'], ['em', 'i'], ['strike', 's'], ['del', 's'], ['font', 'span']]);
  const discard = new Set('script style template iframe object embed audio video canvas input button select textarea noscript head link meta'.split(' '));

  // Only freshly constructed HTML elements or text nodes cross into the editing surface.
  // A template's content is inert, including its resource URLs and custom elements.
  function cleanChildren(doc, source, target, depth = 0) {
    for (const node of source.childNodes) {
      if (node.nodeType === 3) {
        target.appendChild(doc.createTextNode(node.data));
        continue;
      }
      if (node.nodeType !== 1 || node.namespaceURI !== htmlNS || discard.has(node.localName)) continue;
      const tag = aliases.get(node.localName) || node.localName;
      let parent = target;
      const spanColor = tag === 'span' ? editorCanonicalColor(node.style?.color || node.getAttribute('color') || node.getAttribute('data-color')) : null;
      const spanHighlight = tag === 'span' ? editorCanonicalHighlight(node.style?.backgroundColor || node.getAttribute('data-highlight')) : null;
      const emitTag = tags.has(tag) && tag !== 'span';
      if(tag === 'span') {
        if(spanColor){parent=target.appendChild(doc.createElement('span'));parent.setAttribute('data-color',spanColor);}
        if(spanHighlight){parent=parent.appendChild(doc.createElement('span'));parent.setAttribute('data-highlight',spanHighlight);}
      }
      if (emitTag) {
        parent = doc.createElement(tag);
        if (tag === 'ul') {
          const kind = editorListKind(tag, node.getAttribute('data-checklist'), node.getAttribute('data-list-style'));
          for (const [name, value] of Object.entries(editorListAttributes(kind))) parent.setAttribute(name, value);
        }
        if (tag === 'li' && target.dataset?.checklist === 'true') parent.dataset.checked = String(node.dataset.checked === 'true');
        target.appendChild(parent);
      }
      // Some editing engines and office clipboards represent inline marks using a span.
      if (tag === 'span') {
        const style = node.style;
        const marks = [];
        if (style.fontWeight === 'bold' || Number(style.fontWeight) >= 600) marks.push('b');
        if (style.fontStyle === 'italic') marks.push('i');
        if (style.textDecorationLine.includes('underline')) marks.push('u');
        if (style.textDecorationLine.includes('line-through')) marks.push('s');
        for (const mark of marks) parent = parent.appendChild(doc.createElement(mark));
      }
      if (depth < 96) cleanChildren(doc, node, parent, depth + 1);
      else parent.appendChild(doc.createTextNode(node.textContent || ''));
    }
  }
  function cleanHTML(doc, html) {
    const template = doc.createElement('template');
    template.innerHTML = html;
    const out = doc.createElement('div');
    cleanChildren(doc, template.content, out);
    return out;
  }
  function normalizePaintNodes(root) {
    // Native commands may emit font[color] or span[style]. Convert only our fixed
    // paint values to inert metadata; normal/default paint is theme-relative.
    for(const node of root.querySelectorAll('span,font')) {
      const nativeColor=node.style.color || node.getAttribute('color');
      if(nativeColor){const color=editorCanonicalColor(nativeColor);node.removeAttribute('color');node.style.removeProperty('color');if(color)node.setAttribute('data-color',color);else node.removeAttribute('data-color');}
      const nativeHighlight=node.style.backgroundColor;
      if(nativeHighlight){const value=editorCanonicalHighlight(nativeHighlight);node.style.removeProperty('background-color');if(value)node.setAttribute('data-highlight',value);else node.removeAttribute('data-highlight');}
    }
  }
  function ensureCaretPlaceholders(root){
    for(const node of root.querySelectorAll('p,div,li,h1,h2,h3')){
      if(!node.textContent && !node.querySelector('br,ul,ol,blockquote,p,div,h1,h2,h3'))node.replaceChildren(root.ownerDocument.createElement('br'));
    }
  }
  function bodyValue(root) {
    const out = root.ownerDocument.createElement('div');
    cleanChildren(root.ownerDocument, root, out);
    return out.innerHTML === '<br>' ? '' : out.innerHTML;
  }
  function localRange(root) {
    const selection = root.ownerDocument.getSelection();
    if (!selection?.rangeCount) return null;
    const range = selection.getRangeAt(0);
    return root.contains(range.commonAncestorContainer) ? range : null;
  }
  function placeRange(doc, range) {
    const sel = doc.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
  function nearest(root, node, selector) {
    const element = (node?.nodeType === 1 ? node : node?.parentElement)?.closest(selector);
    return element && root.contains(element) ? element : null;
  }
  function textOffset(root, node, offset) {
    const range = root.ownerDocument.createRange();
    range.selectNodeContents(root);
    range.setEnd(node, offset);
    return range.toString().length;
  }
  function textPoint(root, offset) {
    const walker = root.ownerDocument.createTreeWalker(root, 4 /* SHOW_TEXT */);
    let node;
    while ((node = walker.nextNode())) {
      if (offset <= node.length) return [node, offset];
      offset -= node.length;
    }
    return [root, root.childNodes.length];
  }
  // Checkboxes are native controls for mouse, keyboard and accessibility. They exist
  // only in the view. The persisted data is strictly <ul data-checklist> / <li data-checked>.
  function updateChecks(root, locked, t) {
    const items = root.querySelectorAll('ul[data-checklist="true"] > li');
    for (const input of root.querySelectorAll('input.notefold-check')) {
      const li = input.parentElement;
      if (!li.matches('ul[data-checklist="true"] > li') || li.firstChild !== input) input.remove();
    }
    const caret = localRange(root)?.cloneRange();
    const caretItem = caret?.collapsed ? nearest(root, caret.startContainer, 'li') : null;
    const caretAtStart = caretItem && textOffset(caretItem, caret.startContainer, caret.startOffset) === 0;
    for (const li of items) {
      let input = li.firstChild;
      if (!input?.matches?.('input.notefold-check')) {
        input = root.ownerDocument.createElement('input');
        input.type = 'checkbox';
        input.className = 'notefold-check';
        input.contentEditable = 'false';
        li.prepend(input);
      }
      const checked = li.dataset.checked === 'true';
      input.checked = checked;
      input.disabled = locked;
      input.setAttribute('aria-label', [t(checked ? 'editorUntoggle' : 'editorToggle'), li.firstChild.nextSibling ? li.textContent.trim().slice(0, 80) : ''].filter(Boolean).join(' · '));
      // A newly prepended non-editable checkbox must never sit after the caret.
      // Keep empty items editable using a normal <br>, not persisted sentinel text.
      if (!input.nextSibling) li.appendChild(root.ownerDocument.createElement('br'));
    }
    if (caretAtStart && caretItem.matches('ul[data-checklist="true"] > li')) {
      const next = root.ownerDocument.createRange();
      next.setStartAfter(caretItem.firstChild); next.collapse(true);
      placeRange(root.ownerDocument, next);
    }
  }

  const paths = {
    editorQuote: ['M4 5h6v6H7l-1 6H3l1-6V5Z M14 5h6v6h-3l-1 6h-3l1-6V5Z'],
    editorBullets: ['M9 6h12M9 12h12M9 18h12', 'M3.5 6h.7M3.5 12h.7M3.5 18h.7'],
    editorDash: ['M10 6h11M10 12h11M10 18h11', 'M2 6h4M2 12h4M2 18h4'],
    editorNumbers: ['M10 6h11M10 12h11M10 18h11', 'M3 5l1.5-1v5M3 9h3M3 15c1-2 4-2 3 0-.5 1-2 2.5-3 3.5h3'],
    editorChecklist: ['M10 6h11M10 17h11M2 6l2 2 3-4', 'M7 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z'],
  };
  function glyph(key) {
    if (!paths[key]) return h('span', { 'aria-hidden': true, className: 'notefold-tool-glyph' }, ({ editorBold: 'B', editorItalic: 'I', editorUnderline: 'U', editorStrike:'S', editorHeading: 'Aa' })[key]);
    return h('svg', { width: 19, height: 19, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, paths[key].map((d, i) => h('path', { d, key: i })));
  }
  const css = `
.notefold-editor { --notefold-editor-accent: var(--tint, var(--dsw-alias-brand-primary)); box-sizing: border-box; display: flex; flex-direction: column; flex: 1 1 auto; min-width: 0; min-height: 0; height: 100%; position: relative; container: notefoldeditor / inline-size; background: var(--editor-surface); color: var(--dsw-alias-label-primary); font-family: inherit; }
.notefold-editor > .notefold-toolbar { position:relative;flex:none;display:flex;flex-wrap:nowrap;gap:8px;min-width:0;min-height:52px;height:auto;z-index:2;overflow:visible;align-items:flex-start; }
.notefold-editor > .notefold-toolbar .notefold-quickbar { flex:1 1 auto;min-width:0;overflow:visible; }
.notefold-editor > .notefold-toolbar .notefold-quickbar::-webkit-scrollbar{display:none;}
@container notefoldeditor (max-width:760px){.notefold-editor > .notefold-toolbar{gap:4px;}.notefold-editor .notefold-header-before{flex:0 1 28%;}.notefold-editor .notefold-header-after{flex:0 0 auto;}}
.notefold-editor .notefold-header-before { display: flex; align-items: center; gap: 8px; min-width: 0; width: 20%; max-width: 160px; flex: 0 1 20%; }
.notefold-editor .notefold-header-after { display: flex; align-items: center; gap: 8px; min-width: 0; margin-inline-start: auto; flex: none; }
.notefold-editor .notefold-header-before:empty, .notefold-editor .notefold-header-after:empty { display: none; }
.notefold-editor .notefold-header-before .notefold-crumb { min-width: 0; overflow: hidden; }
.notefold-editor .notefold-header-after .notefold-status { white-space: nowrap; }
@container notefoldeditor (max-width: 440px) {
  .notefold-editor > .notefold-toolbar { padding-inline: 8px; gap: 5px; }
  .notefold-editor .notefold-header-before { width: 44px; min-width: 44px; flex: 0 0 44px; }
  .notefold-editor .notefold-header-before .notefold-crumb { display: none; }
  .notefold-editor .notefold-format-toggle > span { display: none; }
  .notefold-editor .notefold-header-after { gap: 4px; }
  .notefold-editor .notefold-header-after .notefold-status > span { display: none; }
}
@container notefoldeditor (max-width: 260px) { .notefold-editor .notefold-header-after .notefold-status > svg { display: none; } }
.notefold-editor .notefold-format-seat { position: relative; min-width: 0; flex: none; }
.notefold-editor .notefold-format-toggle, .notefold-editor .notefold-tool { display: inline-flex; align-items: center; justify-content: center; width: 36px; min-width: 36px; min-height: 36px; padding: 0; border: 1px solid transparent; border-radius: 5px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; cursor: pointer; flex: none; }
.notefold-editor .notefold-format-toggle { width: auto; gap: 5px; padding-inline: 8px; font-size: 13px; font-weight: 550; }
.notefold-editor .notefold-format-toggle[hidden] { display: none; }
.notefold-editor .notefold-format-toggle[aria-expanded=true], .notefold-editor .notefold-tool[aria-pressed=true] { border-color: var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); }
.notefold-editor .notefold-tool:hover, .notefold-editor .notefold-format-toggle:hover { background: var(--dsw-alias-bg-layer-2); }
.notefold-editor .notefold-format-panel { display:flex;flex-direction:column;align-items:stretch;width:350px;gap:10px; }
.notefold-editor .notefold-format-row { display:flex;align-items:center;flex-wrap:wrap;gap:4px; }
.notefold-editor .notefold-paint-group { padding-top:7px;border-top:1px solid var(--dsw-alias-border-l1); }
.notefold-editor .notefold-paint-label { display:block;margin:0 3px 5px;font-size:12px;color:var(--dsw-alias-label-secondary); }
.notefold-editor .notefold-paint-swatches { display:flex;flex-wrap:wrap;gap:4px; }
.notefold-editor .notefold-format-section { display: inline-flex; align-items: center; gap: 2px; padding-inline: 3px; border-inline-end: 1px solid var(--dsw-alias-border-l1); }
.notefold-editor .notefold-size-selector { display: inline-flex; align-items: center; gap: 4px; padding-inline: 5px; border-inline-end: 1px solid var(--dsw-alias-border-l1); }
.notefold-editor .notefold-size-selector span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.notefold-editor .notefold-size-selector select { min-height: 34px; max-width: 116px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 5px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); padding-inline: 6px; font: inherit; font-size: 12px; }
.notefold-editor .notefold-size-selector select:focus-visible { outline: 2px solid var(--notefold-editor-accent); outline-offset: -2px; }
.notefold-editor .notefold-color-section { border-inline-end: 0; gap: 5px; padding-inline: 6px; }
.notefold-editor .notefold-format-panel[data-collapsed=true] { position: absolute; top: calc(100% + 6px); inset-inline-start: 0; z-index: 10; padding: 6px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: var(--popover-surface,var(--dsw-alias-bg-overlay)); box-shadow: var(--dsw-elevation-panel); max-width: var(--notefold-tools-available, 300px); max-height: var(--notefold-tools-height, 260px); overflow: auto; overscroll-behavior: contain; flex-wrap: wrap; }
.notefold-editor[data-paint-placement=up] .notefold-format-panel[data-collapsed=true] { top:auto; bottom:calc(100% + 6px); }
.notefold-editor .notefold-format-panel[data-collapsed=true][data-open=false] { visibility: hidden; pointer-events: none; }
.notefold-editor :is(button, input[type=checkbox]):focus-visible { outline: 2px solid var(--notefold-editor-accent); outline-offset: 2px; }
/* Text editing is a sheet, not a framed form. Text fields match :focus-visible even after a mouse click. */
.notefold-editor .notefold-sheet :is(.notefold-note-title,.notefold-body):is(:focus,:focus-visible) { outline: none; border: 0; box-shadow: none; caret-color: var(--notefold-editor-accent); }
.notefold-editor .notefold-tool-glyph { font-size: 16px; line-height: 1; }
.notefold-editor .notefold-tool[data-tool=editorHeading] .notefold-tool-glyph { font-weight: 550; letter-spacing: -.05em; }
.notefold-editor .notefold-tool[data-tool=editorBold] .notefold-tool-glyph { font-weight: 750; }
.notefold-editor .notefold-tool[data-tool=editorItalic] .notefold-tool-glyph { font-family: Georgia, serif; font-style: italic; }
.notefold-editor .notefold-tool[data-tool=editorUnderline] .notefold-tool-glyph { text-decoration: underline; text-underline-offset: 2px; }
.notefold-editor .notefold-editor-scroll { container-type: inline-size; flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; }
.notefold-editor .notefold-editor-scroll > .notefold-sheet { --gutter: clamp(16px, 5cqw, 44px); width: 100%; max-width: 900px; min-height: 100%; box-sizing: border-box; display:flex;flex-direction:column;margin: 0 auto; padding: 7px var(--gutter) 56px; font-size: 16px; }
.notefold-editor .notefold-note-time { display: block; min-width: 0; margin: 0 0 8px; color: var(--dsw-alias-label-secondary); text-align: center; font: inherit; font-size: 12px; line-height: 1.5; font-variant-numeric: tabular-nums; }
.notefold-editor .notefold-sheet .notefold-note-title { display: block; width: 100%; min-height: 44px; box-sizing: border-box; padding: 0; margin: 0 0 14px; border: 0; border-radius: 0; box-shadow: none; color: inherit; background: transparent; font-family: inherit; font-size: clamp(24px, 3cqw, 28px); font-weight: 700; line-height: 1.25; letter-spacing: -.025em; }
.notefold-editor .notefold-body { display: block; position: relative; flex:1;min-height: 10em; font-size: 16px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; caret-color: var(--notefold-editor-accent); }
 .notefold-editor .notefold-tag-suggestions { position:absolute; z-index:14; inset-inline-start:var(--gutter); max-height:240px;overflow:auto;overscroll-behavior:contain;min-width:180px; max-width:min(280px,calc(100% - 32px)); padding:5px; border:1px solid var(--dsw-alias-border-l1); border-radius:9px; background:var(--popover-surface,var(--dsw-alias-bg-overlay)); box-shadow:var(--dsw-elevation-panel); }
 .notefold-editor .notefold-tag-suggestions button { display:block; width:100%; min-height:34px; padding:6px 9px; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-primary); text-align:start; }
 .notefold-editor .notefold-tag-suggestions button[aria-selected=true],.notefold-editor .notefold-tag-suggestions button:hover,.notefold-editor .notefold-tag-suggestions button:focus-visible { background:var(--wash); }
 .notefold-editor .notefold-body [data-notefold-tag=active] { color:var(--dsw-alias-label-secondary); }
 .notefold-editor .notefold-body [data-notefold-tag=confirmed] { color:var(--notefold-editor-accent); }
.notefold-editor .notefold-body[data-empty=true]::before { content: none; }
.notefold-editor .notefold-body p, .notefold-editor .notefold-body h1, .notefold-editor .notefold-body h2, .notefold-editor .notefold-body h3 { margin: 0; }
.notefold-editor .notefold-body h1 { font-size: 1.7em; line-height: 1.3; }
.notefold-editor .notefold-body h2 { font-size: 1.35em; line-height: 1.45; }
.notefold-editor .notefold-tool[data-tool=editorStrike] .notefold-tool-glyph { text-decoration:line-through; }
.notefold-editor .notefold-body h3 { font-size:1.15em;line-height:1.5;font-weight:600; }
.notefold-editor .notefold-body :is(span,font)[data-color=default] { color:var(--dsw-alias-label-primary); }
.notefold-editor .notefold-body :is(span,font)[data-color='#000000'] { color: #000000; }
.notefold-editor .notefold-body :is(span,font)[data-color='#6b7280'] { color: #6b7280; }
.notefold-editor .notefold-body :is(span,font)[data-color='#dc2626'] { color: #dc2626; }
.notefold-editor .notefold-body :is(span,font)[data-color='#ea580c'] { color: #ea580c; }
.notefold-editor .notefold-body :is(span,font)[data-color='#16a34a'] { color: #16a34a; }
.notefold-editor .notefold-body :is(span,font)[data-color='#2563eb'] { color: #2563eb; }
.notefold-editor .notefold-body :is(span,font)[data-color='#9333ea'] { color: #7e22ce; }
/* Keep stored semantic colors stable while rendering accessible foregrounds. */
.notefold-editor .notefold-body :is(span,font)[data-color='#ea580c'] { color: #c2410c; }
.notefold-editor .notefold-body :is(span,font)[data-color='#16a34a'] { color: #15803d; }
.notefold-editor .notefold-body :is(span,font)[data-color='#16a34a'] :is(span,font)[data-highlight='#bbf7d0'],.notefold-editor .notefold-body :is(span,font)[data-color='#16a34a'] :is(span,font)[data-highlight='#bfdbfe'] { color: #166534; }
.notefold-editor .notefold-body :is(span,font)[data-highlight=none] { background-color:var(--dsw-alias-bg-base); }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#fed7aa'] { background-color:#fed7aa; color:#402a13; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#fef08a'] { background-color:#fef08a; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#bbf7d0'] { background-color:#bbf7d0; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#bfdbfe'] { background-color:#bfdbfe; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#fecdd3'] { background-color:#fecdd3; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#e9d5ff'] { background-color:#e9d5ff; }
.notefold-editor .notefold-color-dot { display:grid;place-items:center;flex:none;width:34px;height:34px;min-width:34px;min-height:34px;padding:5px;border-radius:5px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer; }
.notefold-editor .notefold-color-letter { display:block;font-weight:750;font-size:18px;line-height:1; }
.notefold-editor .notefold-color-letter[data-paint=default] { color:var(--dsw-alias-label-primary); }
.notefold-editor .notefold-color-chip { display:block;width:20px;height:20px;border-radius:4px;border:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 28%,transparent); }
.notefold-editor .notefold-color-chip[data-paint=none] { background:var(--dsw-alias-bg-base); }
@media(any-pointer:coarse){.notefold-editor .notefold-color-dot,.notefold-editor .notefold-size-selector select { min-width:44px;min-height:44px; }}
.notefold-editor .notefold-color-dot[aria-pressed=true] { outline: 2px solid var(--notefold-editor-accent); outline-offset: 2px; }
.notefold-editor .notefold-body blockquote { margin: .5em 0; padding-inline-start: 12px; border-inline-start: 3px solid var(--notefold-editor-accent); }
.notefold-editor .notefold-body ul, .notefold-editor .notefold-body ol { padding-inline-start: 1.6em; margin: .2em 0; }
.notefold-editor .notefold-body ul { list-style: disc; } .notefold-editor .notefold-body ol { list-style: decimal; }
.notefold-editor .notefold-body ul[data-list-style=dash] { list-style-type: '–  '; }
.notefold-editor .notefold-body ul[data-checklist=true] { list-style: none; padding-inline-start: 0; }
.notefold-editor .notefold-body ul[data-checklist=true] > li { position: relative; min-height: 30px; padding-block: 2px; padding-inline-start: 32px; }
.notefold-editor .notefold-body ul[data-checklist=true] > li[data-checked=true] { color: var(--dsw-alias-label-secondary); text-decoration: line-through; }
.notefold-editor .notefold-check { appearance: none; cursor: pointer; box-sizing: border-box; position: absolute; inset-inline-start: 0; top: 0; width: 30px; height: 30px; margin: 0; padding: 0; border: 0; border-radius: 4px; background: transparent; }
.notefold-editor .notefold-check::before { content: ''; position: absolute; inset: 6px; border: 1.5px solid var(--dsw-alias-label-secondary); border-radius: 50%; }
.notefold-editor .notefold-check:checked::before { background: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-label-primary); }
.notefold-editor .notefold-check:checked::after { content: ''; position: absolute; left: 12px; top: 9px; height: 9px; width: 5px; border: solid var(--dsw-alias-bg-base); border-width: 0 2px 2px 0; transform: rotate(43deg); }
@media (forced-colors: active) { .notefold-editor .notefold-check { appearance: auto; } .notefold-editor .notefold-check::before, .notefold-editor .notefold-check::after { display: none; } }
.notefold-editor .notefold-check:disabled { cursor: default; }
@media (pointer: coarse) { .notefold-editor .notefold-tool, .notefold-editor .notefold-format-toggle { min-width: 44px; min-height: 44px; } }
.notefold-editor .notefold-editor-notice { color: var(--dsw-alias-label-secondary); font-size: 12px; padding: 8px 16px; }
.notefold-editor .notefold-editor-error { color: var(--dsw-alias-state-error-primary); }
.notefold-editor .notefold-edit-menu { position:absolute; z-index:40; min-width:148px; padding:5px; border:1px solid var(--dsw-alias-border-l1); border-radius:9px; background:var(--popover-surface,var(--dsw-alias-bg-overlay)); box-shadow:var(--dsw-elevation-panel); }
.notefold-editor .notefold-edit-menu button { display:block; width:100%; min-height:32px; padding:6px 10px; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-primary); text-align:start; font:inherit; }
.notefold-editor .notefold-edit-menu button:hover,.notefold-editor .notefold-edit-menu button:focus-visible { background:var(--wash); }
`;

  return function Editor({ note, onChange, t, locale, focusTitle, headerBefore = null, headerAfter = null, tags = [] }) {
    const editorRoot = useRef(null), header = useRef(null), before = useRef(null), after = useRef(null);
    const title = useRef(null);
    const body = useRef(null);
    const savedRange = useRef(null);
    const history=useRef(createEditorHistory()), replaying=useRef(false);
    const tagsRef=useRef(tags);tagsRef.current=tags;
    const tagDismissed=useRef(false);
    const [tagIndex,setTagIndex]=useState(0);
    const tagId=React.useId();
    const [tagPosition,setTagPosition]=useState({left:16,top:118});
    const composing = useRef({ title: false, body: false });
    const last = useRef({ title: null, body: null });
    const pending = useRef({ title: false, body: false });
    const handledKey = useRef(null);
    const tailPointer = useRef(null);
    const formatToggle = useRef(null);
    const formatPanel = useRef(null);
    const formatId = React.useId();
    const [formatsOpen, setFormatsOpen] = useState(false);
    const [paintPlacement, setPaintPlacement] = useState('down');
     const formatsCollapsed = true;
    const [active, setActive] = useState('');
    const [activeColor, setActiveColor] = useState('default');
    const [activeHighlight,setActiveHighlight]=useState('none');
    const [activeBlock,setActiveBlock]=useState('p');
    const [tagContext,setTagContext]=useState(null);
     const tagFrame=useRef(0);
     const [editMenu,setEditMenu]=useState(null);
     const [overLimit, setOverLimit] = useState(false);
    const [interactionError,setInteractionError]=useState('');
    const paintSeat=useRef(null);
    const locked = note.deletedAt != null;

    function setBody(clean) {
      const root = body.current;
      const doc = root.ownerDocument;
      const sel = doc.getSelection();
      const bookmark = doc.activeElement === root && localRange(root)
        ? [editorCaretOffset(root, sel.anchorNode, sel.anchorOffset), editorCaretOffset(root, sel.focusNode, sel.focusOffset)] : null;
      const fragment = doc.createDocumentFragment();
      while (clean.firstChild) fragment.appendChild(clean.firstChild);
      root.replaceChildren(fragment);
      ensureCaretPlaceholders(root);
      updateChecks(root, locked, t);
      root.dataset.empty = String(!root.textContent && !root.querySelector('li,h1,h2,h3') && root.childNodes.length <= 1);
      savedRange.current = null;
      if (bookmark) sel.setBaseAndExtent(...editorCaretPoint(root, bookmark[0]), ...editorCaretPoint(root, bookmark[1]));
    }
    // Parent keys by note.id. Track acknowledgments per field, so a server title
    // change still lands during a body edit, and stale echoes never move the caret.
    function tagAtCaret(range){
      if(!range?.collapsed)return null;
      const root=body.current,block=nearest(root,range.startContainer,'p,div,li,h1,h2,h3,blockquote')||root;
      const local=textOffset(block,range.startContainer,range.startOffset);
      const context=editorTagContext(block.textContent,local,tagsRef.current);
      if(context)context.start+=textOffset(root,block,0);
      return context;
    }
    function refreshTagPresentation() {
      const root=body.current;if(!root||locked)return;
      const sel=root.ownerDocument.getSelection(),range=localRange(root);
      const bookmark=range?[editorCaretOffset(root,sel.anchorNode,sel.anchorOffset),editorCaretOffset(root,sel.focusNode,sel.focusOffset)]:null;
      let changed=false;
      const confirmation=(node,end)=>{
        const block=nearest(root,node,'p,div,li,h1,h2,h3,blockquote')||root;
        const tail=root.ownerDocument.createRange();tail.selectNodeContents(block);
        if(node.nodeType===3)tail.setStart(node,end);else tail.setStartAfter(node);
        const fragment=tail.cloneContents();
        const leading=node=>{if(node.nodeType===3)return node.data;if(node.nodeName==='BR'||/^(P|DIV|LI|H[1-6]|BLOCKQUOTE)$/.test(node.nodeName))return '\n';for(const child of node.childNodes){const value=leading(child);if(value)return value;}return '';};
        return tagSpaceConfirmed(leading(fragment))?'confirmed':'active';
      };
      // Existing valid decorations keep their text nodes and native typing state.
      for(const span of Array.from(root.querySelectorAll('[data-notefold-tag]'))){
        const matches=editorTagMatches(span.textContent||'');
        if(matches.length===1&&matches[0].start===0&&matches[0].end===span.textContent.length){span.dataset.notefoldTag=confirmation(span);continue;}
        span.replaceWith(...span.childNodes);changed=true;
      }
      const walker=root.ownerDocument.createTreeWalker(root,4),nodes=[];let node;
      while((node=walker.nextNode()))if(!node.parentElement?.closest('[data-notefold-tag]'))nodes.push(node);
      for(const textNode of nodes){
        const data=textNode.data,matches=editorTagMatches(data);if(!matches.length)continue;
        const fragment=root.ownerDocument.createDocumentFragment();let cursor=0;
        for(const match of matches){
          if(match.start>cursor)fragment.appendChild(root.ownerDocument.createTextNode(data.slice(cursor,match.start)));
          const span=root.ownerDocument.createElement('span');span.dataset.notefoldTag=confirmation(textNode,match.end);span.textContent=match.token;fragment.appendChild(span);cursor=match.end;
        }
        if(cursor<data.length)fragment.appendChild(root.ownerDocument.createTextNode(data.slice(cursor)));
        textNode.replaceWith(fragment);changed=true;
      }
      if(changed&&bookmark)sel.setBaseAndExtent(...editorCaretPoint(root,bookmark[0]),...editorCaretPoint(root,bookmark[1]));
      const current=localRange(root);setTagContext(!tagDismissed.current&&current?.collapsed?tagAtCaret(current):null);
    }
     function scheduleTagPresentation() {
        const root=body.current;if(!root||locked)return;
        const win=root.ownerDocument.defaultView;
        if(tagFrame.current){win?.cancelAnimationFrame?.(tagFrame.current);tagFrame.current=0;}
        const run=()=>{tagFrame.current=0;if(!body.current||locked||composing.current.body)return;refreshTagPresentation();};
        tagFrame.current=win?.requestAnimationFrame?win.requestAnimationFrame(run):setTimeout(run,0);
      }
      function chooseTag(tag) {
        const root=body.current,current=localRange(root);if(locked||!current?.collapsed)return;
        const context=tagAtCaret(current);if(!context||!context.suggestions.includes(tag))return;
        const scope=nearest(root,current.startContainer,'p,div,li,h1,h2,h3,blockquote')||root;
        const start=editorTagStart(scope,current.startContainer,current.startOffset,context.query.length+1);if(!start)return;
        const range=current.cloneRange();range.setStart(...start);
        if(range.toString()!=='#'+context.query)return;
        range.deleteContents();
        const token=root.ownerDocument.createTextNode('#'+tag+' ');range.insertNode(token);
        // Explicitly place the caret after the inserted node, never at the old
        // Range end (which can now refer to a split text or parent boundary).
        range.setStartAfter(token);range.collapse(true);root.focus({preventScroll:true});placeRange(root.ownerDocument,range);
        savedRange.current=range.cloneRange();tagDismissed.current=true;setTagContext(null);commit('body');scheduleTagPresentation();
      }

     function receive(field, value) {
      if (composing.current[field] && !locked) return;
      const root = body.current;
      let clean;
      if (field === 'body' && value !== last.current.body) {
        clean = cleanHTML(root.ownerDocument, value);
        value = clean.innerHTML === '<br>' ? '' : clean.innerHTML;
      }
      if (value === last.current[field]) {
        pending.current[field] = false;
        if (!locked) return;
      }
      if (pending.current[field] && !locked) return;
      pending.current[field] = false;
      last.current[field] = value;
      if (field === 'body') {setBody(clean || cleanHTML(root.ownerDocument, value));history.current.reset({html:value,selection:[0,0]});scheduleTagPresentation();}
      else if (title.current.value !== value) {
        const input = title.current;
        const range = [input.selectionStart, input.selectionEnd, input.selectionDirection];
        input.value = value;
        if (input.ownerDocument.activeElement === input) input.setSelectionRange(...range);
      }
    }
    useLayoutEffect(() => { receive('title', note.title || ''); }, [note.title, locked]);
    useLayoutEffect(() => { receive('body', note.body || ''); }, [note.body, locked]);
    const toggleLabel = t('editorToggle');
    const untoggleLabel = t('editorUntoggle');
    useLayoutEffect(() => { updateChecks(body.current, locked, t); }, [locked, toggleLabel, untoggleLabel]);
    useLayoutEffect(() => { if (focusTitle && !locked) title.current.focus(); }, [focusTitle, locked]);

    function rememberSelection() {
      const root = body.current;
      const range = localRange(root);
      if (!range) return;
      savedRange.current = range.cloneRange();
      const doc = root.ownerDocument;
      const flags = ['bold', 'italic', 'underline'].filter(command => doc.queryCommandState(command));
      if(doc.queryCommandState('strikeThrough'))flags.push('strike');
      setActiveBlock(nearest(root,range.startContainer,'h1,h2,h3,p')?.localName || 'p');
      if(nearest(root,range.startContainer,'blockquote'))flags.push('blockquote');
      const list = nearest(root, range.startContainer, 'ul,ol');
      if (list) flags.push(editorListKind(list.localName, list.dataset.checklist, list.dataset.listStyle));
      setActive(flags.join(' '));
      if(!replaying.current)history.current.bookmark([editorCaretOffset(root,range.startContainer,range.startOffset),editorCaretOffset(root,range.endContainer,range.endOffset)]);
      const paintNodes=[];
      if(range.collapsed){
        let node=range.startContainer;
        if(node.nodeType===1)node=node.childNodes[Math.max(0,range.startOffset-1)]||node;
        while(node?.lastChild)node=node.lastChild;
        paintNodes.push(node);
      }else{
        const walker=root.ownerDocument.createTreeWalker(root,4);let node;
        while((node=walker.nextNode()))if(node.length&&range.intersectsNode(node)){
          const start=range.startContainer===node?range.startOffset:0,end=range.endContainer===node?range.endOffset:node.length;
          if(end>start)paintNodes.push(node);
        }
      }
      const colors=new Set(paintNodes.map(node=>editorCanonicalColor(nearest(root,node,'[data-color]')?.getAttribute('data-color'))||'default'));
      const highlights=new Set(paintNodes.map(node=>editorCanonicalHighlight(nearest(root,node,'[data-highlight]')?.getAttribute('data-highlight'))||'none'));
      setActiveColor(colors.size===1?[...colors][0]:'mixed');setActiveHighlight(highlights.size===1?[...highlights][0]:'mixed');
       setTagContext(!tagDismissed.current && range.collapsed?tagAtCaret(range):null);
    }
    useEffect(() => {
      const doc = body.current.ownerDocument;
      doc.addEventListener('selectionchange', rememberSelection);
      return () => doc.removeEventListener('selectionchange', rememberSelection);
    }, []);
    function ensureRange() {
      const root = body.current;
      const doc = root.ownerDocument;
      let range = localRange(root) || savedRange.current;
      if (!range || !root.contains(range.commonAncestorContainer)) {
        range = doc.createRange();
        range.selectNodeContents(root);
        range.collapse(false);
      }
      root.focus({ preventScroll: true });
      placeRange(doc, range);
      return range;
    }
    // The palette is secondary; measure it against this pane, not the viewport.
    useLayoutEffect(()=>{
      if(locked)return;
      const root=editorRoot.current,bar=header.current;
      const measure=()=>{
        const anchor=paintSeat.current || formatToggle.current;
        if(!anchor)return;
        const box=root.getBoundingClientRect(),button=anchor.getBoundingClientRect();
        const width=Math.min(280,Math.max(44,box.width-16));
        const start=button.left-box.left;
        const left=Math.max(8,Math.min(start,box.width-width-8));
        root.style.setProperty('--notefold-tools-available',width+'px');
        root.style.setProperty('--notefold-paint-offset',(left-start)+'px');
        const viewport=window.visualViewport;
        const bottom=Math.min(box.bottom,viewport?viewport.offsetTop+viewport.height:window.innerHeight);
        const viewportTop=viewport?.offsetTop||0;
         const down=bottom-button.bottom-10,up=button.top-Math.max(box.top,viewportTop)-10;
         const placement=down<180&&up>down?'up':'down';
         root.style.setProperty('--notefold-tools-height',Math.max(44,Math.min(260,placement==='up'?up:down))+'px');
         setPaintPlacement(previous=>previous===placement?previous:placement);
      };
      measure();
      const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(measure);
      for(const node of [root,bar,before.current,after.current,paintSeat.current,formatPanel.current].filter(Boolean))observer?.observe(node);
      window.addEventListener('resize',measure);window.visualViewport?.addEventListener('resize',measure);
      return()=>{observer?.disconnect();window.removeEventListener('resize',measure);window.visualViewport?.removeEventListener('resize',measure);};
    },[locked,formatsOpen]);
    useLayoutEffect(()=>{
      if(formatsOpen)formatPanel.current?.querySelector('button')?.focus({preventScroll:true});
    },[formatsOpen]);
    useEffect(() => {
      if (!formatsCollapsed || !formatsOpen) return;
      const doc = body.current.ownerDocument;
      const outside = e => {
        if (formatPanel.current?.contains(e.target) || formatToggle.current?.contains(e.target)) return;
        setFormatsOpen(false);
      };
      doc.addEventListener('pointerdown', outside, true); doc.addEventListener('focusin', outside);
      return () => { doc.removeEventListener('pointerdown', outside, true); doc.removeEventListener('focusin', outside); };
    }, [formatsCollapsed, formatsOpen]);
    function commit(field, group='') {
      if (locked || composing.current[field]) return;
      const root = body.current;
      let value;
      if (field === 'body') {
        normalizePaintNodes(root);
        ensureCaretPlaceholders(root);
        value = bodyValue(root);
        if (new TextEncoder().encode(value).length > bodyLimit) {
          setBody(cleanHTML(root.ownerDocument, last.current.body || ''));
          setOverLimit(true);
          return;
        }
        setOverLimit(false);
        updateChecks(root, false, t);
        root.dataset.empty = String(!root.textContent && !root.querySelector('li,h1,h2,h3') && root.childNodes.length <= 1);
      } else value = title.current.value;
      if (value === last.current[field]) return;
      if(field==='body'&&!replaying.current){const r=localRange(root);history.current.push({html:value,selection:r?[editorCaretOffset(root,r.startContainer,r.startOffset),editorCaretOffset(root,r.endContainer,r.endOffset)]:[0,0]},group);}
      last.current[field] = value;
      pending.current[field] = true;
      onChange({ [field]: value });
    }
    function travelHistory(delta){
      if(locked||composing.current.body)return;
      const value=history.current.move(delta);if(!value)return;
      replaying.current=true;
      try{
        const root=body.current;setBody(cleanHTML(root.ownerDocument,value.html));
        root.focus({preventScroll:true});const range=root.ownerDocument.createRange();
        range.setStart(...editorCaretPoint(root,value.selection[0]));range.setEnd(...editorCaretPoint(root,value.selection[1]));placeRange(root.ownerDocument,range);
        commit('body');scheduleTagPresentation();rememberSelection();
      }finally{replaying.current=false;}
    }
    useEffect(()=>()=>{if(tagFrame.current)cancelAnimationFrame(tagFrame.current);},[]);
    useLayoutEffect(()=>{
      if(!tagContext)return;
      const root=editorRoot.current,r=localRange(body.current);if(!r)return;
      const rect=r.getBoundingClientRect(),box=root.getBoundingClientRect();
      const height=Math.min(240,tagContext.suggestions.length*34+12);
      setTagPosition({left:Math.max(8,Math.min(rect.left-box.left,box.width-248)),top:Math.max(8,rect.bottom-box.top+height>box.height?rect.top-box.top-height:rect.bottom-box.top+6)});
      setTagIndex(0);
    },[tagContext?.query,tagContext?.start,tagContext?.suggestions.join('|')]);
    useEffect(()=>{
      const root=editorRoot.current,doc=root.ownerDocument;
      const dismiss=e=>{if(!e.target.closest?.('.notefold-tag-suggestions')){tagDismissed.current=true;setTagContext(null);}if(!e.target.closest?.('.notefold-edit-menu'))setEditMenu(null);};
      const escape=e=>{if(e.key==='Escape'&&!e.isComposing){if(e.target.closest?.('.notefold-edit-menu')){body.current.focus({preventScroll:true});if(savedRange.current)placeRange(doc,savedRange.current);}tagDismissed.current=true;setTagContext(null);setEditMenu(null);setFormatsOpen(false);}};
      const scroll=()=>{tagDismissed.current=true;setTagContext(null);setEditMenu(null);};
      doc.addEventListener('pointerdown',dismiss,true);doc.addEventListener('keydown',escape,true);root.querySelector('.notefold-editor-scroll').addEventListener('scroll',scroll);
      return()=>{doc.removeEventListener('pointerdown',dismiss,true);doc.removeEventListener('keydown',escape,true);root.querySelector('.notefold-editor-scroll')?.removeEventListener('scroll',scroll);};
    },[]);
    function endComposition(field) {
      composing.current[field] = false;
      if(field==='body') scheduleTagPresentation();
      commit(field);
      if (!pending.current[field] || locked) receive(field, note[field] || '');
    }
    function caretInItem(item, atEnd = false) {
      const doc = item.ownerDocument, range = doc.createRange();
      range.selectNodeContents(item);
      if (!atEnd && item.firstChild?.matches?.('input.notefold-check')) range.setStartAfter(item.firstChild);
      range.collapse(!atEnd); body.current.focus({ preventScroll: true }); placeRange(doc, range);
    }
    // Replace only the affected list with already allowlisted DOM. Native
    // insertHTML/list continuation can normalize the surrounding list and change
    // an <ol> into <ul> on repeated Enter. Exact DOM insertion preserves its tag
    // and siblings instead. These structural edits are not promised native undo.
    function replaceList(list, output, target) {
      const root = body.current, doc = root.ownerDocument;
      const fragment = doc.createDocumentFragment();
      fragment.append(...Array.from(output.childNodes));
      list.replaceWith(fragment);
      updateChecks(root, locked, t);
      if (root.contains(target)) caretInItem(target);
      commit('body'); rememberSelection();
    }
    function changeListItem(item, action) {
      const root = body.current, doc = root.ownerDocument, list = item.parentElement;
      if (!list.matches('ul,ol')) return false;
      const index = Array.from(list.children).indexOf(item);
      const clean = cleanHTML(doc, list.outerHTML).firstElementChild;
      const cleanItem = clean?.children[index];
      if (!cleanItem || cleanItem.localName !== 'li') return false;
      const out = doc.createElement('div');
      if (action === 'exit-list') {
        const beforeList = clean.cloneNode(false), afterList = clean.cloneNode(false), paragraph = doc.createElement('p');
        const parts = editorListPartitions(Array.from(clean.children), index);
        beforeList.append(...parts.before); afterList.append(...parts.after);
        paragraph.append(...Array.from(parts.current.childNodes));
        if (!paragraph.textContent && !paragraph.querySelector('br,ul,ol,blockquote')) paragraph.replaceChildren(doc.createElement('br'));
        if (beforeList.hasChildNodes()) out.appendChild(beforeList);
        out.appendChild(paragraph);
        if (afterList.hasChildNodes()) out.appendChild(afterList);
        replaceList(list, out, paragraph); return true;
      }
      const range = localRange(root);
      if (!range || !item.contains(range.startContainer) || !item.contains(range.endContainer)) return false;
      const left = doc.createRange(), right = doc.createRange();
      left.selectNodeContents(item); left.setEnd(range.startContainer, range.startOffset);
      right.selectNodeContents(item); right.setStart(range.endContainer, range.endOffset);
      cleanItem.replaceChildren(); cleanChildren(doc, left.cloneContents(), cleanItem);
      const next = doc.createElement('li');
      if (clean.localName === 'ul' && clean.dataset.checklist === 'true') next.dataset.checked = 'false';
      cleanChildren(doc, right.cloneContents(), next);
      if (!cleanItem.textContent && !cleanItem.querySelector('br,ul,ol,blockquote')) cleanItem.replaceChildren(doc.createElement('br'));
      if (!next.textContent && !next.querySelector('br,ul,ol,blockquote')) next.replaceChildren(doc.createElement('br'));
      cleanItem.after(next); out.appendChild(clean); replaceList(list, out, next); return true;
    }
    function changeQuote(operation,range) {
      const root=body.current,doc=root.ownerDocument,snapshot=bodyValue(root);
      try {
        const result=operation(root,range);
        if(!result?.handled){if(bodyValue(root)!==snapshot)setBody(cleanHTML(doc,snapshot));setInteractionError(t('editorQuoteError'));return false;}
        if(result.range){root.focus({preventScroll:true});placeRange(doc,result.range);savedRange.current=result.range.cloneRange();}
        commit('body');rememberSelection();setInteractionError('');return true;
      }catch{
        setBody(cleanHTML(doc,snapshot));setInteractionError(t('editorQuoteError'));return false;
      }
    }
    function applyPaint(kind,value) {
      if(locked || composing.current.body || composing.current.title)return;
      const color=kind==='color'?editorCanonicalColor(value):editorCanonicalHighlight(value);
      if(!color)return;
      ensureRange();
      const nativeValue=color==='default'?'#010203':color==='none'?'#010204':color;
      body.current.ownerDocument.execCommand(kind==='color'?'foreColor':'hiliteColor',false,nativeValue);
      normalizePaintNodes(body.current);commit('body');rememberSelection();
      if(kind==='color')setActiveColor(color);else setActiveHighlight(color);
    }
    function format(command) {
      if (locked || composing.current.body || composing.current.title) return;
      const root = body.current;
      const doc = root.ownerDocument;
      let range = ensureRange();
      if(['h1','h2','h3','p','ul','dash','ol'].includes(command) && quoteContainer(root,range.startContainer)) {
        const converted=quoteRemove(root,range);if(converted.handled && converted.range){range=converted.range;root.focus({preventScroll:true});placeRange(doc,range);}
      }
      let list = nearest(root, range.startContainer, 'ul,ol');
      if(command==='blockquote'){changeQuote(quoteContainer(root,range.startContainer)?quoteRemove:quoteApply,range);return;}
      if (['h1','h2','h3','p'].includes(command)) {
        if(list){doc.execCommand(list.localName==='ol'?'insertOrderedList':'insertUnorderedList',false);updateChecks(root,false,t);}
        doc.execCommand('formatBlock',false,command);
      }
      else if (command === 'bold' || command === 'italic' || command === 'underline' || command === 'strike') doc.execCommand(command === 'strike' ? 'strikeThrough' : command, false);
      else if (['checklist', 'dash', 'ul', 'ol'].includes(command)) {
        const currentKind = list && editorListKind(list.localName, list.dataset.checklist, list.dataset.listStyle);
        if (list?.localName === 'ul' && command !== 'ol' && command !== currentKind) {
          // Switch markers without toggling/removing the existing list.
          delete list.dataset.checklist; delete list.dataset.listStyle;
          for (const [name, value] of Object.entries(editorListAttributes(command))) list.setAttribute(name, value);
        } else {
          if (list && command === 'ol') { delete list.dataset.checklist; delete list.dataset.listStyle; }
          doc.execCommand(command === 'ol' ? 'insertOrderedList' : 'insertUnorderedList', false);
          list = nearest(root, localRange(root)?.startContainer, 'ul,ol');
          // Reapplying an active style toggles it off; a different/new style is
          // normalized to one safe attribute, never dash+checklist together.
          if (list?.localName === 'ul' && command !== currentKind) {
            delete list.dataset.checklist; delete list.dataset.listStyle;
            for (const [name, value] of Object.entries(editorListAttributes(command))) list.setAttribute(name, value);
          }
        }
      } else doc.execCommand(command, false);
      commit('body');
      const current = localRange(root);
      if (command === 'checklist' && current?.collapsed) {
        const item = nearest(root, current.startContainer, 'li');
        const checklist = nearest(root, current.startContainer, 'ul[data-checklist="true"]');
        if (item && checklist && (current.startContainer === item && current.startOffset <= 1 || current.startContainer.nodeType === 1 && current.startContainer.matches?.('input.notefold-check'))) caretInItem(item);
        else if (!item && list?.dataset.checklist === 'true' && list.firstElementChild) caretInItem(list.firstElementChild);
      }
      rememberSelection();
    }
    function paste(event) {
      event.preventDefault();
      if (locked || composing.current.body) return;
      const data = event.clipboardData;
      if (!data) return;
      const root = body.current;
      const doc = root.ownerDocument;
      const html = data.getData('text/html');
      const text = data.getData('text/plain');
      let source;
      if (html && html.length <= bodyLimit * 4) source = cleanHTML(doc, html);
      if (!source?.hasChildNodes()) {
        if (text.length > bodyLimit) { setOverLimit(true); return; }
        source = doc.createElement('div');
        text.replace(/\r\n?/g, '\n').split('\n').forEach((line, index) => {
          if (index) source.appendChild(doc.createElement('br'));
          source.appendChild(doc.createTextNode(line));
        });
      }
      if (!source.innerHTML) return;
      if (new TextEncoder().encode(source.innerHTML).length > bodyLimit) { setOverLimit(true); return; }
      const range = ensureRange();
      // insertHTML retains native undo. Its input is always newly serialized allowlisted DOM.
      if (!doc.execCommand('insertHTML', false, source.innerHTML)) {
        const fragment = doc.createDocumentFragment();
        fragment.append(...Array.from(source.childNodes));
        const end = fragment.lastChild;
        range.deleteContents();
        range.insertNode(fragment);
        range.setStartAfter(end);
        range.collapse(true);
        placeRange(doc, range);
      }
      commit('body');
    }
    function applyInput(inputType, data, event) {
      if (locked || composing.current.body || composing.current.title || event.nativeEvent?.isComposing || event.isComposing || event.keyCode === 229) return false;
      const root = body.current, range = localRange(root), checkbox = event.target.matches?.('input.notefold-check');
      const item = checkbox ? event.target.parentElement : nearest(root, range?.startContainer, 'li');
      const list = item?.parentElement?.matches('ul,ol') ? item.parentElement : null;
      const type = list ? editorListKind(list.localName, list.dataset.checklist, list.dataset.listStyle) : '';
      if(inputType==='insertParagraph' && !type && range && quoteContainer(root,range.startContainer) && quoteContainer(root,range.startContainer)===quoteContainer(root,range.endContainer) && !(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)) {
        event.preventDefault();changeQuote(quoteEnter,range);return true;
      }
      const block = range && (nearest(root, range.startContainer, 'p,div,h1,h2,h3,blockquote') || root);
      let prefix = '', marker = null, afterBreak = false;
      if (range?.collapsed && block) {
        marker = range.cloneRange(); marker.selectNodeContents(block); marker.setEnd(range.startContainer, range.startOffset);
        // Shift+Enter/paste can leave <br> inside one paragraph. Limit matching
        // and deletion to that actual line, never the preceding paragraph text.
        for (const br of block.querySelectorAll('br')) if (marker.comparePoint(br, 0) === 0) { marker.setStartAfter(br); afterBreak = true; }
        prefix = marker.toString();
      }
      const action = editorInputRule({ inputType, data, prefix, list: type,
        empty: !!item && !item.textContent.replace(/\u200b/g, '').length && !item.querySelector('ul,ol'),
        atStart: !!item && !!range?.collapsed && item.contains(range.startContainer) && textOffset(item, range.startContainer, range.startOffset) === 0,
        beforeCheckbox: !!item && !!range?.collapsed && range.startContainer === item && range.startOffset === 0 && item.firstChild?.matches?.('input.notefold-check'),
        checkbox, collapsed: checkbox || !!range?.collapsed,
        modified: !!(event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) });
      if (!action) return false;
      event.preventDefault();
      if (action === 'exit-list' || action === 'split-list') return changeListItem(item, action);
      // Delete only the recognized line prefix, never #tags or a later marker.
      placeRange(root.ownerDocument, marker);
      if (!root.ownerDocument.execCommand('delete', false)) { marker.deleteContents(); marker.collapse(true); placeRange(root.ownerDocument, marker); }
      // Isolate a soft-broken line before converting; do not turn the preceding
      // pasted/Shift+Enter text into a list or delete it along with the marker.
      if (afterBreak) root.ownerDocument.execCommand('insertParagraph', false);
      format(action === 'ordered' ? 'ol' : 'dash');
      return true;
    }
    function keyDown(event) {
      if(!event.isComposing&&!event.nativeEvent?.isComposing&&(event.metaKey||event.ctrlKey)&&!event.altKey&&['z','y'].includes(event.key.toLowerCase())){event.preventDefault();travelHistory(event.key.toLowerCase()==='y'||event.shiftKey?1:-1);return;}
      if(!tagDismissed.current&&tagContext?.suggestions.length&&!event.nativeEvent?.isComposing){
        if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();setTagIndex(i=>{const next=(i+(event.key==='ArrowDown'?1:-1)+tagContext.suggestions.length)%tagContext.suggestions.length;requestAnimationFrame(()=>document.getElementById(tagId+'-'+next)?.scrollIntoView({block:'nearest'}));return next;});return;}
        if(event.key==='Enter'){event.preventDefault();chooseTag(tagContext.suggestions[tagIndex]||tagContext.suggestions[0]);tagDismissed.current=true;setTagContext(null);return;}
      }

      // Held Enter follows the same policy; never fall back to native list edits.
      const inputType = event.key === 'Enter' && !event.shiftKey ? 'insertParagraph' : event.key === 'Backspace' ? 'deleteContentBackward' : event.key === 'Delete' ? 'deleteContentForward' : event.key === ' ' ? 'insertText' : '';
      if (inputType && applyInput(inputType, event.key === ' ' ? ' ' : '', event)) {
        // A prevented keydown normally suppresses beforeinput. Some mobile/hybrid
        // engines still deliver it, so consume only that matching same-key event.
        handledKey.current = { inputType, time: event.timeStamp };
      }
    }
    function beforeInput(event) {
      const native = event.nativeEvent || event, inputType = native.inputType || '', data = native.data || '';
      if (composing.current.body || native.isComposing) return;
      if(inputType==='historyUndo'||inputType==='historyRedo'){event.preventDefault();travelHistory(inputType==='historyUndo'?-1:1);return;}
      const key = handledKey.current;
      if (key && key.inputType === inputType && Math.abs(event.timeStamp - key.time) < 250) { handledKey.current = null; event.preventDefault(); return; }
      handledKey.current = null;
      if (locked || /^(?:insertFromDrop|insertFromPaste|insertReplacementText)/.test(inputType) && native.dataTransfer) { event.preventDefault(); return; }
      // Do not prevent a noncancelable IME/mobile edit after it has committed.
      if (native.cancelable !== false) applyInput(inputType, data, event);
    }
    useEffect(() => {
      const root = body.current;
      // Native beforeinput carries inputType on mobile; React's compatibility
      // beforeinput abstraction may instead originate from a textInput event.
      root.addEventListener('beforeinput', beforeInput);
      return () => root.removeEventListener('beforeinput', beforeInput);
    }, [locked]);
    function clickBelowContent(event) {
      const root=body.current,scroll=event.currentTarget,start=tailPointer.current;
      tailPointer.current=null;
      const lastNode=root.lastChild,box=root.getBoundingClientRect(),scrollBox=scroll.getBoundingClientRect();
      const target=event.target.nodeType===1?event.target:event.target.parentElement;
      const excluded=!!target?.closest('input,button,select,a,[contenteditable="false"]') || event.clientX>=scrollBox.right-12 || event.detail>1;
      let bottom=box.top;
      try {
        if(lastNode){const range=root.ownerDocument.createRange();range.selectNode(lastNode);const rects=Array.from(range.getClientRects());if(rects.length)bottom=Math.max(...rects.map(rect=>rect.bottom));}
      }catch{return;}
      const dragged=!!start && Math.hypot(event.clientX-start.x,event.clientY-start.y)>5;
      if(!editorTailClickPolicy({button:event.button,modified:event.shiftKey||event.metaKey||event.ctrlKey||event.altKey,composing:composing.current.body||composing.current.title,locked,excluded,dragged,y:event.clientY,bodyTop:box.top,contentBottom:bottom}))return;
      event.preventDefault();
      let paragraph=root.lastChild;
      const reuse=paragraph?.nodeType===1 && paragraph.localName==='p' && !paragraph.textContent.trim() && !paragraph.querySelector('ul,ol,blockquote,input');
      if(!reuse){
        paragraph=root.ownerDocument.createElement('p');paragraph.appendChild(root.ownerDocument.createElement('br'));
        if(!root.textContent && Array.from(root.childNodes).every(n=>n.nodeType===3 || n.nodeName==='BR'))root.replaceChildren(paragraph);
        else root.appendChild(paragraph);
      }
      const caret=root.ownerDocument.createRange();caret.selectNodeContents(paragraph);caret.collapse(true);
      root.focus({preventScroll:true});placeRange(root.ownerDocument,caret);savedRange.current=caret.cloneRange();
      commit('body');rememberSelection();paragraph.scrollIntoView({block:'nearest'});
    }
    useLayoutEffect(()=>{if(editMenu)editorRoot.current.querySelector('.notefold-edit-menu button')?.focus({preventScroll:true});},[editMenu]);
    function openEditMenu(event) {
      if (locked) return;
      event.preventDefault();
      event.stopPropagation();
      rememberSelection();setFormatsOpen(false);tagDismissed.current=true;setTagContext(null);
      const box=editorRoot.current.getBoundingClientRect();setEditMenu({x:Math.max(8,Math.min(event.clientX-box.left,box.width-168)),y:Math.max(8,Math.min(event.clientY-box.top,box.height-224))});
    }
    async function runEditMenu(command) {
      setEditMenu(null);
      const root=body.current, doc=root?.ownerDocument;
      if (!root || !doc) return;
      root.focus({preventScroll:true});
      if (savedRange.current) placeRange(doc,savedRange.current);
      if(command==='undo'||command==='redo'){travelHistory(command==='undo'?-1:1);return;}
      if (command==='paste') {
        try {
          const data=new DataTransfer();
          if(navigator.clipboard?.read){for(const item of await navigator.clipboard.read())for(const type of ['text/html','text/plain'])if(item.types.includes(type))data.setData(type,await (await item.getType(type)).text());}
          else {const text=await navigator.clipboard.readText();data.setData('text/plain',text);}
          paste({preventDefault(){},clipboardData:data});
        } catch {setInteractionError(t('editorClipboardError'));}
      } else if (command==='selectAll') {const r=doc.createRange();r.selectNodeContents(root);placeRange(doc,r);}
      else doc.execCommand(command,false);
      commit('body');
    }
    function inputEvents(field) {
      return {
        onInput: event => { tagDismissed.current=false;handledKey.current = null;setInteractionError('');if(field==='body'){const root=body.current,range=localRange(root);setTagContext(range?.collapsed?tagAtCaret(range):null);if(editorTagMatches(root.textContent).length)scheduleTagPresentation();}const type=event.nativeEvent?.inputType||event.inputType;commit(field,['insertText','deleteContentBackward','deleteContentForward'].includes(type)?type:''); },
        onCompositionStart: () => { handledKey.current = null; composing.current[field] = true; },
        onCompositionEnd: () => endComposition(field),
        onBlur: event => {
          if (event.target !== event.currentTarget) return;
          if (composing.current[field]) endComposition(field);
          if (field === 'body') rememberSelection();
        },
      };
    }
    const stamp = Number.isFinite(note.updatedAt) || typeof note.updatedAt === 'string' ? new Date(note.updatedAt) : null;
    let when = '';
    if (stamp && Number.isFinite(stamp.getTime())) {
      const options = { dateStyle: 'long', timeStyle: 'short' };
      try { when = stamp.toLocaleString(locale, options); } catch { when = stamp.toLocaleString(undefined, options); }
    }
    // Capture before a pointer activation can blur the editor. Keyboard activation
    // uses the bookmark captured on body blur; both paths use the same native command.
    const keepSelection = { onPointerDown: rememberSelection, onMouseDown: e => e.preventDefault() };
    // Native selects need their mousedown to open; bookmark the range without cancelling it.
    const keepSelectionControl = { onPointerDown: rememberSelection };
    const colorLabel=key=>t('color'+key[0].toUpperCase()+key.slice(1));
    const colorButton = (kind,[key,value]) => h('button', {
      key, type:'button', className:'notefold-color-dot', 'data-notefold-tip':t(kind==='color'?'editorColors':'editorHighlight')+' · '+colorLabel(key),
      'aria-label':t(kind==='color'?'editorColors':'editorHighlight')+' · '+colorLabel(key),
      'aria-pressed':(kind==='color'?activeColor:activeHighlight)===value,
      tabIndex:formatsCollapsed && !formatsOpen ? -1 : 0,
      ...keepSelection, onClick:()=>applyPaint(kind,value),
    },kind==='color' ? h('span',{'aria-hidden':true,className:'notefold-color-letter','data-paint':key,style:value[0]==='#'?{color:value}:undefined},'A') : h('span',{'aria-hidden':true,className:'notefold-color-chip','data-paint':key,style:value[0]==='#'?{backgroundColor:value}:undefined},key==='none'?'╱':''));
    const paintGroup=(kind,palette)=>h('div',{className:'notefold-paint-group',role:'group','aria-label':t(kind==='color'?'editorColors':'editorHighlight')},
      h('span',{className:'notefold-paint-label','aria-hidden':true},t(kind==='color'?'editorColors':'editorHighlight')),
      h('div',{className:'notefold-paint-swatches'},palette.map(entry=>colorButton(kind,entry))));
    function closeOnEscape(e) {
      if (!formatsCollapsed || !formatsOpen || e.key !== 'Escape' || e.nativeEvent?.isComposing || e.keyCode === 229 || composing.current.body || composing.current.title) return;
      e.preventDefault(); e.stopPropagation();
      if (formatPanel.current?.contains(e.target)) formatToggle.current?.focus();
      setFormatsOpen(false);
    }
    return h('section', { ref: editorRoot, className: 'notefold-editor', 'data-paint-placement': paintPlacement, 'aria-label': t('editorBody'), onKeyDown: closeOnEscape },
      h('style', null, css),
      editMenu && h('div',{className:'notefold-edit-menu',role:'menu',style:{left:editMenu.x+'px',top:editMenu.y+'px'},onMouseDown:e=>e.preventDefault(),onKeyDown:e=>{if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();const items=[...e.currentTarget.querySelectorAll('button')],i=items.indexOf(document.activeElement);items[e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus();}if(e.key==='Escape'){e.preventDefault();setEditMenu(null);}}},[
        ['undo','editorUndo'],['redo','editorRedo'],['cut','editorCut'],['copy','editorCopy'],['paste','editorPaste'],['selectAll','editorSelectAll']
      ].map(([command,label])=>h('button',{key:command,type:'button',role:'menuitem',onClick:()=>runEditMenu(command)},h(Glyph,{name:command,size:16}),h('span',null,t(label))))), 
      h('header', { ref: header, className: 'notefold-toolbar', 'data-window-drag': true },
        h('div', { ref: before, className: 'notefold-header-before' }, headerBefore),
        locked ? h('span', { className: 'notefold-editor-notice' }, t('editorTrash')) : h(EditorQuickControls,{
          t,blockType:active.split(' ').find(key=>['ul','dash','ol'].includes(key)) || (active.split(' ').includes('blockquote')?'blockquote':activeBlock),active,
          composing:composing.current.body||composing.current.title,onCommand:format,onRememberSelection:rememberSelection,
          paintOpen:formatsOpen,onTogglePaint:()=>{setEditMenu(null);tagDismissed.current=true;setTagContext(null);if(!composing.current.body&&!composing.current.title)setFormatsOpen(open=>!open);},
          paintContent:h(React.Fragment,null,paintGroup('color',editorColorPalette),paintGroup('highlight',editorHighlightPalette)),
          paintRef:paintSeat,paintButtonRef:formatToggle,paintPanelRef:formatPanel,paintId:formatId,
        }),
        h('div', { ref: after, className: 'notefold-header-after' }, headerAfter)),
      h('div', { className: 'notefold-editor-scroll', onMouseDown:e=>{tailPointer.current={x:e.clientX,y:e.clientY};}, onClick:clickBelowContent }, h('div', { className: 'notefold-sheet' },
        when && h('time', { className: 'notefold-note-time', dateTime: stamp.toISOString() }, when),
        overLimit && !locked && h('div', { className: 'notefold-editor-notice notefold-editor-error', role: 'status' }, t('editorLimit')),
         interactionError && h('div',{className:'notefold-editor-notice notefold-editor-error',role:'alert'},interactionError),
        h('input', {
          ref: title, type: 'text', className: 'notefold-note-title', placeholder: '', 'aria-label': t('editorTitle'),
          maxLength: 256, readOnly: locked, ...inputEvents('title'), onKeyDown: e => {
            if (!locked && e.key === 'Enter' && !composing.current.title && !e.nativeEvent.isComposing && e.keyCode !== 229) { e.preventDefault(); ensureRange(); }
          },
        }),
        tagContext && tagContext.suggestions.length > 0 && h('div',{id:tagId,className:'notefold-tag-suggestions',style:tagPosition,role:'listbox','aria-label':t('editorTagSuggestions')},tagContext.suggestions.map((tag,index)=>h('button',{id:tagId+'-'+index,key:tag,type:'button',role:'option','aria-selected':tagIndex===index,onMouseDown:e=>e.preventDefault(),onClick:()=>chooseTag(tag)},'#'+tag))),
         h('div', {
          ref: body, className: 'notefold-body',
         role: 'textbox', 'aria-autocomplete':'list','aria-controls':tagContext?tagId:undefined,'aria-activedescendant':tagContext?tagId+'-'+tagIndex:undefined, 'aria-multiline': true, 'aria-readonly': locked,
          'aria-label': t('editorBody'), 'data-placeholder': '', spellCheck: true,
          contentEditable: !locked, suppressContentEditableWarning: true, tabIndex: 0,
          ...inputEvents('body'), onKeyDown: keyDown, onKeyUp: () => { handledKey.current = null; }, onPaste: paste, onDrop: e => e.preventDefault(), onContextMenu: openEditMenu,
          onClick: e => {
            if (locked || !e.target.matches('input.notefold-check')) return;
            const li = e.target.parentElement;
            li.dataset.checked = String(e.target.checked);
            commit('body');
          },
        }))));
  };
}
