// Register menu-only vocabulary alongside the other library strings before Page mounts.
Object.assign(libraryWords.en,{menuCreate:'Create',menuOrganize:'Organize',menuDanger:'Delete',menuField:'Date',menuDirection:'Order'});
Object.assign(libraryWords.zh,{menuCreate:'新建',menuOrganize:'整理',menuDanger:'删除操作',menuField:'日期字段',menuDirection:'排列顺序'});

function folderTree({folders,parent=null,depth=0,folded,setFolded,folderRow,folderName,count,t,openMenu}) {
  return folders.filter(f=>f.id!=='notes'&&((f.parentId==='notes'?null:f.parentId)??null)===parent).map(f=>{
    const children=folders.some(c=>c.parentId===f.id), closed=folded.has(f.id), custom=f.id!=='notes', name=folderName(f.id);
    // Actions share the visual count slot; Tab still reaches the actions button.
    const quantity=count(f.id);
    return h(React.Fragment,{key:f.id},h('div',{className:'notefold-branch',style:{'--depth':depth}},
      children?h('button',{type:'button',className:'notefold-disclose','aria-label':t(closed?'expand':'collapse')+' · '+name,'aria-expanded':!closed,onClick:()=>setFolded(prev=>{const next=new Set(prev);if(next.has(f.id))next.delete(f.id);else next.add(f.id);return next;})},h(Glyph,{name:closed?'chevronRight':'chevron',size:14})):h('span',{className:'notefold-disclose notefold-disclose-placeholder','aria-hidden':true}),
      folderRow(f.id,name,'folders',false),
      custom&&iconButton(t('more')+' · '+name,'more',e=>openMenu(e,'folder',f.id),{className:'notefold-dots','aria-haspopup':'menu',onKeyDown:e=>{if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10'))openMenu(e,'folder',f.id);}}),
      h('small',{className:'notefold-branch-count','aria-hidden':true,title:String(quantity)},quantity)),
      children&&!closed&&folderTree({folders,parent:f.id,depth:depth+1,folded,setFolded,folderRow,folderName,count,t,openMenu}));
  });
}

function libraryMenu({menu,setMenu,folders,notes,t,openDialog,notebook,change,path,createNote,showCopy,setTagSort}) {
  const {kind,id,sub}=menu;
  const item=(key,action,icon,group,flags={})=>[t(key),action,{key,icon,group:group&&t(group),...flags}];
  const step=key=>()=>setMenu({...menu,sub:key,subLabel:key?t(key):''});
  const back=item('menuBack',step(''),'back',null,{back:true});
  if(kind==='tag') {
    const tag=id;
    if(sub==='sort') return [back,item('sortByName',()=>setTagSort('name'),'sort','menuField'),item('sortByCount',()=>setTagSort('count'),'sort','menuField')];
    return [item('renameTag',()=>openDialog('renameTag',tag,tag),'compose','menuOrganize'),item('deleteTag',()=>openDialog('deleteTag','',tag),'trash','menuDanger',{danger:true}),item('tagSort',step('sort'),'sort','menuOrganize',{sub:'sort'})];
  }
  if(kind==='folder') {
    const global=id==='all';const f=folders.find(f=>f.id===(global?'notes':id)); if(!f)return [];
    if(sub==='sort') {
      const current={sortBy:f.sortBy||'default',sortOrder:f.sortOrder||'desc'};
      const defaultField=effectiveNoteSort(global?{sortBy:'updatedAt'}:undefined,folders);
      return [...['default','updatedAt','createdAt','title'].map(value=>[
        value==='default'?t('sortDefault').replace('{field}',t(defaultField==='title'?'sortTitle':defaultField)):t(value==='title'?'sortTitle':value),
        ()=>notebook.act('setFolderSort',{id:f.id,...current,sortBy:value}),
        {key:value,group:'field',checked:current.sortBy===value}]),
        ...['asc','desc'].map(value=>item(value,()=>notebook.act('setFolderSort',{id:f.id,...current,sortOrder:value}),null,null,{group:'direction',checked:current.sortOrder===value}))];
    }
    if(global)return [item('addFolder',()=>openDialog('createFolder'),'plus',null),item('sort',step('sort'),'sort',null,{sub:'sort'})];
    return [item('addFolder',()=>openDialog('createFolder','',id),'plus','menuCreate'),
      item('rename',()=>openDialog('renameFolder',f.name,id),'compose','menuOrganize'),
      item('sort',step('sort'),'sort','menuOrganize',{sub:'sort'}),
      item('removeTree',()=>openDialog('removeFolder','',id),'trash','menuDanger',{danger:true})];
  }
  const n=notes.find(n=>n.id===id); if(!n)return [];
  if(n.deletedAt)return [item('restore',()=>change('restore',id,null,'restored'),'restore','menuOrganize'),
    item('erase',()=>openDialog('deletePermanently','',id),'trash','menuDanger',{danger:true})];
  if(sub==='move')return [back,...folders.map(f=>[path(f.id),()=>change('update',id,{folderId:f.id},'moveDone'),{key:f.id,group:t('folders'),icon:'folders',checked:n.folderId===f.id,disabled:n.folderId===f.id}])];
  return [item('add',()=>createNote(n.folderId),'compose','menuCreate'),
    item('duplicate',async()=>{const res=await notebook.act('create',{folderId:n.folderId,title:(n.title||t('untitled')).slice(0,240)+t('copySuffix'),body:n.body});if(res)showCopy(res.note);},'all','menuCreate'),
    item(n.pinned?'unpin':'pin',()=>change('update',id,{pinned:!n.pinned}),'pin','menuOrganize'),
    item('tagAdd',()=>openDialog('addTag','',id),'tag','menuOrganize'),
    item('move',step('move'),'move','menuOrganize',{sub:'move'}),
    item('discard',()=>change('trash',id,null,'moved'),'trash','menuDanger',{danger:true})];
}
