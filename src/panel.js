const panelId = 'local-notefold';
const Editor = createEditor(React);
Object.assign(workspaceWords.zh,{resizeFolders:'调整文件夹栏宽度（200–300px）',resizeList:'调整备忘录列表宽度（200–300px）'});
Object.assign(workspaceWords.en,{resizeFolders:'Resize folders (200–300px)',resizeList:'Resize notes list (200–300px)'});
const plugin = {
  inject: ['slots','locale','layout'],
  apply(ctx) {
    for(const [lang,messages] of Object.entries(notesLocaleDictionaries())){
      ctx.effect(()=>ctx.locale.register(panelId,lang,messages));
    }
    const t = ctx.locale.bind(panelId);
    const notebook = createNotebook(notesRequest,t);
    ctx.effect(() => () => notebook.dispose());
    const useLanguage = () => React.useSyncExternalStore(fn=>ctx.locale.subscribe(fn),()=>ctx.locale.getSnapshot()).active;
    // Local view handoff only; opening a captured note never mutates notebook data.
    const noteOpenListeners=new Set();let pendingCapturedNote=null;
    function openCapturedNote(note){pendingCapturedNote=note;ctx.layout.selectPanel(panelId);for(const notify of noteOpenListeners)notify();}
    const CaptureAction=makeCaptureAction(notebook,t,useLanguage,openCapturedNote);
    ctx.slots.inject('conversation.chat.text-interaction',()=>ctx.slots.register({name:'conversation.chat.text-interaction',key:'quote',priority:-1000,locale:'messageQuotes'},CaptureAction));
    function Page() {
      const locale = useLanguage();
      const state = React.useSyncExternalStore(notebook.subscribe, notebook.get);
      const [folderId,setFolder] = React.useState('all');
      const [selected,select] = React.useState(null);
      const [focusId,setFocus] = React.useState(null);
      const [query,setQuery] = React.useState('');
      const [pinnedCollapsed,setPinnedCollapsed]=React.useState(false);
      const [tagsCollapsed,setTagsCollapsed]=React.useState(false);
      const [pane,setPane] = React.useState('list');
      const [modal,setModal] = React.useState(null);
      const [name,setName] = React.useState('');
      const [message,setMessage] = React.useState('');
      const [active,setActive]=React.useState('list'), [theme,setTheme]=React.useState(loadNotesTheme);
      const [windowFocused,setWindowFocused]=React.useState(()=>document.hasFocus());
      const [menu,setMenu]=React.useState(null), [folded,setFolded]=React.useState(new Set()), [tagSort,setTagSort]=React.useState('name');
      const search=React.useRef(null),root=React.useRef(null),pendingFocus=React.useRef(null);
      const [undoId,setUndoId]=React.useState(null);
      const [paneWidths,setPaneWidths]=React.useState(loadNotePaneWidths),[resizing,setResizing]=React.useState(false);
      const widthsRef=React.useRef(paneWidths),paneIds=React.useId();
      function resizePane(kind,value,persist=false){
        const next={...widthsRef.current,[kind]:notePaneWidth(value,notePaneDefaults[kind])};
        widthsRef.current=next;setPaneWidths(next);if(persist)saveNotePaneWidths(next);
      }
      const paneResizer=kind=>h(NotePaneResize,{kind,width:paneWidths[kind],controls:paneIds+'-'+kind,label:t(kind==='folders'?'resizeFolders':'resizeList'),onChange:(value,persist)=>resizePane(kind,value,persist),onCommit:()=>saveNotePaneWidths(widthsRef.current),onDragging:setResizing});
      function announce(key,undo=null){setMessage(t(key));setUndoId(undo);}
      function focusAfter(selector,fallback){cancelAnimationFrame(pendingFocus.current);pendingFocus.current=requestAnimationFrame(()=>(root.current?.querySelector(selector)||(fallback&&root.current?.querySelector(fallback)))?.focus({preventScroll:true}));}
      React.useEffect(()=>()=>cancelAnimationFrame(pendingFocus.current),[]);
      React.useEffect(()=>{
        const open=()=>{const target=pendingCapturedNote;if(!target)return;if(notebook.get().ready)pendingCapturedNote=null;
          setFolder(target.folderId==='notes'?'all':target.folderId);setQuery('');select(target.id);setFocus(null);setPane('editor');setActive('editor');
          focusAfter('.notefold-body','.notefold-back');
        };
        noteOpenListeners.add(open);open();return()=>noteOpenListeners.delete(open);
      },[]);
      React.useEffect(()=>{if(pendingCapturedNote&&state.ready){const target=pendingCapturedNote;pendingCapturedNote=null;setFolder(target.folderId==='notes'?'all':target.folderId);setQuery('');select(target.id);setPane('editor');setActive('editor');}},[state.ready,state.notes]);
      const previewCache = React.useRef(new Map());
      React.useEffect(() => {
        notebook.act('list');
        const refresh = () => { setWindowFocused(true);if (!notebook.get().dirty) notebook.act('list'); };
        const blur = () => setWindowFocused(false);
        const leave = e => { if (notebook.get().dirty) { e.preventDefault(); e.returnValue=''; } };
        window.addEventListener('focus',refresh);window.addEventListener('blur',blur);window.addEventListener('beforeunload',leave);
        return () => {window.removeEventListener('focus',refresh);window.removeEventListener('blur',blur);window.removeEventListener('beforeunload',leave);if(notebook.get().dirty) notebook.save();};
      },[]);
      React.useEffect(()=>{if(!message) return; const id=setTimeout(()=>{setMessage('');setUndoId(null);},undoId?9000:3500); return()=>clearTimeout(id);},[message,undoId]);
      const folderName = id => id === 'notes' || id==='all' ? t('all') : state.folders.find(f=>f.id===id)?.name;
      const tag=folderId.startsWith('tag:')?folderId.slice(4):null;
      const folderLabel = tag?'#'+tag: folderId === 'all' || folderId === 'trash' ? t(folderId) : folderName(folderId);
      const inTrash = folderId === 'trash';
      const needle = query.trim().toLocaleLowerCase();
      const notes = React.useMemo(() => {
        const old = previewCache.current, next = new Map();
        const mapped = state.notes.map(n => {
          let entry = old.get(n.id);
          if (!entry || entry.body !== n.body || entry.title !== n.title) {const text=plainText(n.body);entry={body:n.body,title:n.title,text,tags:[...new Set([...confirmedTextTags(n.title),...confirmedBodyTags(n.body)])]};}
          next.set(n.id,entry); return {...n,preview:entry.text,tags:entry.tags};
        }); previewCache.current=next; return mapped;
      },[state.notes]);
      const tags=React.useMemo(()=>{const map=new Map();for(const n of notes)if(!n.deletedAt)for(const key of n.tags)map.set(key,(map.get(key)||0)+1);return map;},[notes]);
      const here=state.folders.find(f=>f.id===(folderId==='all'||tag||inTrash?'notes':folderId)),sortBy=effectiveNoteSort(here,state.folders);
      const filtered=React.useMemo(()=>scopeNotes(notes,folderId,query),[notes,folderId,query]);
      const groups=React.useMemo(()=>noteGroups(filtered,sortBy,here?.sortOrder==='asc',inTrash,new Date(),locale),[filtered,sortBy,here?.sortOrder,inTrash,locale]),visible=groups.flatMap(([,items])=>items);
      const note=visible.find(n=>n.id===selected) || ((tag||needle) && active==='editor' && notes.find(n=>n.id===selected && !!n.deletedAt===inTrash)) || visible[0];
      const rowDates=React.useMemo(()=>({today:new Intl.DateTimeFormat(locale,{hour:'2-digit',minute:'2-digit'}),other:new Intl.DateTimeFormat(locale,{month:'short',day:'numeric'})}),[locale]);
      const folderCounts=React.useMemo(()=>{const map=new Map([['all',0],['trash',0]]);for(const n of notes){const k=n.deletedAt?'trash':'all';map.set(k,map.get(k)+1);if(!n.deletedAt)map.set(n.folderId,(map.get(n.folderId)||0)+1);}return map;},[notes]);
      const count=id=>folderCounts.get(id)||0;
      const path=id=>id==='notes'?t('all'):folderPath(id,state.folders.filter(f=>f.id!=='notes'),folderName);
      function goFolder(id,focusList=true){if(focusList&&root.current?.clientWidth<=900)focusAfter('.notefold-list-title');setFolder(id==='notes'?'all':id);setQuery('');select(null);setFocus(null);setPane('list');setActive('folders');}
      function openMenu(e,kind,id,pointer=false){e.preventDefault();e.stopPropagation();const anchor=e.currentTarget,r=anchor.getBoundingClientRect();setMenu({kind,id,anchor,x:pointer&&e.clientX?e.clientX:r.left,y:pointer&&e.clientY?e.clientY:r.bottom,sub:''});setActive(kind==='folder'||kind==='tag'?'folders':anchor.closest('.notefold-detail')?'editor':'list');if(kind==='note'){select(id);setFocus(null);}}
      function showCopy(n){goFolder(n.folderId,false);select(n.id);setFocus(n.id);setActive('editor');setPane('editor');announce('copySaved');}
      async function createNote(target){
        const dest=typeof target==='string'?target:(here?.id||'notes');
        const res=await notebook.act('create',{folderId:dest,...(tag?{body:'#'+tag+' '}:{})});if(!res)return;
        if(inTrash||(!tag && folderId!=='all' && folderId!==dest))setFolder(dest==='notes'?'all':dest);
        setActive('editor');setQuery('');select(res.note.id);setFocus(res.note.id);setPane('editor');
      }
      function openDialog(kind, value='', id=null) {setName(value);setModal({kind,id});}
      function updateTagReferences(from,to=''){
        const replace=text=>text.replace(tagBody,(token,value)=>value.normalize('NFC')===from?(to?'#'+to:''):token);
        for(const n of notes){
          if(n.deletedAt||!n.tags.includes(from))continue;
          const template=document.createElement('template');template.innerHTML=n.body;
          const walker=document.createTreeWalker(template.content,NodeFilter.SHOW_TEXT);let node;
          while((node=walker.nextNode()))node.data=replace(node.data);
          const body=template.innerHTML,title=replace(n.title);
          if(body!==n.body||title!==n.title)notebook.edit(n.id,{body,title});
        }
      }
       async function submit(e) {
        e.preventDefault(); if (!modal) return;
        const {kind,id} = modal;
        if(kind==='renameTag') { if(!validTagInput(name))return;const value=name.trim().replace(/^[#＃]/,'').normalize('NFC');updateTagReferences(id,value);if(folderId==='tag:'+id)setFolder('tag:'+value);setModal(null);announce('tagRenameDone');return; }
         if(kind==='deleteTag') { updateTagReferences(id);if(folderId==='tag:'+id)goFolder('all'); setModal(null); announce('tagDeleted'); return; }
         if(kind==='tagSort') { setTagSort(id==='count'?'count':'name'); setModal(null); return; }
         if(kind==='addTag') {
          const value=name.trim().replace(/^[#＃]/,'').normalize('NFC');
          if(!value || noteTags('#'+value)[0]!==value)return;
          const n=notes.find(n=>n.id===id);if(!n)return;
          if(!n.tags.includes(value) && !await notebook.act('update',{id,body:n.body+'<p>#'+value+' </p>'}))return;
          setModal(null);announce('tagDone');return;
        }
        const args = {createFolder:{name:name.trim(),parentId:id},renameFolder:{id,name:name.trim()},removeFolder:{id,trashContents:!!nonempty},deletePermanently:{id}};
        const res = await notebook.act(kind,args[kind]);
        if (!res) return;
        setModal(null);
        if(kind==='renameFolder')announce('renameDone');
        if(kind==='createFolder'){setFolded(prev=>{const next=new Set(prev);next.delete(res.folder.parentId);return next;});goFolder(res.folder.id);}
        if(kind==='removeFolder'){goFolder('all');announce('removedFolder');}
        if(kind==='deletePermanently'){returnList();announce('erased');}
      }
      async function change(action,id,extra,feedback) {
        const res = await notebook.act(action,{id,...extra});
        if(res && feedback)announce(feedback,action==='trash'?id:null);
        if(res && (action==='trash'||action==='restore')){setPane('list');focusAfter('.notefold-row[aria-current]','.notefold-list-title');}
        if(res && extra?.pinned!==undefined)announce(extra.pinned?'pinnedDone':'unpinnedDone');
        if(res && extra?.folderId){goFolder(extra.folderId,false);select(id);setPane('editor');if(root.current?.clientWidth<=580)focusAfter('.notefold-back');}
      }
      function folderRow(id, label, icon, showCount=true) {
        return h('button',{key:id,type:'button',className:'notefold-folder',title:label,'aria-label':!showCount?`${label} · ${count(id)} ${notesCountWord(locale,count(id),t)}`:undefined,'aria-current':folderId===id?'location':undefined,onClick:()=>goFolder(id),onContextMenu:e=>{if(!['trash','notes'].includes(id))openMenu(e,'folder',id,true);},onKeyDown:e=>{if(!['trash','notes'].includes(id)&&(e.key==='ContextMenu'||e.shiftKey&&e.key==='F10'))openMenu(e,'folder',id);}},h(Glyph,{name:icon}),h('span',null,label),showCount&&h('small',null,count(id)));
      }
      function renderGroup(label, items) {
        if (!items.length) return null;
        const isPinned=label==='pinned';
        return h('section',{key:label,className:'notefold-group'},h('h3',null,t(label),isPinned&&iconButton(t(pinnedCollapsed?'expandPinned':'collapsePinned'),pinnedCollapsed?'chevronRight':'chevron',()=>setPinnedCollapsed(value=>!value),{className:'notefold-icon notefold-disclosure-toggle','data-notefold-tip':undefined,'aria-expanded':!pinnedCollapsed,'aria-controls':paneIds+'-pinned'})),h('div',{id:isPinned?paneIds+'-pinned':undefined,className:isPinned?'notefold-disclosure-content':undefined,'data-collapsed':isPinned?String(pinnedCollapsed):undefined,'aria-hidden':isPinned&&pinnedCollapsed?true:undefined,inert:isPinned&&pinnedCollapsed?true:undefined},h('div',{className:isPinned?'notefold-disclosure-inner':undefined},items.map(n=>{
          const title=n.title.trim()||t('untitled'),stamp=noteStamp(n,sortBy);
          const activate=()=>{select(n.id);setActive('list');setFocus(null);setPane('editor');if(root.current?.clientWidth<=580)focusAfter('.notefold-back');};
          return h('div',{className:'notefold-note-line',key:n.id},h('button',{type:'button',className:'notefold-row','data-note-id':n.id,'aria-current':n.id===note?.id?'true':undefined,onContextMenu:e=>openMenu(e,'note',n.id,true),onKeyDown:e=>{
            if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10'))return openMenu(e,'note',n.id);
            if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();const rows=[...root.current.querySelectorAll('.notefold-row')].filter(row=>!row.closest('[hidden],[inert]')),idx=rows.indexOf(e.currentTarget),to=e.key==='Home'?0:e.key==='End'?rows.length-1:Math.max(0,Math.min(rows.length-1,idx+(e.key==='ArrowDown'?1:-1)));rows[to]?.focus();select(rows[to]?.dataset.noteId);setFocus(null);}
          },onClick:activate},h('span',{className:'notefold-row-title'},h('strong',null,title),h('time',{dateTime:stamp},rowDates[new Date(stamp).toDateString()===new Date().toDateString()?'today':'other'].format(new Date(stamp)))),h('span',{className:'notefold-preview'},n.preview||t('noBody')),
          (folderId==='all'||tag||inTrash)&&n.folderId!=='notes'&&h('small',{className:'notefold-row-path'},h(Glyph,{name:'folders',size:12}),folderName(n.folderId))));
        }))));
      }
      function showError() {
        const error = state.problem;
        if (!error) return null;
        const copy = error.draftId && ['conflict','not_found','in_trash'].includes(error.code);
        return h('div',{className:'notefold-error',role:'alert'},h('span',null,copy?t('conflict'):error.draftId?`${t('draftError')} · ${notesErrorText(error.code,t)}`:notesErrorText(error.code,t)),
          error.draftId && h('button',{type:'button',onClick:async()=>{const result=await notebook.saveCopy();if(result){showCopy(result.note);}}},t('copy')),
          !modal && !copy && h('button',{type:'button',onClick:()=>error.draftId?notebook.save():notebook.act('list')},t(error.draftId?'retrySave':'refresh')));
      }
      const newButton=()=>h('button',{type:'button',className:'notefold-compose','data-notefold-tip':t('add'),'aria-label':t('add'),onClick:createNote,disabled:state.busy||!state.ready},h(Glyph,{name:'compose',size:18}));
      function returnList(){setPane('list');setActive('list');focusAfter('.notefold-row[aria-current]','.notefold-list-title');}
      const folderHeader=h('div',{className:'notefold-heading notefold-brand','data-window-drag':true},h('strong',null,t('folders')),iconButton(t('back'),'menu',returnList,{className:'notefold-icon notefold-folders-toggle'}),iconButton(t('conversation'),'close',()=>ctx.layout.selectPanel(null),{className:'notefold-icon notefold-exit'}));
      const modalLabel = {createFolder:'addFolder',renameFolder:'rename',removeFolder:'removeTree',deletePermanently:'erase',addTag:'tagAdd',renameTag:'renameTag',deleteTag:'deleteTag',tagSort:'tagSort'};
      const impact=modal?.kind==='removeFolder'?subtreeSummary(modal.id,state.folders,notes):null;
      const nonempty=impact && (impact.children||impact.live||impact.trashed);
      const namesFolder = modal && ['createFolder','renameFolder','renameTag'].includes(modal.kind);
      return h('main',{ref:root,className:'notefold-app','data-notefold-plugin':'production',style:{'--notefold-folders-width':paneWidths.folders+'px','--notefold-list-width':paneWidths.list+'px'},'data-resizing':resizing?'true':undefined,'data-window-focused':String(windowFocused),'data-pane':pane,'data-active-pane':active,'data-theme-preset':theme,'aria-label':t('name'),onKeyDown:e=>{
        if (e.isComposing || e.nativeEvent?.isComposing || modal || menu || !(e.metaKey||e.ctrlKey) || e.altKey) return;
        if(e.key.toLowerCase()==='f') {e.preventDefault();setPane('list');requestAnimationFrame(()=>search.current?.focus());}
        if(e.key.toLowerCase()==='n'&&!e.shiftKey && !state.busy && state.ready){e.preventDefault();createNote();}
        if(e.key.toLowerCase()==='s'){e.preventDefault();notebook.save();}
      }},h('style',null,panelCss+'\n'+notesOverlayCss),h(NotesTooltipLayer,{root}), !modal && showError(),h('div',{className:'notefold-columns'},
        h('aside',{id:paneIds+'-folders',className:'notefold-folders',onFocus:()=>setActive('folders')},paneResizer('folders'),folderHeader,h('div',{className:'notefold-scroll notefold-folders-body'},h('h3',null,t('local')),folderRow('all',t('all'),'all'),folderTree({folders:state.folders,folded,setFolded,folderRow,folderName,t,openMenu,count}),folderRow('trash',t('trash'),'trash'),h('section',{className:'notefold-tags'},h('h3',null,t('tags'),iconButton(t(tagsCollapsed?'expandTags':'collapseTags'),tagsCollapsed?'chevronRight':'chevron',()=>setTagsCollapsed(value=>!value),{className:'notefold-icon notefold-disclosure-toggle','data-notefold-tip':undefined,'aria-expanded':!tagsCollapsed,'aria-controls':paneIds+'-tags'})),h('div',{id:paneIds+'-tags',className:'notefold-disclosure-content','data-collapsed':String(tagsCollapsed),'aria-hidden':tagsCollapsed?true:undefined,inert:tagsCollapsed?true:undefined},h('div',{className:'notefold-disclosure-inner'},[...tags].sort((a,b)=>tagSort==='count'?(b[1]-a[1]||a[0].localeCompare(b[0],locale)):a[0].localeCompare(b[0],locale)).map(([key,num])=>h('button',{type:'button',key,className:'notefold-folder','aria-current':tag===key?'location':undefined,onContextMenu:e=>openMenu(e,'tag',key,true),onKeyDown:e=>{if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10'))openMenu(e,'tag',key);},onClick:()=>goFolder('tag:'+key)},h('b',null,'#'),h('span',null,key),h('small',null,num))),!tags.size&&h('p',{className:'notefold-hint'},t('tagHint')))))),
          h('div',{className:'notefold-foot'},h('button',{type:'button',disabled:!state.ready,onClick:()=>openDialog('createFolder')},h(Glyph,{name:'plus',size:16}),t('addFolder')),h(ThemeControl,{t,theme,setTheme}))),
        h('section',{id:paneIds+'-list',className:'notefold-list',onFocus:()=>setActive('list'),'aria-label':t('list')},paneResizer('list'),h('div',{className:'notefold-list-head'},h('div',{className:'notefold-heading','data-window-drag':true},iconButton(t('toggleFolders'),'menu',()=>{setPane('folders');focusAfter('.notefold-folder[aria-current]','.notefold-folder');},{className:'notefold-icon notefold-folders-toggle'}),h('div',{className:'notefold-title-block'},h('h2',{className:'notefold-list-title',tabIndex:-1,title:folderLabel},folderLabel)),newButton()),
           h('div',{className:'notefold-search'},h(Glyph,{name:'search',size:16}),h('input',{ref:search,type:'search',value:query,placeholder:t('scopeSearch'),'aria-label':t('scopeSearch')+' · '+folderLabel,onChange:e=>setQuery(e.target.value)}),query && iconButton(t('clear'),'close',()=>{setQuery('');search.current?.focus();}))),
           h('div',{className:'notefold-scroll notefold-list-body'},groups.map(([key,items])=>renderGroup(key,items)),!visible.length&&h('div',{className:'notefold-empty-list'},h(Glyph,{name:needle?'search':inTrash?'trash':'book',size:26}),h('strong',null,t(!state.ready?(state.problem?'unavailable':'loading'):needle?'noHits':inTrash?'emptyTrash':'empty')),state.ready&&h('p',null,t(needle?'searchHint':inTrash?'trashHint':'emptyFolderHint')),state.ready&&!inTrash&&!needle&&h('button',{className:'notefold-primary',onClick:createNote,disabled:state.busy},t('add')),needle&&h('button',{className:'notefold-primary',onClick:()=>{setQuery('');search.current?.focus();}},t('clearFilter')))),
           h('div',{className:'notefold-foot notefold-list-foot-removed'},h('small',null,''),here&&h('small',null,t(sortBy)+' · '+t(here.sortOrder||'desc')))),
         h('section',{className:'notefold-detail',onFocus:()=>{setActive('editor');if(note)select(note.id);}},!note&&h('header',{className:'notefold-toolbar','data-window-drag':true},iconButton(t('back'),'menu',returnList,{className:'notefold-icon notefold-back'}),h('span',{className:'notefold-crumb'},folderLabel)),
           note ? h(Editor,{key:note.id,note,locale,t,focusTitle:focusId===note.id,onChange:patch=>notebook.edit(note.id,patch),
              headerBefore:h(React.Fragment,null,iconButton(t('back'),'menu',returnList,{className:'notefold-icon notefold-back'}),h('span',{className:'notefold-crumb',title:path(note.folderId)},h(Glyph,{name:'folders',size:16}),h('span',null,path(note.folderId)))),tags:[...tags.keys()],
              headerAfter:h(React.Fragment,null,h('span',{className:'notefold-status',role:'status',tabIndex:0,'data-state':state.problem?.draftId?'error':state.dirty?'saving':'saved','aria-label':t(state.problem?.draftId?'unsaved':state.dirty?'saving':'saved'),title:t(state.problem?.draftId?'unsaved':state.dirty?'saving':'saved')},h(Glyph,{name:state.problem?.draftId?'errorCircle':state.dirty?'savingCircle':'checkCircle',size:18}),h('span',{className:'notefold-save-hint',role:'tooltip'},t(state.problem?.draftId?'unsaved':state.dirty?'saving':'saved'))),iconButton(t('noteActions'),'more',e=>openMenu(e,'note',note.id),{'aria-haspopup':'menu'}))
            }) : h('div',{className:'notefold-blank'},h('span',{className:'notefold-page-symbol','aria-hidden':true},h(Glyph,{name:'book',size:34})),h('h2',null,t(state.ready?'choose':'localOnly')))
        )),message&&h('div',{className:'notefold-toast'},h('span',{role:'status'},message),undoId&&h('button',{type:'button',disabled:state.busy,onClick:async()=>{const res=await notebook.act('restore',{id:undoId});if(res)announce('restored');}},t('undo')),iconButton(t('clearNotice'),'close',()=>{setMessage('');setUndoId(null);})),menu&&h(ActionMenu,{menu,entries:libraryMenu({menu,setMenu,folders:state.folders,notes,t,openDialog,notebook,change,path,createNote,showCopy,setTagSort}),getSubEntries:sub=>libraryMenu({menu:{...menu,sub},setMenu,folders:state.folders,notes,t,openDialog,notebook,change,path,createNote,showCopy,setTagSort}).filter(entry=>!entry[2]?.back),label:(menu.kind==='folder'?folderName(menu.id):menu.kind==='tag'?'#'+menu.id:notes.find(n=>n.id===menu.id)?.title)||t(menu.kind==='folder'?'folders':menu.kind==='tag'?'tags':'untitled'),close:()=>setMenu(null)}),modal && h(Dialog,{title:t(modalLabel[modal.kind])+(modal.kind==='removeFolder'?' · '+path(modal.id):''),close:()=>setModal(null)},h('form',{onSubmit:submit},modal.kind==='createFolder'&&h('p',{className:'notefold-hint'},modal.id&&path(modal.id).split(' › ').length>=5?t('peerHint'):t('childHint')+' · '+(path(modal.id)||t('rootFolder'))),namesFolder||modal.kind==='addTag'?h('label',null,t(namesFolder?(modal.kind==='renameTag'?'tagName':'folderName'):'tagName'),h('input',{autoFocus:true,required:true,maxLength:80,value:name,onChange:e=>setName(e.target.value)})):h('p',null,t(modal.kind==='deleteTag'?'tagDeletePrompt':impact?(nonempty?'treePrompt':'removePrompt'):'erasePrompt')),
           !!nonempty&&h('ul',null,...[['subfolders',impact.children],['liveNotes',impact.live],['trashedNotes',impact.trashed]].filter(([,n])=>n).map(([k,n])=>h('li',{key:k},t(k)+' · '+n))),
          ['addTag','renameTag'].includes(modal.kind)&&name&&!validTagInput(name)&&h('p',{className:'notefold-hint',role:'status'},t('tagInvalid')),showError(),h('div',{className:'notefold-dialog-actions'},h('button',{type:'button',onClick:()=>setModal(null)},t('cancel')),h('button',{className:namesFolder||modal.kind==='addTag'?'notefold-primary':'notefold-destructive',type:'submit',disabled:state.busy||(namesFolder&&!name.trim())||(['addTag','renameTag'].includes(modal.kind) && !validTagInput(name))},t(modal.kind==='addTag'?'tagAdd':modal.kind==='renameTag'?'save':modal.kind==='deleteTag'?'delete':namesFolder?(modal.kind==='createFolder'?'create':'save'):'confirm'))))));
    }
    function Entry({size=20}) {return h(Glyph,{name:'book',size});}
    function Launch({view}) {useLanguage();return view==='page'?h('button',{type:'button',onClick:()=>ctx.layout.selectPanel(panelId),style:{padding:'8px 14px',borderRadius:8,cursor:'pointer',color:'var(--dsw-alias-label-primary)',background:'var(--dsw-alias-bg-layer-1)',border:'1px solid var(--dsw-alias-border-l1)'}},t('open')):null;}
    for (const [options,component] of [[{name:'main',key:panelId},Page],[{name:'sidebar.panellist',id:panelId,order:26,label:()=>t('name')},Entry],[{name:'plugins.bundle.config',key:'@local/notefold'},Launch]]) {
      ctx.slots.inject(options.name,()=>ctx.slots.register(options,component));
    }
  }
};
