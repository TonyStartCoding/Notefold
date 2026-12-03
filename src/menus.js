function menuIcon(name) {
  if (!name) return null;
  const d={sort:'M4 6h16 M4 12h11 M4 18h6',tag:'M3 4h8l10 10-7 7L3 10Z M7 7h.1'}[name];
  return d?h('svg',{width:16,height:16,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d})):h(Glyph,{name,size:16});
}

// Menus are siblings of the panes, not descendants of the triggering row.
function ActionMenu({menu,entries,getSubEntries,close,label}) {
  const ref=React.useRef(null), last=React.useRef(null),childRef=React.useRef(null),childTrigger=React.useRef(null);
  const [child,setChild]=React.useState(null);
  const childEntries=child?getSubEntries(child.key):[];
  const [childPosition,setChildPosition]=React.useState(null);
  const {anchor,sub,subLabel}=menu, heading=[label,subLabel].filter(Boolean).join(' › ');
  const buttons=(scope=ref.current.querySelector('.notefold-menu-root'))=>Array.from(scope.querySelectorAll('button:not(:disabled)'));
  function openChild(key,button,keyboard=false){childTrigger.current=button;setChildPosition(null);setChild({key,keyboard});}
  React.useLayoutEffect(()=>{
    if(!child||!childRef.current||!childTrigger.current?.isConnected)return;
    const popup=childRef.current,anchorRect=childTrigger.current.getBoundingClientRect(),rootRect=ref.current.querySelector('.notefold-menu-root').getBoundingClientRect(),panel=ref.current.closest('.notefold-app').getBoundingClientRect();
    const left=Math.max(4,panel.left+4),right=Math.min(innerWidth-4,panel.right-4),top=Math.max(4,panel.top+4),bottom=Math.min(innerHeight-4,panel.bottom-4);
    popup.style.maxWidth=(right-left)+'px';popup.style.maxHeight=(bottom-top)+'px';
    const x=rootRect.right+4+popup.offsetWidth<=right?rootRect.right+4:rootRect.left-popup.offsetWidth-4;
    setChildPosition({left:Math.max(left,Math.min(x,right-popup.offsetWidth)),top:Math.max(top,Math.min(anchorRect.top-4,bottom-popup.offsetHeight))});
  },[child,childEntries.length]);
  React.useLayoutEffect(()=>{if(child?.keyboard&&childPosition&&childRef.current)focusItem(buttons(childRef.current).find(b=>b.getAttribute('aria-checked')==='true')||buttons(childRef.current)[0]);},[childPosition]);
  const focus=el=>{
    if(!el?.isConnected || !el.getClientRects().length || el.disabled)return false;
    el.focus({preventScroll:true});return el.ownerDocument.activeElement===el;
  };
  function restore(panel=ref.current?.closest('.notefold-app'), pane=anchor?.closest('.notefold-folders,.notefold-list,.notefold-detail')) {
    if(focus(anchor))return;
    // Prefer the surviving selection in the same pane over an unrelated header control.
    for(const scope of [pane,panel]) {
      for(const selector of ['button[aria-current]:not([aria-current=false])','button:not(:disabled)']) {
        for(const el of scope?.querySelectorAll(selector)||[])if(!el.closest('.notefold-pop') && focus(el))return;
      }
    }
  }
  function focusItem(el) {
    if(!focus(el))return false;
    const list=el.closest('.notefold-menu-list')||el.closest('.notefold-pop'), box=list.getBoundingClientRect(), r=el.getBoundingClientRect();
    if(r.top<box.top)list.scrollTop+=r.top-box.top;
    else if(r.bottom>box.bottom)list.scrollTop+=r.bottom-box.bottom;
    return true;
  }
  const available=entries.some(([, ,flags])=>!flags?.disabled);
  React.useLayoutEffect(()=>{
    const el=ref.current, panel=el.offsetParent;
    if(!panel || !available || !anchor?.isConnected || !anchor.getClientRects().length){restore();close();return;}
    const box=panel.getBoundingClientRect(), vp=window.visualViewport;
    const left=Math.max(box.left,vp?.offsetLeft||0)+4, top=Math.max(box.top,vp?.offsetTop||0)+4;
    const right=Math.min(box.right,(vp?.offsetLeft||0)+(vp?.width??window.innerWidth))-4;
    const bottom=Math.min(box.bottom,(vp?.offsetTop||0)+(vp?.height??window.innerHeight))-4;
    if(right<=left || bottom<=top){restore();close();return;}
    el.style.maxWidth=(right-left)+'px';el.style.maxHeight=(bottom-top)+'px';
    el.style.left=(Math.max(left,Math.min(menu.x,right-el.offsetWidth))-box.left)+'px';
    el.style.top=(Math.max(top,Math.min(menu.y,bottom-el.offsetHeight))-box.top)+'px';
    const prev=last.current, items=buttons();
    const from=prev?.kind===menu.kind && prev.id===menu.id && prev.anchor===anchor && !sub && prev.sub;
    last.current=menu;
    const initial=(from && items.find(b=>b.dataset.sub===from)) || (sub && items.find(b=>b.getAttribute('aria-checked')==='true')) ||
      (sub && items.find(b=>!b.hasAttribute('data-back'))) || items[0];
    if(!focusItem(initial)){restore();close();}
  },[menu,available]);
  // A store refresh may remove the focused destination without changing menu/sub.
  React.useLayoutEffect(()=>{
    const el=ref.current, active=el.ownerDocument.activeElement;
    if(available && el.ownerDocument.hasFocus() && (active===el.ownerDocument.body || (el.contains(active) && active.disabled))) {
      if(!focusItem(buttons()[0])){restore();close();}
    }
  });

  React.useEffect(()=>{
    const el=ref.current, panel=el.offsetParent, doc=el.ownerDocument, vp=window.visualViewport;
    const outside=e=>{if(!el.contains(e.target))close();};
    const layoutChanged=()=>{if(el.contains(doc.activeElement))restore();close();};
    // Scroll inside the menu is intentional. Scrolling an ancestor invalidates its anchor.
    const onScroll=e=>{if(!e.target?.nodeType || !el.contains(e.target))layoutChanged();};
    const onBlur=()=>close();
    const trigger=anchor?.getAttribute('aria-haspopup')==='menu';
    const expanded=anchor?.getAttribute('aria-expanded');
    if(trigger)anchor.setAttribute('aria-expanded','true');
    let observedSize;
    const ro=typeof ResizeObserver==='undefined'?null:new ResizeObserver(()=>{
      const size=panel && [panel.clientWidth,panel.clientHeight].join(':');
      if(!anchor?.isConnected || !anchor.getClientRects().length || (observedSize && observedSize!==size))layoutChanged();
      observedSize=size;
    });
    if(panel)ro?.observe(panel);if(anchor)ro?.observe(anchor);
    doc.addEventListener('pointerdown',outside,true);doc.addEventListener('focusin',outside,true);
    window.addEventListener('scroll',onScroll,true);window.addEventListener('resize',layoutChanged);window.addEventListener('blur',onBlur);
    vp?.addEventListener('resize',layoutChanged);vp?.addEventListener('scroll',layoutChanged);
    return ()=>{
      ro?.disconnect();if(trigger){if(expanded===null)anchor.removeAttribute('aria-expanded');else anchor.setAttribute('aria-expanded',expanded);}
      doc.removeEventListener('pointerdown',outside,true);doc.removeEventListener('focusin',outside,true);
      window.removeEventListener('scroll',onScroll,true);window.removeEventListener('resize',layoutChanged);window.removeEventListener('blur',onBlur);
      vp?.removeEventListener('resize',layoutChanged);vp?.removeEventListener('scroll',layoutChanged);
    };
  },[anchor]);

  function key(e) {
    if(e.isComposing)return;
    const inChild=!!e.target.closest('.notefold-submenu'),items=buttons(inChild?childRef.current:ref.current.querySelector('.notefold-menu-root')),current=items.indexOf(e.target);
    if(e.key==='Tab') {
      // Native Tab/Shift+Tab continues *from the trigger*, not from the end of the panel.
      e.stopPropagation();restore();close();return;
    }
    if(!['ArrowRight','ArrowLeft','Escape','ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    if(e.key==='Escape' || e.key==='ArrowLeft'){
      if(child){setChild(null);focus(childTrigger.current);}
      else if(e.key==='Escape'){restore();close();}
      return;
    }
    if(e.key==='ArrowRight'){if(e.target.dataset.sub)openChild(e.target.dataset.sub,e.target,true);return;}
    const next=e.key==='Home'?0:e.key==='End'?items.length-1:(current+(e.key==='ArrowUp'?-1:1)+items.length)%items.length;
    focusItem(items[next]);
  }
  function run(action,flags) {
    if(flags.sub){return;}if(flags.back){setChild(null);focus(childTrigger.current);return;}
    const panel=ref.current.closest('.notefold-app'), pane=anchor?.closest('.notefold-folders,.notefold-list,.notefold-detail');
    restore(panel,pane);close();
    const result=action();
    // Moving or deleting the note can unmount the restored trigger after the request.
    // Never steal focus from a dialog, editor, or a subsequent user interaction.
    if(result?.then)result.then(()=>requestAnimationFrame(()=>{
      if(panel?.isConnected && document.hasFocus() && document.activeElement===document.body && !anchor?.getClientRects().length)restore(panel,pane);
    }));
  }
  function renderItem([text,action,flags={}]) {
    return h('button',{
      key:flags.key??text,type:'button',tabIndex:-1,role:flags.checked===undefined?'menuitem':'menuitemradio','aria-checked':flags.checked,
      'aria-haspopup':flags.sub?'menu':undefined,'aria-expanded':flags.sub?child?.key===flags.sub:undefined,'data-sub':flags.sub,'data-back':flags.back?'':undefined,
      disabled:flags.disabled,className:flags.danger?'notefold-danger':undefined,onPointerEnter:event=>{if(event.pointerType==='touch')return;if(flags.sub){if(child?.key!==flags.sub)openChild(flags.sub,event.currentTarget);}else if(!event.currentTarget.closest('.notefold-submenu'))setChild(null);},onClick:event=>flags.sub?openChild(flags.sub,event.currentTarget,true):run(action,flags)
    },menuIcon(flags.icon),h('span',null,text),flags.checked?h(Glyph,{name:'check',size:15,className:'notefold-menu-check'}):flags.sub?h(Glyph,{name:'chevronRight',size:16}):null);
  }
  function sections(list,captions=true){
    const groups=[];
    for(const entry of list){const name=entry[2]?.group;if(!groups.length||groups.at(-1).name!==name)groups.push({name,items:[]});groups.at(-1).items.push(entry);}
    return groups.map(({name,items},i)=>h(React.Fragment,{key:i},i>0&&h('div',{className:'notefold-menu-rule',role:'separator'}),h('div',{role:'group','aria-label':captions?name||undefined:undefined},captions&&name&&h('div',{className:'notefold-menu-caption','aria-hidden':true},name),items.map(renderItem))));
  }
  return h('div',{className:'notefold-menu-stack',ref,onKeyDown:key},
    h('div',{className:'notefold-pop notefold-menu-root',role:'menu','aria-label':heading},
      h('div',{className:'notefold-menu-title',title:heading,'aria-hidden':true},menuIcon(menu.kind==='folder'?'folders':'book'),h('span',null,label)),
      h('div',{className:'notefold-menu-list',role:'presentation'},sections(entries))),
    child&&h('div',{ref:childRef,className:'notefold-pop notefold-submenu',role:'menu','aria-label':childTrigger.current?.textContent,style:{left:childPosition?.left||0,top:childPosition?.top||0,visibility:childPosition?'visible':'hidden'}},h('div',{className:'notefold-menu-list',role:'presentation'},sections(childEntries,false))));
}
