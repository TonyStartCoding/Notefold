const notePaneDefaults = {folders:220,list:260};
const notePaneStorageKey = '@local/notefold:pane-widths:v1';
function notePaneWidth(value, fallback=220) {
  return typeof value==='number' && Number.isFinite(value) ? Math.min(300,Math.max(200,Math.round(value))) : fallback;
}
function notePaneWidths(value) {
  return {folders:notePaneWidth(value?.folders,notePaneDefaults.folders),list:notePaneWidth(value?.list,notePaneDefaults.list)};
}
function loadNotePaneWidths() {
  try{return notePaneWidths(JSON.parse((window.localStorage.getItem(notePaneStorageKey) ?? window.localStorage.getItem('@local/os-notes:pane-widths:v1'))));}catch{return {...notePaneDefaults};}
}
function saveNotePaneWidths(value) {
  try{window.localStorage.setItem(notePaneStorageKey,JSON.stringify(notePaneWidths(value)));}catch{/* Layout stays usable without storage. */}
}
function NotePaneResize({kind,width,controls,label,onChange,onCommit,onDragging}) {
  const drag=React.useRef(null);
  React.useEffect(()=>()=>{drag.current=null;},[]);
  function finish(e) {
    const current=drag.current;if(!current || e.pointerId!==current.id)return;
    drag.current=null;onDragging(false);onCommit();
    if(e.currentTarget.hasPointerCapture?.(current.id))e.currentTarget.releasePointerCapture(current.id);
  }
  return h('div',{
    className:'notefold-pane-resize',role:'separator',tabIndex:0,'aria-orientation':'vertical',
    'aria-label':label,'aria-controls':controls,'aria-valuemin':200,'aria-valuemax':300,'aria-valuenow':width,'aria-valuetext':`${width}px`,
    title:label,
    onPointerDown:e=>{
      if(e.button!==0 || drag.current)return;
      e.preventDefault();e.currentTarget.focus({preventScroll:true});
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current={id:e.pointerId,x:e.clientX,width};onDragging(true);
    },
    onPointerMove:e=>{
      const current=drag.current;if(!current || current.id!==e.pointerId)return;
      onChange(notePaneWidth(current.width+e.clientX-current.x,notePaneDefaults[kind]));
    },
    onPointerUp:finish,onPointerCancel:finish,onLostPointerCapture:finish,
    onKeyDown:e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();e.stopPropagation();
      const next=e.key==='Home'?200:e.key==='End'?300:width+(e.key==='ArrowRight'?1:-1)*(e.shiftKey?1:10);
      onChange(notePaneWidth(next,notePaneDefaults[kind]),true);
    },
    onDoubleClick:()=>onChange(notePaneDefaults[kind],true),
  });
}
