// Only mounted for selections already admitted by the built-in Quote interaction.
const captureWords={zh:{capture:'添加至备忘录',captureList:'选择 Notefold 中的笔记',captureFilter:'搜索备忘录',captureLoading:'正在读取备忘录…',captureEmpty:'备忘录库是空的。',captureNoMatch:'未找到匹配的笔记',captureNew:'将选文存为新笔记',captureTitle:'来自对话的备忘录',captureSaving:'正在保存选文…',captureRich:'保留列表与基础格式',capturePlain:'将以纯文本保存（格式未能安全保留）',captureSaved:'已保存至',captureDraftError:'当前编辑未能保存，选文暂未添加。请重试。',captureConflict:'当前编辑与其他修改冲突，选文暂未添加。请先到备忘录处理冲突。',captureReadError:'无法读取笔记列表。',captureWriteError:'保存未确认，请先到备忘录库核对。',captureGone:'这条笔记已删除或移入最近删除，请重新选择。',captureLong:'选文或目标笔记超出容量限制，请缩短选文或另选笔记。',captureInvalid:'当前插件未接受此选文格式。请重启DSH加载更新后重新选择。',captureClose:'关闭'},en:{capture:'Add to Notes',captureList:'Choose a note in Notefold',captureFilter:'Search notes',captureLoading:'Loading notes…',captureEmpty:'No notes yet.',captureNoMatch:'No matching notes',captureNew:'Save selection as a new note',captureTitle:'Note from conversation',captureSaving:'Saving selection…',captureRich:'Keep lists and text formatting',capturePlain:'Formatting unavailable. Save as plain text.',captureSaved:'Saved to',captureDraftError:'The current edits could not be saved, so the selection was not added. Retry.',captureConflict:'The current edits conflict with another change, so the selection was not added. Resolve it in Notes first.',captureReadError:'Could not load the note list.',captureWriteError:'Couldn’t confirm the save. Check Notes before trying again to avoid duplicates.',captureGone:'This note was deleted or moved to Recently deleted. Choose another note.',captureLong:'The selection or note exceeds the size limit. Shorten it or choose another note.',captureInvalid:'This selection format was not accepted. Restart DSH to load the update, then select again.',captureClose:'Close'}};
function captureBody(text){return '<p>'+text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r\n?|\n/g,'<br>')+'</p>';}
function captureTargets(items,query){const needle=query.trim().toLocaleLowerCase();return needle?items.filter(n=>`${n.title} ${n.path}`.toLocaleLowerCase().includes(needle)):items;}
function captureTitle(text,fallback){const first=text.trim().split(/\r\n?|\n/)[0].trim();return first&&Array.from(first).length<=40&&!/[。！？.!?]$/.test(first)?first:fallback;}
const captureCss=`.notefold-capture{display:flex;flex-direction:column;max-width:100%;box-sizing:border-box;overflow:hidden;border-radius:12px;background:var(--notefold-overlay-surface,var(--dsw-alias-bg-overlay));color:var(--notefold-overlay-ink,var(--dsw-alias-label-primary));border:1px solid var(--notefold-overlay-border,var(--dsw-alias-border-l3));box-shadow:var(--notefold-overlay-shadow,var(--dsw-elevation-panel));font:var(--dsw-font-xs-13);user-select:none}.notefold-capture *{box-sizing:border-box}.notefold-capture .notefold-actions{display:flex;align-items:stretch}.notefold-capture button{border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:6px 10px;text-align:start}.notefold-capture button:disabled{opacity:.6;cursor:default}.notefold-capture button:focus-visible,.notefold-capture input:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}.notefold-capture button:not(:disabled):hover{background:var(--notefold-overlay-hover,var(--dsw-alias-button-floating-hover))}.notefold-actions button+button{border-inline-start:1px solid var(--notefold-overlay-border,var(--dsw-alias-border-l1))}.notefold-picker{width:min(275px,78vw);max-width:100%;padding:6px;display:flex;flex-direction:column;gap:4px}.notefold-header{display:flex;align-items:center;justify-content:space-between;padding-inline-start:5px}.notefold-header button{font-size:18px;line-height:1}.notefold-picker input{min-width:0;width:100%;background:var(--notefold-overlay-field,var(--dsw-alias-bg-base));color:inherit;border:1px solid var(--notefold-overlay-border,var(--dsw-alias-border-l2));border-radius:6px;padding:7px;font:inherit}.notefold-items{max-height:min(190px,30vh);overflow:auto;overscroll-behavior:contain}.notefold-items button{width:100%;display:flex;flex-direction:column;gap:2px;border-radius:5px}.notefold-items span,.notefold-items small{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.notefold-items small,.notefold-state{color:var(--notefold-overlay-muted,var(--dsw-alias-label-secondary))}.notefold-state{padding:5px 6px;margin:0}.notefold-picker .notefold-new{border-top:1px solid var(--notefold-overlay-border,var(--dsw-alias-border-l1));font-weight:600}`;
// A chat surface can unmount on Escape, blur, or outside click. Reopening it
// while the same save is in flight must not enqueue another append.
function makeCaptureWrites(notebook){const pending=new Map();return (session,id,selection,name)=>{
  const text=typeof selection==='string'?selection:selection.text;
  const rich=typeof selection==='object'&&selection.rich===true;
  const body=rich?selection.body:captureBody(text);
  const key=JSON.stringify([session,id,text,body]);if(pending.has(key))return pending.get(key);
  const action=id?(rich?'appendFragment':'appendText'):'create';
  const args=id?(rich?{id,body}:{id,text}):{title:name,body,folderId:'notes'};
  const job=notebook.act(action,args).finally(()=>pending.delete(key));
  pending.set(key,job);return job;
};}
function makeCaptureAction(notebook,t,useLanguage,openNote){
  const write=makeCaptureWrites(notebook);
  return function CaptureAction({dismiss,clearSelection,readText,inputActions,useSession,sessionId,t:quoteT}){
    const locale=useLanguage();
    const enabled=useSession(s=>!s.removed && (s.subagent===null || s.subagent.address.mode==='continuable'));
    const [stage,set]=React.useState('actions'),[targets,items]=React.useState([]),[query,filter]=React.useState(''),[feedback,say]=React.useState(''),[savedNote,setSavedNote]=React.useState(null);
    const alive=React.useRef(false),text=React.useRef(''),selection=React.useRef(null),target=React.useRef(null),locked=React.useRef(false),search=React.useRef(null),closeBtn=React.useRef(null);
    React.useEffect(()=>{alive.current=true;return()=>{alive.current=false;text.current='';selection.current=null;};},[]);
    React.useEffect(()=>{if(!enabled)dismiss();},[enabled,dismiss]);
    React.useLayoutEffect(()=>{if(stage==='choose')search.current?.focus({preventScroll:true});else if(stage!=='actions')closeBtn.current?.focus({preventScroll:true});},[stage]);
    async function load(){
      set('loading');say('');try{const res=await notesRequest({action:'listTargets'});if(!alive.current)return;
        const labels=new Map(res.folders.map(f=>[f.id,f.id==='notes'?t('all'):f.name]));
        const counts=new Map(),key=n=>JSON.stringify([n.folderId,n.title.trim()]);for(const n of res.targets)counts.set(key(n),(counts.get(key(n))||0)+1);
        const dates=new Intl.DateTimeFormat(locale,{dateStyle:'short',timeStyle:'short'});
        items(res.targets.map(n=>({...n,path:folderPath(n.folderId,res.folders,id=>labels.get(id)),detail:counts.get(key(n))>1?' · '+dates.format(new Date(n.updatedAt))+' · '+n.id.slice(-4):''})));set('choose');
      }catch{if(alive.current)set('loadError');}
    }
    function open(){const selected=readText();if(!selected?.trim()){dismiss();return;}
      // Snapshot only the admitted live selection before the picker takes focus.
      text.current=selected;
      try{selection.current=captureRichSelection(selected);}catch{selection.current={text:selected,body:captureBody(selected),rich:false};}
      void load();}
    async function append(n){if(locked.current || !text.current)return;locked.current=true;target.current=n;const raw=text.current;
      set('saving');say('');const name=n?(n.title.trim()||t('untitled')):captureTitle(raw,t('captureTitle'));
      try{const result=await write(sessionId,n?.id||null,selection.current||raw,name);
        if(!alive.current)return;
        if(!result){const problem=notebook.get().problem;if(problem?.draftId){set(['conflict','not_found','in_trash'].includes(problem.code)?'draftConflict':'draftError');return;}const code=problem?.code;
          if(['in_trash','not_found','limit','invalid'].includes(code)){if(code==='in_trash'||code==='not_found')items(old=>old.filter(x=>x.id!==n?.id));say(t(code==='in_trash'||code==='not_found'?'captureGone':code==='invalid'?'captureInvalid':'captureLong'));set('choose');}
          else set('writeError');return;
        }
        say(t('captureSaved')+' · '+name);setSavedNote(result.note);set('done');text.current='';selection.current=null;target.current=null;
      }catch{if(alive.current)set('writeError');}finally{locked.current=false;}
    }
    if(!enabled)return null;
    const keep=e=>e.preventDefault(),done=stage==='done',matches=stage==='choose'?captureTargets(targets,query):[];
    return h('div',{className:'notefold-capture'},h('style',null,captureCss+'\n'+notesOverlayCss), stage==='actions'?
      h('div',{className:'notefold-actions'},h('button',{type:'button',onPointerDown:keep,onClick:()=>{const s=readText();if(s===null){dismiss();return;}if(inputActions.insertQuote(s)){clearSelection();dismiss();}}},quoteT('quote.add')),h('button',{type:'button',onPointerDown:keep,onClick:open},t('capture'))):
      h('section',{className:'notefold-picker','aria-label':t('captureList')},h('div',{className:'notefold-header'},h('strong',null,t('captureList')),h('button',{type:'button',ref:closeBtn,'aria-label':t('captureClose'),onClick:()=>{if(done)clearSelection();dismiss();}},'×')),
        stage==='choose'?h(React.Fragment,null,h('input',{type:'search',ref:search,value:query,'aria-label':t('captureFilter'),placeholder:t('captureFilter'),onChange:e=>filter(e.target.value)}),
          h('p',{className:'notefold-state'},t(selection.current?.rich?'captureRich':'capturePlain')),feedback&&h('p',{className:'notefold-state',role:'alert'},feedback),h('div',{className:'notefold-items'},matches.map(n=>h('button',{key:n.id,type:'button',title:(n.title||t('untitled'))+' · '+n.path,onClick:()=>append(n)},h('span',null,n.title.trim()||t('untitled')),h('small',null,n.path+n.detail))),!matches.length&&h('p',{className:'notefold-state'},t(targets.length?'captureNoMatch':'captureEmpty'))),h('button',{className:'notefold-new',type:'button',onClick:()=>append(null)},t('captureNew'))):
          h('p',{className:'notefold-state',role:'status'},done?feedback:t({loading:'captureLoading',saving:'captureSaving',loadError:'captureReadError',writeError:'captureWriteError',draftError:'captureDraftError',draftConflict:'captureConflict'}[stage])),(stage==='loadError'||stage==='draftError')&&h('button',{type:'button',onClick:stage==='loadError'?load:()=>append(target.current)},t('retry')),done&&savedNote&&h('button',{type:'button',onClick:()=>{openNote(savedNote);clearSelection();dismiss();}},t('open'))));
  };
}
