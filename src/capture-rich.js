const RICH_TAGS = new Set(['p','div','br','b','i','u','s','h1','h2','h3','blockquote','ul','ol','li']);
const BLOCK_TAGS = new Set(['p','div','h1','h2','h3','blockquote','ul','ol','li']);
const UNKNOWN_BLOCK_TAGS = new Set(['address','article','aside','dd','dl','dt','figcaption','figure','footer','header','main','nav','section']);
const HARD_UNSUPPORTED = new Set(['script','style','template','iframe','object','embed','img','svg','audio','video','canvas','input','button','select','textarea','table','thead','tbody','tfoot','tr','td','th','math','pre','code']);
const MAX_NODES = 10000;
const MAX_DEPTH = 24;
const MAX_BODY_BYTES = 256 * 1024;

function escapeText(value) {
  return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function fallbackBody(text) {
  return `<p>${escapeText(text).replace(/\r\n?|\n/g,'<br>')}</p>`;
}
function normalizeText(value) {
  return String(value ?? '').replace(/\s+/gu,' ').trim();
}
function elementOf(node) {
  return node?.nodeType === 1 ? node : node?.parentElement ?? null;
}
function excluded(element) {
  if (!element) return true;
  if (element.matches('[hidden],[inert],[data-text-interaction-exclude],.katex-mathml,.sr-only')) return true;
  if (element.matches('[aria-hidden="true"]') && !element.matches('.katex-html')) return true;
  if (element.tagName === 'BUTTON' && element.parentElement?.tagName !== 'CODE') return true;
  const view = element.ownerDocument?.defaultView;
  if (view) {
    const style = view.getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden') return true;
  }
  return false;
}
function sourceOf(node) {
  return elementOf(node)?.closest?.('[data-text-interaction-source]') ?? null;
}
function eligibleSource(source) {
  if (!source?.isConnected) return false;
  let depth=0;
  for (let node = source; node; node = node.parentElement) if (++depth>128 || excluded(node)) return false;
  return true;
}
function listKind(element) {
  if (!element || element.localName !== 'ul') return element?.localName === 'ol' ? 'ol' : '';
  if (element.getAttribute('data-checklist') === 'true') return 'checklist';
  if (element.getAttribute('data-list-style') === 'dash') return 'dash';
  const view = element.ownerDocument?.defaultView;
  if (view) {
    const marker = (view.getComputedStyle(element).listStyleType || '').trim();
    // Only an explicit dash keyword or a quoted marker made of one dash glyph
    // plus whitespace identifies dash; lower-roman/lower-alpha stay ordinary ul.
    const markerText = marker.replace(/^["']|["']$/gu,'').trim();
    if (marker === 'dash' || /^[–—-]\s*$/u.test(markerText)) return 'dash';
  }
  return 'ul';
}
function captureListKind(tag, checklist, style) {
  return tag === 'ol' ? 'ol' : tag === 'ul' ? checklist === 'true' ? 'checklist' : style === 'dash' ? 'dash' : 'ul' : '';
}
function captureListAttrs(kind) {
  return kind === 'checklist' ? {'data-checklist':'true'} : kind === 'dash' ? {'data-list-style':'dash'} : {};
}
function captureRichTag(raw) {
  return raw === 'strong' ? 'b' : raw === 'em' ? 'i' : raw === 'del' || raw === 'strike' ? 's' : raw;
}
function textTree(value) { return {tag:null,text:String(value)}; }
function fragmentTree(children=[]) { return {tag:null,children}; }

// Browser adapter: turns only cloneContents() and required semantic ancestors into
// a small safe IR. It never reads text or DOM outside the admitted selection.
function captureDomTree(node, state, parentKind='', depth=0) {
  if (++state.nodes > MAX_NODES || depth > MAX_DEPTH) throw new Error('rich selection too large');
  if (node.nodeType === 3) return textTree(node.data);
  if (node.nodeType === 11) {
    const children=[];for(const child of node.childNodes){const value=captureDomTree(child,state,parentKind,depth+1);if(value)children.push(value)}
    return fragmentTree(children);
  }
  if (node.nodeType !== 1) return null;
  if (excluded(node)) return null;
  const raw=node.localName;
  if (HARD_UNSUPPORTED.has(raw)) throw new Error('unsupported rich node');
  const tag=captureRichTag(raw);
  const kind=tag==='ul'?listKind(node):tag==='ol'?'ol':parentKind;
  const children=[];for(const child of node.childNodes){const value=captureDomTree(child,state,kind,depth+1);if(value)children.push(value)}
  if (!RICH_TAGS.has(tag)) return UNKNOWN_BLOCK_TAGS.has(raw)?{tag:'div',children}:fragmentTree(children);
  const result={tag,children};
  if (tag==='ul') result.listKind=kind;
  if (tag==='li' && parentKind==='checklist') {
    const checked=node.getAttribute('data-checked');
    if (checked==='true'||checked==='false') result.checked=checked==='true';
  }
  return result;
}
function ancestorKinds(range, source) {
  const start=elementOf(range.commonAncestorContainer), candidates=[];
  let node=start,depth=0;
  for(;node&&node!==source;node=node.parentElement){
    if(++depth>MAX_DEPTH || excluded(node) || HARD_UNSUPPORTED.has(node.localName)) throw new Error('unsupported selection context');
    const tag=captureRichTag(node.localName);
    if(RICH_TAGS.has(tag)) candidates.push({tag,kind:tag==='ul'?listKind(node):''});
  }
  if(node!==source) throw new Error('selection left source');
  return candidates;
}
function wrapCaptureTree(tree, ancestors) {
  let current=tree;
  for(const ancestor of ancestors){
    // cloneContents omits the common ancestor itself. Keep every semantic
    // ancestor: an inner UL must not erase its distinct outer UL/LI context.
    current=fragmentTree([{tag:ancestor.tag,children:current.children ?? [],...(ancestor.tag==='ul'?{listKind:ancestor.kind}: {})}]);
  }
  return current;
}

// Pure serializer: no DOM reads. The returned visible text is derived from the
// same IR/output that becomes HTML, so the authority check cannot approve dropped nodes.
function serializeCaptureTree(tree, state={nodes:0,depth:0}, parentKind='') {
  if (++state.nodes > MAX_NODES || state.depth > MAX_DEPTH) throw new Error('capture tree too large');
  if (tree === null || tree === undefined) return {html:'',text:''};
  if (tree.text !== undefined) return {html:escapeText(tree.text),text:String(tree.text)};
  const tag=captureRichTag(tree.tag);
  const children=tree.children ?? [];
  if(tag!==null && !RICH_TAGS.has(tag)) throw new Error('unsupported capture tag');
  if (tag === null) {
    state.depth++;
    let html='',text='';for(const child of children){
      const part=serializeCaptureTree(child,state,parentKind);html+=part.html;
      if(BLOCK_TAGS.has(captureRichTag(child?.tag)) && text && !text.endsWith('\n') && part.text && !part.text.startsWith('\n')) text+='\n';
      text+=part.text;
    }
    state.depth--;return {html,text};
  }
  state.depth++;
  if (tag === 'br') {state.depth--;return {html:'<br>',text:'\n'};}
  let kind=tag==='ol'?'ol':parentKind, attrs='';
  if (tag==='ul') {kind=tree.listKind||'ul';const allowed=captureListAttrs(kind);for(const [name,value] of Object.entries(allowed))attrs+=` ${name}="${value}"`;}
  if (tag==='li' && parentKind==='checklist' && typeof tree.checked==='boolean') attrs=` data-checked="${tree.checked}"`;
  let html='',text='';for(const child of children){
    const part=serializeCaptureTree(child,state,kind);html+=part.html;
    if(BLOCK_TAGS.has(captureRichTag(child?.tag)) && text && !text.endsWith('\n') && part.text && !part.text.startsWith('\n')) text+='\n';
    text+=part.text;
  }
  if (BLOCK_TAGS.has(tag) && text && !text.endsWith('\n')) text+='\n';
  state.depth--;
  return {html:`<${tag}${attrs}>${html}</${tag}>`,text};
}
function captureBlockRoot(tree) {
  if(tree?.tag!==null || tree.text!==undefined)return tree;
  const flat=[];let seen=0;
  function flatten(nodes,depth=0){
    if(depth>MAX_DEPTH)throw new Error('capture root too deep');
    for(const node of nodes){if(++seen>MAX_NODES)throw new Error('capture root too large');if(node?.tag===null && node.text===undefined)flatten(node.children ?? [],depth+1);else flat.push(node);}
  }
  flatten(tree.children ?? []);
  const children=[];let inline=[];
  const flush=()=>{if(inline.length){children.push({tag:'p',children:inline});inline=[];}};
  for(const node of flat){
    if(BLOCK_TAGS.has(captureRichTag(node?.tag))){flush();children.push(node);}
    else if(node?.text===undefined || String(node.text).trim() || inline.length)inline.push(node);
  }
  flush();return fragmentTree(children);
}
function hasListTree(tree) {
  if (!tree || tree.text !== undefined) return false;
  if (captureRichTag(tree.tag) === 'ul' || captureRichTag(tree.tag) === 'ol') return true;
  return (tree.children ?? []).some(hasListTree);
}
function stripProjectedListMarkers(value) {
  // DSH readText() may include CSS/HTML list markers although cloneContents()
  // contains only item text. Strip only line-leading markers, never ordinary
  // punctuation, and only after confirming the serialized IR contains a list.
  return String(value ?? '').replace(/(^|[\r\n])[ \t]*(?:[•◦▪‣⁃–—-][ \t]+|\d+[.)][ \t]+|[☐☑][ \t]+)/gu,'$1');
}
function captureTreePayload(tree, text) {
  const authoritative=String(text ?? ''),plain={body:fallbackBody(authoritative),text:authoritative,rich:false};
  try {
    const rendered=serializeCaptureTree(captureBlockRoot(tree));
    const capturedTree=captureBlockRoot(tree);
    const normalizedRendered=normalizeText(rendered.text);
    if(!rendered.html || new TextEncoder().encode(rendered.html).length>MAX_BODY_BYTES)return plain;
    const normalizedAuthoritative=normalizeText(authoritative);
    const markerTolerant=hasListTree(capturedTree) && normalizeText(stripProjectedListMarkers(authoritative))===normalizedRendered;
    if(normalizedRendered!==normalizedAuthoritative && !markerTolerant)return plain;
    return {body:rendered.html,text:authoritative,rich:true};
  }catch{return plain;}
}
function captureRichSelection(text, doc = globalThis.document) {
  const authoritative=String(text ?? ''), plain={body:fallbackBody(authoritative),text:authoritative,rich:false};
  try {
    if(!doc?.getSelection) return plain;
    const selection=doc.getSelection();if(!selection||selection.rangeCount!==1||selection.isCollapsed)return plain;
    const range=selection.getRangeAt(0),startSource=sourceOf(range.startContainer),endSource=sourceOf(range.endContainer);
    if(!startSource||startSource!==endSource||!eligibleSource(startSource))return plain;
    let tree=captureDomTree(range.cloneContents(),{nodes:0,depth:0});
    tree=wrapCaptureTree(tree,ancestorKinds(range,startSource));
    return captureTreePayload(tree, authoritative);
  } catch { return plain; }
}

// No ES module export: build.mjs concatenates this source into the Client factory.
