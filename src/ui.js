const words = {
  en: {name:'Notefold', open:'Open Notefold', folders:'Folders', local:'On this device', all:'All notes', trash:'Recently deleted', addFolder:'New folder', add:'New note', search:'Search notes', clear:'Clear search', today:'Today', yesterday:'Yesterday', earlier:'Earlier', pinned:'Pinned', recent:'Notes', empty:'No notes yet', first:'Write your first note', noHits:'No matching notes', emptyTrash:'No deleted notes', trashHint:'Deleted notes appear here until you restore or permanently delete them.', noBody:'No additional text', untitled:'New note', count:'notes',oneNote:'note', back:'Back to notes', conversation:'Back to conversation', move:'Move to folder', pin:'Pin note', unpin:'Unpin note', discard:'Move to Recently deleted', restore:'Restore note', erase:'Delete permanently', erasePrompt:'This permanently deletes the note. This action cannot be undone.', cancel:'Cancel', confirm:'Delete', create:'Create', rename:'Rename folder', remove:'Delete empty folder', folderName:'Folder name', removePrompt:'Delete this empty folder?', save:'Save', saving:'Saving…', saved:'Saved on this device', retry:'Retry', conflict:'This note was changed elsewhere. Save your edits as a copy to keep both versions.', copy:'Save a copy', copySuffix:' (copy)', loading:'Opening notebook…', unavailable:'Couldn’t open the notebook.', toggleFolders:'Show folders', list:'Notes list', choose:'Select a note', editFolder:'Edit folder', moved:'Moved to Recently deleted', restored:'Note restored', copySaved:'Copy saved', moveDone:'Note moved', localOnly:'Local notebook', deleted:'Deleted', inFolder:'Folder', actionError:'Couldn’t complete the action', draftError:'Edits haven’t been saved', newFolderHint:'Use a folder to keep related notes together.'},
  zh: {name:'Notefold', open:'打开 Notefold', folders:'文件夹', local:'在我的设备上', all:'全部备忘录', trash:'最近删除', addFolder:'新建文件夹', add:'新建备忘录', search:'搜索备忘录', clear:'清除搜索', today:'今天', yesterday:'昨天', earlier:'更早', pinned:'置顶', recent:'备忘录', empty:'还没有备忘录', first:'写下第一条备忘录', noHits:'没有找到匹配的备忘录', emptyTrash:'没有已删除的备忘录', trashHint:'删除的备忘录会保留在这里，直到你恢复或永久删除。', noBody:'无附加文本', untitled:'新备忘录', count:'条备忘录',oneNote:'条备忘录', back:'返回备忘录列表', conversation:'返回对话', move:'移到文件夹', pin:'置顶备忘录', unpin:'取消置顶', discard:'移到最近删除', restore:'恢复备忘录', erase:'永久删除', erasePrompt:'这条备忘录将被永久删除，无法恢复。', cancel:'取消', confirm:'删除', create:'创建', rename:'重命名文件夹', remove:'删除空文件夹', folderName:'文件夹名称', removePrompt:'删除这个空文件夹？', save:'保存', saving:'正在保存…', saved:'已保存到本机', retry:'重试', conflict:'这条备忘录已在别处更改。将当前编辑存为副本，可以保留两个版本。', copy:'存为副本', copySuffix:'（副本）', loading:'正在打开备忘录…', unavailable:'无法打开备忘录。', toggleFolders:'显示文件夹', list:'备忘录列表', choose:'选择一条备忘录', editFolder:'编辑文件夹', moved:'已移到最近删除', restored:'已恢复备忘录', copySaved:'已保存副本', moveDone:'已移动备忘录', localOnly:'本地笔记库', deleted:'已删除', inFolder:'文件夹', actionError:'操作未完成', draftError:'编辑尚未保存', newFolderHint:'将相关备忘录整理到同一个文件夹。'}
};
const workspaceWords={zh:{tagDone:'标签已添加',renameDone:'文件夹已重命名',removedFolder:'文件夹已删除',erased:'笔记已永久删除',pinnedDone:'笔记已置顶',unpinnedDone:'已取消置顶',clearNotice:'关闭提示',index:'笔记索引',workspace:'笔记空间',composeShort:'新建',scopeSearch:'搜索此处笔记',undo:'撤销',retrySave:'重新保存',refresh:'重新载入',unsaved:'未保存',clearFilter:'清除搜索',emptyFolderHint:'在这里写下第一条笔记。',searchHint:'试试更短的关键词，或清除搜索查看全部。',palette:'配色',collection:'笔记库'},en:{tagDone:'Tag added',renameDone:'Folder renamed',removedFolder:'Folder deleted',erased:'Note permanently deleted',pinnedDone:'Note pinned',unpinnedDone:'Note unpinned',clearNotice:'Dismiss notification',index:'Note index',workspace:'Notebook',composeShort:'New',scopeSearch:'Search notes',undo:'Undo',retrySave:'Try saving again',refresh:'Reload',unsaved:'Not saved',clearFilter:'Clear search',emptyFolderHint:'Create a note to get started.',searchHint:'Try a shorter phrase or clear your search.',palette:'Palette',collection:'Library'}};
Object.assign(workspaceWords.en,{expandTags:'Expand tags',collapseTags:'Collapse tags',expandPinned:'Expand pinned notes',collapsePinned:'Collapse pinned notes',editorMore:'More formatting',fewNotes:'notes',errorMissing:'This item is no longer available. Reload the list.',errorLimit:'The note or library size limit has been reached.',errorDuplicate:'This name already exists. Choose another.',errorInvalid:'Check your input and try again.',errorProtected:'The default folder cannot be deleted or renamed.',errorNotEmpty:'This folder contains notes or subfolders.',errorTrash:'Restore this note before editing it.',errorNotTrash:'This note is not in Recently deleted. Reload the list.'});
Object.assign(workspaceWords.zh,{expandTags:'展开标签',collapseTags:'收起标签',expandPinned:'展开置顶备忘录',collapsePinned:'收起置顶备忘录',editorMore:'更多格式',fewNotes:'条备忘录',errorMissing:'此项目已不存在，请重新载入列表。',errorLimit:'笔记或笔记库已达到容量上限。',errorDuplicate:'此名称已存在，请使用其他名称。',errorInvalid:'请检查输入内容后重试。',errorProtected:'默认文件夹不能删除或重命名。',errorNotEmpty:'此文件夹包含笔记或子文件夹。',errorTrash:'请先恢复此笔记，再进行编辑。',errorNotTrash:'此笔记不在最近删除中，请重新载入列表。'});
function notesLocaleDictionaries(){
  const standard={};
  for(const [lang,editor] of [['en',editorEn],['zh',editorZh]])standard[lang]={...words[lang],...workspaceWords[lang],...editor,...themeWords[lang],...libraryWords[lang],...captureWords[lang]};
  return {...standard,...extraNotesLocales};
}
function notesCountWord(locale,count,t){
  let form='other';try{form=new Intl.PluralRules(locale).select(count);}catch{}
  return t(form==='one'?'oneNote':form==='few'?'fewNotes':'count');
}
function notesErrorText(code,t){
  const keys={not_found:'errorMissing',limit:'errorLimit',duplicate:'errorDuplicate',invalid:'errorInvalid',protected:'errorProtected',folder_not_empty:'errorNotEmpty',in_trash:'errorTrash',not_in_trash:'errorNotTrash',storage_error:'unavailable',unavailable:'unavailable',conflict:'conflict'};
  return t(keys[code]||'actionError');
}
const paths = {
  book:'M5 4h14a1 1 0 0 1 1 1v13l-4 3H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z M4 9h16 M8 13h8 M8 16h5',
  folders:'M3 5h6l2 2h9a1 1 0 0 1 1 1v11H3Z',
  all:'M4 7V4h13 M7 7h13v14H7Z M10 11h7 M10 15h5',
  trash:'M4 7h16 M9 7V4h6v3 M6 7l1 14h10l1-14 M10 10v7 M14 10v7',
  plus:'M12 5v14 M5 12h14', compose:'M12 5H5v15h15v-7 M10 15l1-4L19 3l3 3-8 8Z',
  search:'M16.5 16.5 21 21 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
  close:'M6 6l12 12 M18 6 6 18', pin:'M8 3h8 M9 3v6l-3 4v2h12v-2l-3-4V3 M12 15v6',
  move:'M3 7V5h6l2 2h9v11h-7 M3 15h8 M8 12l3 3-3 3',
  restore:'M4 5v6h6 M5 10a8 8 0 1 1 1 8', back:'M14 5l-7 7 7 7', menu:'M3 4h18v16H3Z M9 4v16', check:'M4 12l5 5L20 6', more:'M5 12h1m5 0h1m5 0h1'
};
Object.assign(paths,{
  bold:'M6 4h7a4 4 0 0 1 0 8H6V4Z M6 12h8a4 4 0 0 1 0 8H6v-8Z',
  italic:'M10 4h9 M5 20h9 M15 4 9 20',
  underline:'M6 4v7a6 6 0 0 0 12 0V4 M4 21h16',
  strike:'M17 5c-1-1-3-2-5-2-3 0-5 2-5 4s2 4 5 4 M7 18c1 2 3 3 5 3 3 0 5-2 5-4 0-1-1-3-3-3 M3 12h18',
  checklist:'M10 6h11 M10 18h11 M2 5l2 2 3-4 M3 17h3v3H3Z',
  blockquote:'M4 5h6v6H7l-1 6H3l1-6V5Z M14 5h6v6h-3l-1 6h-3l1-6V5Z',
  paint:'M5 17 12 3l7 14 M8 12h8 M4 21h16',
  doubleDown:'M3 6l9 6 9-6 M3 12l9 6 9-6',chevron:'M7 10l5 5 5-5',chevronRight:'M9 6l6 6-6 6',
  p:'M4 5h16 M12 5v15 M8 20h8',
  h1:'M3 5v14 M12 5v14 M3 12h9 M17 8l3-2v13',
  h2:'M3 5v14 M12 5v14 M3 12h9 M16 8c4-4 8 1 3 5l-3 5h6',
  h3:'M3 5v14 M12 5v14 M3 12h9 M16 7h6l-4 5c6-1 5 8-2 6',
  ul:'M9 6h12 M9 12h12 M9 18h12 M3 6h.1 M3 12h.1 M3 18h.1',
  dash:'M9 6h12 M9 12h12 M9 18h12 M2 6h3 M2 12h3 M2 18h3',
  ol:'M10 6h11 M10 17h11 M3 4l2-1v6 M3 9h4 M3 15c2-3 5 0 2 2l-2 3h4',
  undo:'M4 4v6h6 M4 10c4-7 16-4 16 4a7 7 0 0 1-7 7',
  redo:'M20 4v6h-6 M20 10C16 3 4 6 4 14a7 7 0 0 0 7 7',
  cut:'M9 8l11 12 M9 16 20 4 M8 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M8 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  copy:'M8 8h13v13H8Z M4 16H2V2h14v2',
  paste:'M8 4H4v17h16V4h-4 M8 2h8v5H8Z',
  selectAll:'M4 8V4h4 M16 4h4v4 M20 16v4h-4 M8 20H4v-4 M8 8h8v8H8Z',
});

