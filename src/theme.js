const themeWords = {
  en: {themeColor:'Accent color',themeClassic:'Classic',themeBlueprint:'Ocean',themeClay:'Terracotta',themeFern:'Forest',themeIris:'Iris'},
  zh: {themeColor:'主题配色',themeClassic:'经典',themeBlueprint:'蓝图',themeClay:'陶土',themeFern:'森林',themeIris:'鸢尾'},
};
const notesThemes=new Map([['classic','themeClassic'],['blueprint','themeBlueprint'],['clay','themeClay'],['fern','themeFern'],['iris','themeIris']]);
const notesThemeKey = '@local/notefold:color-palette:v2';
function loadNotesTheme() {
  try {
    const stored = window.localStorage.getItem(notesThemeKey) ?? window.localStorage.getItem('@local/os-notes:color-palette:v2');
    const value = stored==='amber'||stored==='graphite'?'classic':stored;
    if (notesThemes.has(value)) return value;
  } catch { /* Storage may be disabled. */ }
  return 'classic';
}
function saveNotesTheme(key) {
  if (!notesThemes.has(key)) return;
  try { window.localStorage.setItem(notesThemeKey, key); } catch { /* Still apply for this visit. */ }
}
function ThemeControl({t,theme,setTheme}) {
  const [open,setOpen]=React.useState(false),anchor=React.useRef(null),popup=React.useRef(null),id=React.useId();
  useNotesPopup(open,anchor,popup,()=>setOpen(false),'top');
  return h('div',{className:'notefold-theme-control'},
    h('button',{ref:anchor,type:'button',title:t('themeColor'),'aria-label':t('themeColor')+' · '+t(notesThemes.get(theme)),'aria-haspopup':'listbox','aria-expanded':open,'aria-controls':id,
      onClick:()=>setOpen(value=>!value),onKeyDown:e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();setOpen(true);}}},
      h('span',{className:'notefold-theme-swatch','data-swatch':theme,'aria-hidden':true}),h('span',null,t(notesThemes.get(theme))),h(Glyph,{name:'chevron',size:14})),
    open&&h('div',{ref:popup,id,role:'listbox','aria-label':t('themeColor'),className:'notefold-theme-menu',onKeyDown:notesPopupKeys},
      h('div',{className:'notefold-popup-label'},t('themeColor')),
      [...notesThemes].map(([key,label])=>h('button',{key,type:'button',role:'option','aria-selected':key===theme,onClick:()=>{saveNotesTheme(key);setTheme(key);setOpen(false);anchor.current?.focus({preventScroll:true});}},
        h('span',{className:'notefold-theme-swatch','data-swatch':key,'aria-hidden':true}),h('span',null,t(label)),h(Glyph,{name:'check',size:16,className:'notefold-option-check'})))));
}
