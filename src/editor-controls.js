// Header editor controls. The parent owns the selection bookmark, popup dismissal,
// Escape/IME policy, and paint palette semantics; this component only renders the
// low-friction controls and forwards semantic commands.
const editorQuickBlockOptions = [
  ['h1', 'editorHeading', 'Title'],
  ['h2', 'editorSubtitle', 'Subtitle'],
  ['h3', 'editorSubheading', 'Subheading'],
  ['p', 'editorBodyText', 'Body text'],
  ['ul', 'editorBullets', 'Bulleted list'],
  ['dash', 'editorDash', 'Dashed list'],
  ['ol', 'editorNumbers', 'Numbered list'],
  ['blockquote', 'editorQuote', 'Block quote'],
];

function editorQuickLabel(t, key, fallback) {
  const value = typeof t === 'function' ? t(key) : null;
  return value && value !== key ? value : fallback;
}

function editorQuickPressed(active, command) {
  if (typeof active === 'string') return active.split(/\s+/u).includes(command);
  return !!active?.[command];
}

// Keep a prefix of the tools; reserve one button for the collapsed suffix.
function editorQuickVisibleCount(available,widths=[112,32,32,32,32,32,32,32],more=32,gap=4){
  const fits=n=>widths.slice(0,n).reduce((sum,width)=>sum+width,0)+Math.max(0,n-1)*gap;
  if(fits(widths.length)<=available)return widths.length;
  for(let count=widths.length-1;count>=0;count--)if(fits(count)+more+(count?gap:0)<=available)return count;
  return 0;
}