// Shared popup geometry and keyboard contract for anchored selectors.
function useNotesPopup(open,anchor,popup,close,placement='bottom'){
  const closeRef=React.useRef(close);closeRef.current=close;
  React.useLayoutEffect(()=>{
    if(!open)return;
    const el=popup.current,button=anchor.current;if(!el||!button)return;
    const panel=el.closest('.notefold-app'),box=(()=>{const r=panel.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom};})(),seat=el.offsetParent.getBoundingClientRect(),r=button.getBoundingClientRect();
    for(let parent=el.parentElement;parent&&parent!==panel;parent=parent.parentElement){
      const style=getComputedStyle(parent),clip=parent.getBoundingClientRect();
      if(/hidden|clip|auto|scroll/.test(style.overflowX)){box.left=Math.max(box.left,clip.left);box.right=Math.min(box.right,clip.right);}
      if(/hidden|clip|auto|scroll/.test(style.overflowY)){box.top=Math.max(box.top,clip.top);box.bottom=Math.min(box.bottom,clip.bottom);}
    }
    const vp=window.visualViewport,left=Math.max(box.left,vp?.offsetLeft||0)+8,right=Math.min(box.right,(vp?.offsetLeft||0)+(vp?.width||innerWidth))-8;
    const top=Math.max(box.top,vp?.offsetTop||0)+8,bottom=Math.min(box.bottom,(vp?.offsetTop||0)+(vp?.height||innerHeight))-8;
    el.style.maxWidth=Math.min(Number(el.dataset?.popupMax)||Infinity,Math.max(0,right-left))+'px';
    const below=bottom-r.bottom-6,above=r.top-top-6;
    const up=placement==='top'?above>=Math.min(el.scrollHeight,240)||above>below:below<Math.min(el.scrollHeight,240)&&above>below;
    el.style.maxHeight=Math.max(44,Math.min(360,up?above:below))+'px';
    el.style.left=(Math.max(left,Math.min(r.left,right-el.offsetWidth))-seat.left)+'px';
    el.style.top=((up?r.top-6-el.offsetHeight:r.bottom+6)-seat.top)+'px';el.style.bottom='auto';
    (el.querySelector('[aria-selected=true],[aria-checked=true]')||el.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
  },[open,placement]);
  React.useEffect(()=>{
    if(!open)return;const el=popup.current,button=anchor.current,doc=el.ownerDocument;
    const finish=(restore=false)=>{if(restore)button.focus({preventScroll:true});closeRef.current();};
    const outside=e=>{if(!el.contains(e.target)&&!button.contains(e.target))finish();};
    const key=e=>{if(e.isComposing)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish(true);}else if(e.key==='Tab'){finish(true);}};
    const changed=()=>finish(el.contains(doc.activeElement));
    const scroll=e=>{if(e.target?.nodeType&&!el.contains(e.target))changed();};
    doc.addEventListener('pointerdown',outside,true);doc.addEventListener('focusin',outside);el.addEventListener('keydown',key);
    window.addEventListener('resize',changed);window.addEventListener('scroll',scroll,true);
    return()=>{doc.removeEventListener('pointerdown',outside,true);doc.removeEventListener('focusin',outside);el.removeEventListener('keydown',key);window.removeEventListener('resize',changed);window.removeEventListener('scroll',scroll,true);};
  },[open]);
}
function notesPopupKeys(event){
  if(event.isComposing||!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
  event.preventDefault();const items=[...event.currentTarget.querySelectorAll('button:not(:disabled)')],index=items.indexOf(document.activeElement);
  const target=event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length;
  items[target]?.focus({preventScroll:true});items[target]?.scrollIntoView({block:'nearest'});
}

Object.assign(paths,{checkCircle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M8 12l3 3 5-6',savingCircle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v5l3 2',errorCircle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v6 M12 16h.01'});
function Glyph({name,size=18, ...props}) {
  if(name==='menu')return h(IconPanelLeftOutlineRegular,{size,'aria-hidden':true,...props});
  return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,...props},h('path',{d:paths[name]}));
}
function iconButton(label, name, onClick, options={}) {
  return h('button',{type:'button',className:'notefold-icon','data-notefold-tip':label,'aria-label':label,onClick,...options},h(Glyph,{name}));
}
function plainText(html) {
  const template = document.createElement('template');
  template.innerHTML = html.replace(/<br\s*\/?>|<\/(?:li|p|div|h[1-6])>/gi,' ');
  return (template.content.textContent || '').replace(/\s+/g,' ').trim();
}
function Dialog({title, close, children}) {
  const ref = React.useRef(null);
  React.useEffect(()=>{const dialog=ref.current;dialog.showModal();return()=>{dialog.close();};},[]);
  return h('dialog',{ref,className:'notefold-dialog','aria-label':title,onCancel:close},h('h3',null,title),children);
}

// Shared, viewport-clamped tooltip for icon buttons. Labels remain on the controls.
function notesTooltipPosition(anchor,width,height,bounds){
  return {left:Math.max(bounds.left+8,Math.min(anchor.left+(anchor.right-anchor.left-width)/2,bounds.right-width-8)),
    top:anchor.bottom+height+14<=bounds.bottom?anchor.bottom+8:Math.max(bounds.top+8,anchor.top-height-8)};
}
function NotesTooltipLayer({root}){
  const [tip,setTip]=React.useState(null),[position,setPosition]=React.useState(null),bubble=React.useRef(null);
  React.useEffect(()=>{
    const panel=root.current;if(!panel)return;
    const find=e=>e.target?.closest?.('[data-notefold-tip]');
    const show=e=>{const target=find(e);if(!target||target.disabled)return;setPosition(null);setTip({target,label:target.dataset.notefoldTip});};
    const hide=e=>{if(e?.relatedTarget&&find(e)?.contains(e.relatedTarget))return;setTip(null);};
    const escape=e=>{if(e.key==='Escape')setTip(null);};
    panel.addEventListener('pointerover',show);panel.addEventListener('pointerout',hide);
    panel.addEventListener('focusin',show);panel.addEventListener('focusout',hide);panel.addEventListener('pointerdown',hide);
    window.addEventListener('resize',hide);window.addEventListener('scroll',hide,true);document.addEventListener('keydown',escape);
    return()=>{panel.removeEventListener('pointerover',show);panel.removeEventListener('pointerout',hide);panel.removeEventListener('focusin',show);panel.removeEventListener('focusout',hide);panel.removeEventListener('pointerdown',hide);window.removeEventListener('resize',hide);window.removeEventListener('scroll',hide,true);document.removeEventListener('keydown',escape);};
  },[]);
  React.useLayoutEffect(()=>{
    if(!tip||!bubble.current)return;
    const bounds=root.current.getBoundingClientRect(),box=bubble.current.getBoundingClientRect();
    setPosition(notesTooltipPosition(tip.target.getBoundingClientRect(),box.width,box.height,{left:Math.max(0,bounds.left),right:Math.min(innerWidth,bounds.right),top:Math.max(0,bounds.top),bottom:Math.min(innerHeight,bounds.bottom)}));
  },[tip]);
  return tip&&h('span',{ref:bubble,className:'notefold-icon-tooltip',role:'tooltip',style:{left:position?.left||0,top:position?.top||0,visibility:position?'visible':'hidden'}},tip.target.dataset.notefoldTip||tip.label);
}

// Shared by the notebook page and the capture popup mounted outside it.
const notesOverlayCss = `
body{--notefold-overlay-surface:var(--dsw-alias-bg-overlay,#fff);--notefold-overlay-border:var(--dsw-alias-border-l1,#e4e5e7);--notefold-overlay-ink:var(--dsw-alias-label-primary,#202124);--notefold-overlay-muted:var(--dsw-alias-label-secondary,#66696d);--notefold-overlay-hover:var(--dsw-alias-bg-layer-2,#f1f2f3);--notefold-overlay-field:var(--dsw-alias-bg-base,#fff);--notefold-overlay-shadow:0 8px 28px rgb(0 0 0 / .14),0 2px 6px rgb(0 0 0 / .05)}
body[data-ds-dark-theme]{--notefold-overlay-surface:#28292c;--notefold-overlay-border:#42454b;--notefold-overlay-ink:#eef0f3;--notefold-overlay-muted:#b0b5bd;--notefold-overlay-hover:#35373c;--notefold-overlay-field:#202124;--notefold-overlay-shadow:0 10px 32px rgb(0 0 0 / .48),0 2px 8px rgb(0 0 0 / .28)}
`;
