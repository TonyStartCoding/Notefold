// Tags are a derived index of visible text, never a second copy of note metadata.
const tagBody = /[#＃]([\p{L}\p{M}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200d_\-]+)/gu;
function noteTags(text) {
  return [...new Set(Array.from(text.normalize('NFC').matchAll(tagBody), m => m[1]))];
}
// Only an actual horizontal space confirms a tag. BRs, block boundaries,
// tabs and the end of saved content leave the token pending.
function tagSpaceConfirmed(suffix){return /^[ \u00a0\u3000]/.test(String(suffix??''));}
function confirmedTextTags(text){
  const value=String(text??'').normalize('NFC');
  return [...new Set(Array.from(value.matchAll(tagBody),match=>tagSpaceConfirmed(value.slice(match.index+match[0].length))?match[1]:null).filter(Boolean))];
}
function validTagInput(raw) {
  const value=raw.trim().replace(/^[#＃]/,'').normalize('NFC');
  return !!value && noteTags('#'+value)[0]===value;
}
function folderPath(id, folders, label) {
  const parts = [], seen = new Set();
  for (let f=folders.find(x=>x.id===id); f && !seen.has(f.id); f=folders.find(x=>x.id===f.parentId)) {
    seen.add(f.id); parts.unshift(label(f.id));
  }
  return parts.join(' › ');
}
function subtreeSummary(id, folders, notes) {
  const ids=new Set([id]);
  for(const parent of ids)for(const f of folders)if(f.parentId===parent)ids.add(f.id);
  let live=0,trashed=0;for(const n of notes)if(ids.has(n.folderId)){if(n.deletedAt)trashed++;else live++;}
  return {children:ids.size-1,live,trashed};
}
function scopeNotes(notes,scope,query='') {
  const needle=query.trim().toLocaleLowerCase();
  return notes.filter(n=>{
    if(Boolean(n.deletedAt)!==(scope==='trash'))return false;
    if(scope.startsWith('tag:')){if(!n.tags.includes(scope.slice(4)))return false;}
    else if(scope!=='all' && scope!=='trash' && n.folderId!==scope)return false;
    return !needle || `${n.title} ${n.preview}`.toLocaleLowerCase().includes(needle);
  });
}
function noteStamp(n, by) { return (by==='createdAt' && n.createdAt) || n.updatedAt; }
function effectiveNoteSort(folder,folders){
  const global=folders.find(f=>f.id==='notes');
  const field=folder?.sortBy;
  return field&&field!=='default'?field:global?.sortBy&&global.sortBy!=='default'?global.sortBy:'updatedAt';
}
function noteGroups(items, sortBy, ascending, trash, now=new Date(),locale) {
  if(sortBy==='title'){
    const collator=new Intl.Collator(locale,{numeric:true,sensitivity:'base'}),groups={pinned:[],recent:[]};
    for(const n of [...items].sort((a,b)=>(ascending?1:-1)*collator.compare(a.title||'',b.title||'')||a.id.localeCompare(b.id)))groups[n.pinned&&!trash?'pinned':'recent'].push(n);
    return Object.entries(groups);
  }
  const day=new Date(now); day.setHours(0,0,0,0); const yesterday=new Date(day); yesterday.setDate(day.getDate()-1);
  const groups={pinned:[],today:[],yesterday:[],earlier:[]};
  for(const n of [...items].sort((a,b)=>(ascending?1:-1)*(Date.parse(noteStamp(a,sortBy))-Date.parse(noteStamp(b,sortBy))) || a.id.localeCompare(b.id))) {
    const d=new Date(noteStamp(n,sortBy)); groups[n.pinned&&!trash?'pinned':d>=day?'today':d>=yesterday?'yesterday':'earlier'].push(n);
  }
  return (ascending?['pinned','earlier','yesterday','today']:['pinned','today','yesterday','earlier']).map(key=>[key,groups[key]]);
}
const libraryWords={
  zh:{subfolders:'子文件夹',liveNotes:'将移到最近删除的笔记',trashedNotes:'已在最近删除的笔记',tags:'标签',tagHint:'输入 #标签 后按空格确认，例如 #灵感 或 #🌱；未按空格时仍是待确认文字。',tagAdd:'添加标签',tagName:'标签内容',tagInvalid:'请输入一个连续的标签，例如 灵感、2026 或 🌱。',duplicate:'制作副本',more:'更多操作',sort:'排序方式',updatedAt:'编辑日期',createdAt:'创建日期',desc:'降序',asc:'升序',removeTree:'删除文件夹',treePrompt:'文件夹及其子文件夹将被删除，其中的笔记会移到「最近删除」。恢复后可在「全部备忘录」查看。',expand:'展开',collapse:'收起',peerHint:'已到第五级，新文件夹将与此文件夹同级。',childHint:'新建位置',rootFolder:'在我的设备上',menuBack:'返回菜单',noteActions:'备忘录操作',renameTag:'重命名标签',deleteTag:'删除标签',tagSort:'标签排序',sortByName:'按名称',sortByCount:'按数量',tagDeletePrompt:'将从所有笔记中删除此标签。',tagRenameDone:'标签已重命名',tagDeleted:'标签已删除'}, 
  en:{subfolders:'Subfolders',liveNotes:'Notes to move to Recently deleted',trashedNotes:'Notes already in Recently deleted',tags:'Tags',tagHint:'Type #ideas or #🌱, then press Space to confirm the tag.',tagAdd:'Add tag',tagName:'Tag name',tagInvalid:'Enter one tag, such as ideas, 2026 or 🌱.',duplicate:'Duplicate note',more:'More actions',sort:'Sort by',updatedAt:'Date edited',createdAt:'Date created',desc:'Descending',asc:'Ascending',removeTree:'Delete folder',treePrompt:'This deletes the folder and its subfolders. Their notes move to Recently deleted, where you can restore them to All notes.',expand:'Expand',collapse:'Collapse',peerHint:'Folders can be nested up to five levels. The new folder will be created at the same level as this one.',childHint:'New folder location',rootFolder:'On this device',menuBack:'Back to menu',noteActions:'Note actions',renameTag:'Rename tag',deleteTag:'Delete tag',tagSort:'Sort tags',sortByName:'By name',sortByCount:'By count',tagDeletePrompt:'This removes the tag text from all active notes. The notes themselves are kept.',tagRenameDone:'Tag renamed',tagDeleted:'Tag deleted'}
};

// Preserve explicit spaces and paragraph boundaries; the final unfinished token
// is not a created tag until it is followed by an actual space.
function confirmedBodyTags(html){
  const template=document.createElement('template');template.innerHTML=html;
  let text='';
  function walk(node){
    if(node.nodeType===3){text+=node.data;return;}
    if(node.nodeName==='BR'){text+='\n';return;}
    const block=/^(P|DIV|LI|H[1-6]|BLOCKQUOTE)$/.test(node.nodeName);
    if(block&&text&&!/\n$/.test(text))text+='\n';
    for(const child of node.childNodes)walk(child);
    if(block)text+='\n';
  }
  walk(template.content);return confirmedTextTags(text);
}

Object.assign(libraryWords.zh,{sortDefault:'默认（{field}）',sortTitle:'标题'});
Object.assign(libraryWords.en,{sortDefault:'Default ({field})',sortTitle:'Title'});