function EditorQuickControls({
  t, blockType = 'p', active = '', onCommand, onRememberSelection,
  composing = false, paintContent = null, paintOpen = false,
  onTogglePaint, paintRef, paintButtonRef, paintPanelRef, paintId,
}) {
  const remember = { onPointerDown: onRememberSelection };
  const bar=React.useRef(null),overflowButton=React.useRef(null),overflowPanel=React.useRef(null);
  const [visibleCount,setVisibleCount]=React.useState(8),[overflowOpen,setOverflowOpen]=React.useState(false);
  useNotesPopup(overflowOpen,overflowButton,overflowPanel,()=>setOverflowOpen(false));
  React.useLayoutEffect(()=>{
    const root=bar.current,header=root?.closest('.notefold-toolbar');if(!header)return;
    const measure=()=>{
      const before=header.querySelector('.notefold-header-before'),after=header.querySelector('.notefold-header-after'),style=getComputedStyle(header);
      const sides=Math.max(before?.getBoundingClientRect().width||0,after?.getBoundingClientRect().width||0);
      const available=header.clientWidth-parseFloat(style.paddingLeft||0)-parseFloat(style.paddingRight||0)-2*(sides+parseFloat(style.columnGap||8));
      const size=parseFloat(getComputedStyle(root).getPropertyValue('--notefold-control-height'))||32;
      setVisibleCount(editorQuickVisibleCount(available,[112,...Array(7).fill(size)],size));
    };
    measure();const observer=new ResizeObserver(measure);observer.observe(header);
    for(const node of header.querySelectorAll('.notefold-header-before,.notefold-header-after'))observer.observe(node);
    return()=>observer.disconnect();
  },[]);
  React.useEffect(()=>{setOverflowOpen(false);setBlockOpen(false);if(paintOpen)onTogglePaint?.();},[visibleCount]);
  const overflowKeys=event=>{
    if(event.defaultPrevented||event.target.closest('.notefold-quick-block-menu,.notefold-quick-paint-panel'))return;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
    const items=[...event.currentTarget.querySelectorAll('button:not(:disabled)')].filter(button=>!button.closest('.notefold-quick-block-menu,.notefold-quick-paint-panel'));
    const index=items.indexOf(document.activeElement),step=['ArrowLeft','ArrowUp'].includes(event.key)?-1:1;
    event.preventDefault();items[event.key==='Home'?0:event.key==='End'?items.length-1:(index+step+items.length)%items.length]?.focus({preventScroll:true});
  };
  const [blockOpen, setBlockOpen] = React.useState(false);
  const blockSeat = React.useRef(null),blockButton=React.useRef(null),blockPopup=React.useRef(null);
  useNotesPopup(blockOpen,blockButton,blockPopup,()=>setBlockOpen(false));
  const selectedLabel=editorQuickBlockOptions.find(([value])=>value===blockType)||editorQuickBlockOptions[3];
  React.useEffect(()=>{if(paintOpen)setBlockOpen(false);},[paintOpen]);
  const chooseBlock = value => { setBlockOpen(false); if (!composing) onCommand(value); };
  const blockKeyDown = event => {
    if (event.key === 'Escape') { event.preventDefault(); setBlockOpen(false); event.currentTarget.focus(); }
    if ((event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') && !blockOpen) { event.preventDefault(); setBlockOpen(true); }
  };
  const button = (command, key, fallback, icon = null) => h('button', {
    key: command, type: 'button', className: 'notefold-quick-tool',
    'data-tool': command, 'data-notefold-tip': editorQuickLabel(t, key, fallback),
    'aria-label': editorQuickLabel(t, key, fallback),
    'aria-pressed': editorQuickPressed(active, command),
    disabled: !!composing, ...remember,
    onMouseDown: event => event.preventDefault(),
    onClick: () => { if (!composing) onCommand(command); },
  }, icon || editorQuickGlyph(command));
  const blockLabel = editorQuickLabel(t, 'editorType', 'Text format');
  const select = h('div', { ref: blockSeat, className: 'notefold-quick-block-label', title: blockLabel+' · '+editorQuickLabel(t,selectedLabel[1],selectedLabel[2]) },
    h('button', {
      type: 'button', className: 'notefold-quick-block', 'aria-label': blockLabel, 'aria-haspopup': 'listbox',
      ref:blockButton,'aria-expanded': blockOpen, disabled: !!composing, ...remember, onKeyDown: blockKeyDown,
      onClick: () => { if (!composing) {if(paintOpen)onTogglePaint?.();setBlockOpen(open => !open);} },
    }, h('span', { className: 'notefold-quick-block-icon', 'aria-hidden': true }, editorQuickBlockGlyph(blockType)),
      h('span',{className:'notefold-quick-block-text'},editorQuickLabel(t,selectedLabel[1],selectedLabel[2])),
      h('span', { className: 'notefold-quick-caret', 'aria-hidden': true }, h(Glyph,{name:'chevron',size:14}))),
    blockOpen && h('div', { ref:blockPopup,className: 'notefold-quick-block-menu', role: 'listbox', 'aria-label': blockLabel,onKeyDown:event=>{const buttons=[...event.currentTarget.querySelectorAll('button')],i=buttons.indexOf(document.activeElement);if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();buttons[event.key==='Home'?0:event.key==='End'?buttons.length-1:(i+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();}} },
      editorQuickBlockOptions.map(([value, key, fallback]) => h('button', {
        key: value, type: 'button', role: 'option', 'aria-selected': value === blockType,
        className: 'notefold-quick-block-option', onClick: () => chooseBlock(value),
      },h(Glyph,{name:value,size:18}),h('span',null,editorQuickLabel(t,key,fallback)),h(Glyph,{name:'check',size:16,className:'notefold-option-check'})))),
  );
  const paintLabel = editorQuickLabel(t, 'editorColors', 'Text color')+' / '+editorQuickLabel(t,'editorHighlight','Highlight');
  const paint=h('div', { className: 'notefold-quick-paint', ref: paintRef },
    h('button', {
      type: 'button', className: 'notefold-quick-paint-toggle', 'data-notefold-tip': paintLabel, 'aria-label': paintLabel,
      ref: paintButtonRef, 'aria-controls': paintId, 'aria-expanded': !!paintOpen, disabled: !!composing, ...remember,
      onClick: () => { if (!composing) {setBlockOpen(false);onTogglePaint?.();} },
    }, editorQuickPaintGlyph()),
    paintOpen && h('div', { id: paintId, ref: paintPanelRef, className: 'notefold-quick-paint-panel' }, paintContent));
  const units=[select,
    button('bold', 'editorBold', 'Bold'),button('italic', 'editorItalic', 'Italic'),
    button('underline', 'editorUnderline', 'Underline'),button('strike', 'editorStrike', 'Strikethrough'),
    button('checklist', 'editorChecklist', 'Checklist'),button('blockquote', 'editorQuote', 'Quote'),paint];
  const moreLabel=editorQuickLabel(t,'editorMore','More formatting');
  return h(React.Fragment,null,h('style',null,editorQuickCss),
    h('div',{ref:bar,className:'notefold-quickbar',role:'group','aria-label':editorQuickLabel(t,'editorTools','Text formatting')},
      units.slice(0,visibleCount).map((unit,index)=>h(React.Fragment,{key:index},unit)),
      visibleCount<units.length&&h('div',{className:'notefold-quick-overflow'},
        h('button',{ref:overflowButton,type:'button',className:'notefold-quick-tool','data-notefold-tip':moreLabel,'aria-label':moreLabel,'aria-haspopup':'dialog','aria-expanded':overflowOpen,disabled:!!composing,...remember,
          onClick:()=>{if(!composing){setBlockOpen(false);if(paintOpen)onTogglePaint?.();setOverflowOpen(value=>!value);}}},h(Glyph,{name:'doubleDown',size:18})),
        overflowOpen&&h('div',{ref:overflowPanel,className:'notefold-overflow-panel','data-popup-max':280,role:'dialog','aria-label':moreLabel,onKeyDown:overflowKeys},
          units.slice(visibleCount).map((unit,index)=>h(React.Fragment,{key:visibleCount+index},unit))))));
}

function editorQuickBlockGlyph(command) {return h(Glyph,{name:command,size:18});}
function editorQuickGlyph(command) {return h(Glyph,{name:command,size:18});}
function editorQuickPaintGlyph() {return h(Glyph,{name:'paint',size:18});}

const editorQuickCss = `
.notefold-quickbar{display:flex;align-items:center;flex-wrap:wrap;gap:4px;min-width:0;max-width:100%;}
.notefold-quick-block-label{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:92px;width:auto;height:36px;color:var(--dsw-alias-label-primary);}
.notefold-quick-block{display:inline-flex;align-items:center;justify-content:center;width:100%;height:100%;min-width:42px;min-height:36px;padding:0 20px 0 8px;gap:6px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;}
.notefold-quick-block:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px;}
.notefold-quick-block-icon{pointer-events:none;font-size:14px;font-weight:650;line-height:1;}
.notefold-quick-block-text{font-size:12px;white-space:nowrap;max-width:100px;overflow:hidden;text-overflow:ellipsis;}.notefold-quick-caret{position:absolute;inset-inline-end:4px;pointer-events:none;font-size:15px;line-height:1;color:var(--dsw-alias-label-secondary);}
.notefold-quick-block-label:hover{background:var(--dsw-alias-bg-layer-2);border-radius:5px;}
.notefold-quick-block-menu{position:absolute;inset-inline-start:0;top:calc(100% + 6px);z-index:20;display:flex;flex-direction:column;min-width:150px;width:max-content;max-width:min(240px,calc(100vw - 16px));padding:4px;background:var(--popover-surface,var(--dsw-alias-bg-overlay));border:1px solid var(--dsw-alias-border-l1);border-radius:8px;box-shadow:var(--dsw-elevation-panel);}
.notefold-quick-block-option{border:0;border-radius:5px;min-height:34px;padding:6px 10px;text-align:start;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;}
.notefold-quick-block-option:nth-child(5),.notefold-quick-block-option:nth-child(8){border-top:1px solid var(--dsw-alias-border-l1);margin-top:4px;}.notefold-quick-block-option:hover,.notefold-quick-block-option[aria-selected=true]{background:var(--dsw-alias-bg-layer-2);}
.notefold-quick-block-option:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px;}
.notefold-quick-inline{display:flex;align-items:center;flex-wrap:wrap;gap:4px;}
.notefold-quick-structure{border-inline-start:1px solid var(--dsw-alias-border-l1);padding-inline-start:4px;}
.notefold-quick-tool,.notefold-quick-paint-toggle{display:inline-flex;align-items:center;justify-content:center;width:36px;min-width:36px;height:36px;min-height:36px;padding:0;border:1px solid transparent;border-radius:5px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;}
.notefold-quick-tool:hover,.notefold-quick-paint-toggle:hover,.notefold-quick-tool[aria-pressed=true],.notefold-quick-paint-toggle[aria-expanded=true]{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1);}
.notefold-quick-tool:disabled{opacity:.55;cursor:default;}
.notefold-quick-glyph{font-size:16px;line-height:1;}
.notefold-quick-glyph-bold{font-weight:750;}.notefold-quick-glyph-italic{font-family:Georgia,serif;font-style:italic;}.notefold-quick-glyph-underline{text-decoration:underline;text-underline-offset:2px;}.notefold-quick-glyph-strike{text-decoration:line-through;}.notefold-quick-glyph-blockquote{font-size:20px;}
.notefold-quick-paint{position:relative;display:inline-flex;flex:none;}.notefold-quick-paint-panel{position:absolute;inset-inline-start:var(--notefold-paint-offset,0px);inset-inline-end:auto;top:calc(100% + 6px);z-index:11;width:280px;max-width:var(--notefold-tools-available,280px);max-height:var(--notefold-tools-height,260px);overflow:auto;background:var(--popover-surface,var(--dsw-alias-bg-overlay));border:1px solid var(--dsw-alias-border-l1);border-radius:9px;box-shadow:var(--dsw-elevation-panel);padding:6px;}.notefold-editor[data-paint-placement=up] .notefold-quick-paint-panel{top:auto;bottom:calc(100% + 6px);}
.notefold-quick-paint-glyph{font-weight:750;font-size:17px;line-height:1;border-bottom:3px solid currentColor;padding-bottom:1px;}
.notefold-quick-visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;}
@media(any-pointer:coarse){.notefold-quick-tool,.notefold-quick-paint-toggle,.notefold-quick-block,.notefold-quick-block-label{min-height:44px;height:44px;}.notefold-quick-tool,.notefold-quick-paint-toggle{width:44px;min-width:44px;}}
@container notefoldeditor (max-width:300px){.notefold-quickbar{align-items:flex-start;}.notefold-quick-structure{border-inline-start:0;padding-inline-start:0;}.notefold-quick-block{max-width:100px;}}
`;
