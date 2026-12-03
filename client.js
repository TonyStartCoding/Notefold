window.__ModuleLoader__.load({id:'@local/notefold', factory(require){
'use strict';
const React = require('react');
const h = React.createElement;
const { IconPanelLeftOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives');
const panelCss = "/* Notebook shell. Surfaces follow the host; only navigation and actions carry the palette. */\n.notefold-app {\n  --paper:var(--dsw-alias-bg-base);--ink:var(--dsw-alias-label-primary);--muted:var(--dsw-alias-label-secondary);--line:var(--dsw-alias-border-l1);--neutral:var(--dsw-alias-bg-layer-2);--tint:var(--dsw-alias-state-warn-primary);\n  --side:var(--dsw-specific-sidebar-fill,var(--neutral));--list-surface:color-mix(in srgb,var(--neutral) 30%,var(--paper));--editor-surface:var(--paper);--popover-surface:var(--dsw-alias-bg-overlay,var(--paper));--wash:color-mix(in srgb,var(--tint) 36%,var(--paper));--mark:color-mix(in srgb,var(--tint) 60%,var(--ink));--editor-min:320px;--display:ui-sans-serif,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;\n  container:notefoldotes / inline-size;display:flex;flex-direction:column;width:100%;height:100%;min-height:0;background:var(--paper);color:var(--ink);overflow:hidden;font:14px/1.5 var(--display);isolation:isolate;\n}\n.notefold-app *{box-sizing:border-box}.notefold-app :where(button,input,select){color:inherit;font:inherit}.notefold-app button,.notefold-app select{cursor:pointer}.notefold-app :where(button,select):disabled{opacity:.5;cursor:default}.notefold-app :where(button,input,select,[tabindex]):focus-visible{outline:2px solid var(--mark);outline-offset:-2px}\n.notefold-columns{display:grid;grid-template-columns:var(--notefold-folders-width,220px) var(--notefold-list-width,260px) minmax(0,1fr);min-height:0;flex:1;align-items:stretch}\n.notefold-folders,.notefold-list,.notefold-detail{display:flex;flex-direction:column;min-width:0;min-height:0;height:100%;overflow:hidden}\n.notefold-folders,.notefold-list{position:relative;--notefold-resize-hit:7px;padding-inline-end:var(--notefold-resize-hit);border-inline-end:1px solid var(--line)}.notefold-folders{background:var(--side)}.notefold-list{background:var(--list-surface)}.notefold-detail{background:var(--editor-surface)}.notefold-scroll{min-height:0;flex:1;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}\n\n.notefold-heading,.notefold-toolbar,.notefold-foot{display:flex;align-items:center;gap:8px;flex:none}.notefold-heading{min-height:52px;padding:8px 14px}.notefold-brand{gap:9px}.notefold-brand>strong{flex:1;min-width:0;font-size:16px;line-height:1.2;letter-spacing:-.025em}\n.notefold-icon,.notefold-foot button,.notefold-compose,.notefold-primary,.notefold-dialog button,.notefold-error button,.notefold-toast button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;background:transparent;color:var(--ink);border:0;border-radius:8px;font-weight:550}\n.notefold-icon{width:34px;flex:none;color:var(--muted)}.notefold-icon:hover,.notefold-foot button:hover{color:var(--ink);background:var(--neutral)}.notefold-icon.notefold-folders-toggle,.notefold-icon.notefold-back{display:none}\n.notefold-folders-body{padding:10px 8px 20px 4px}.notefold-folders h3,.notefold-group h3,.notefold-title-block small{color:var(--muted);font-size:12px;font-weight:600;letter-spacing:.025em}.notefold-folders h3{margin:0 0 8px;padding-inline:5px}\n.notefold-folder,.notefold-row{border:0;width:100%;text-align:start;background:transparent;color:var(--ink)}.notefold-folder{display:flex;align-items:center;gap:8px;min-height:36px;padding:6px 9px;border-radius:7px}.notefold-folders-body> .notefold-folder{padding-inline-start:12px}.notefold-folder svg,.notefold-folder b{flex:none;color:var(--tint)}.notefold-folder>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.notefold-folder small{margin-inline-start:auto;color:var(--muted);font-size:12px;font-variant-numeric:tabular-nums}.notefold-folder:hover{background:color-mix(in srgb,var(--ink) 5%,transparent)}.notefold-folder[aria-current]{background:var(--neutral);font-weight:600}.notefold-app[data-active-pane=folders] .notefold-folder[aria-current]{background:var(--wash);color:var(--mark)}\n.notefold-tags{border-top:1px solid var(--line);padding-top:17px}.notefold-tags b{width:18px;text-align:center;color:var(--mark)}\n.notefold-foot{padding:10px 14px;border-top:1px solid var(--line);justify-content:space-between}.notefold-folders>.notefold-foot{flex-wrap:wrap;gap:6px}.notefold-foot button{padding:4px 6px;font-size:13px}.notefold-theme-control{display:inline-flex;align-items:center;position:relative;min-width:0;border-radius:7px;background:var(--paper);border:1px solid var(--line)}.notefold-theme-swatch{position:absolute;inset-inline-start:8px;width:9px;height:9px;border-radius:50%;background:var(--mark);pointer-events:none}.notefold-theme-control select{max-width:100%;min-height:32px;border:0;background:transparent;padding:3px 3px 3px 22px;color:var(--ink);font-size:12px}.notefold-theme-control option{background:var(--paper)}\n.notefold-list-head{padding-bottom:9px;border-bottom:1px solid var(--line)}.notefold-list-head .notefold-heading{justify-content:space-between;min-height:52px;height:auto}.notefold-title-block{min-width:0;flex:1}.notefold-title-block small{display:block;margin-bottom:2px}.notefold-list-title{margin:0;font-size:18px;line-height:1.3;letter-spacing:-.015em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.notefold-compose,.notefold-primary,.notefold-dialog .notefold-primary{padding:6px 11px;color:var(--ink);background:var(--wash);flex:none}.notefold-compose{min-width:34px;width:auto;padding:6px 10px;color:var(--tint);background:transparent}.notefold-compose:hover,.notefold-primary:hover{background:var(--neutral)}.notefold-compose svg{stroke-width:2}.notefold-compose-label{white-space:nowrap;font-size:13px}\n.notefold-search{display:flex;align-items:center;gap:8px;height:30px;margin:0 12px;padding:0 10px;color:var(--muted);border:1px solid var(--line);background:var(--side);border-radius:8px}.notefold-search:focus-within{outline:2px solid var(--mark);outline-offset:-1px}.notefold-search input{min-width:0;flex:1;background:transparent;border:0;outline:0!important;color:var(--ink);font-size:13px}.notefold-search input::-webkit-search-cancel-button{display:none}.notefold-search .notefold-icon{width:26px;min-height:26px}.notefold-list-head>.notefold-search{margin-bottom:1px}.notefold-list-body{padding:10px 8px}.notefold-list-foot-removed{display:none!important}.notefold-group{margin:0 0 12px}.notefold-group h3{display:flex;align-items:center;gap:8px;margin:0 6px 6px}\n.notefold-row{display:flex;flex-direction:column;align-items:stretch;gap:2px;min-height:54px;padding:8px 12px;border-radius:8px}.notefold-note-line+.notefold-note-line{margin-top:2px}.notefold-row-title{display:flex;align-items:baseline;gap:10px}.notefold-row-title strong{min-width:0;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:15px;font-weight:650;letter-spacing:-.018em}.notefold-row-title time{flex:none;margin-inline-start:auto;text-align:end;padding-inline-start:10px;font-size:11.5px;color:var(--muted);font-variant-numeric:tabular-nums}.notefold-row-path{flex:none;font-size:11.5px;color:var(--muted);font-variant-numeric:tabular-nums}.notefold-preview{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;font-size:13px;line-height:1.48;color:var(--muted)}.notefold-row-path{display:flex;align-items:center;gap:4px;overflow:hidden;white-space:nowrap}\n.notefold-app .notefold-row[aria-current=true]{background:color-mix(in srgb,var(--muted) 18%,var(--paper));box-shadow:none;border:0}.notefold-app[data-window-focused=true] .notefold-list:focus-within .notefold-row[aria-current=true]{background:var(--wash)}\n.notefold-toolbar{min-height:52px;height:52px;padding:6px clamp(12px,2cqw,26px);border-bottom:1px solid var(--line);gap:10px;align-items:center;overflow:visible}.notefold-crumb,.notefold-status{display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--muted);font-size:12px}.notefold-crumb{flex:1;color:var(--ink)}.notefold-crumb>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.notefold-crumb svg,.notefold-status svg{flex:none}.notefold-status{font-variant-numeric:tabular-nums}.notefold-status svg{color:var(--mark)}.notefold-status>span{display:none}.notefold-status{width:28px;justify-content:center}.notefold-search{margin-top:0;margin-bottom:0}\n.notefold-blank,.notefold-empty-list{display:flex;align-items:center;flex-direction:column;text-align:center;color:var(--muted);gap:8px}.notefold-empty-list{padding:30px 12px}.notefold-empty-list strong,.notefold-blank h2{color:var(--ink)}.notefold-empty-list p,.notefold-blank p{margin:0;font-size:13px;line-height:1.6}.notefold-blank{margin:auto;padding:24px;max-width:340px}.notefold-blank>svg,.notefold-empty-list>svg{color:var(--mark)}.notefold-blank h2{font-size:22px;letter-spacing:-.04em;margin:2px 0 8px}\n.notefold-dialog{color:var(--ink);background:var(--popover-surface,var(--dsw-alias-bg-overlay,var(--paper)));border:1px solid var(--dsw-alias-border-l1);border-radius:16px;padding:24px;width:min(390px,calc(100vw - 32px));max-height:90dvh;overflow:auto;margin:auto}.notefold-dialog::backdrop{background:color-mix(in srgb,var(--ink) 28%,transparent)}.notefold-dialog h3{font-size:19px;line-height:1.4;margin:0 0 16px}.notefold-dialog label{display:block;font-size:13px;font-weight:600}.notefold-dialog input{width:100%;display:block;margin-top:6px;min-height:38px;padding:7px 10px;border:1px solid var(--line);border-radius:7px;background:var(--paper)}.notefold-dialog-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-top:20px}.notefold-dialog-actions button,.notefold-error button{padding:5px 12px;border:1px solid var(--line)}.notefold-dialog .notefold-destructive{color:var(--dsw-alias-state-error-primary)}.notefold-error{display:flex;align-items:center;gap:8px;padding:10px 14px;color:var(--dsw-alias-state-error-primary);background:var(--paper);border-bottom:1px solid var(--line)}.notefold-error>span{flex:1;overflow-wrap:anywhere}.notefold-toast{position:absolute;z-index:8;bottom:14px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);display:flex;align-items:center;gap:8px;padding:5px 8px 5px 14px;background:var(--dsw-alias-bg-overlay,var(--paper));border:1px solid var(--line);border-radius:12px;box-shadow:0 3px 15px color-mix(in srgb,var(--ink) 12%,transparent);font-size:13px}.notefold-toast button{color:var(--mark);flex:none}.notefold-toast .notefold-icon{width:26px}\n.notefold-note-line:not(:has(.notefold-row[aria-current]))+.notefold-note-line:not(:has(.notefold-row[aria-current])){border-top:1px solid var(--line)}\n@container notefoldotes (min-width:901px) and (max-width:1100px){.notefold-columns{grid-template-columns:minmax(200px,220px) minmax(200px,var(--notefold-list-width,260px)) minmax(var(--editor-min),1fr)}}\n@container notefoldotes (max-width:900px){.notefold-columns{grid-template-columns:var(--notefold-list-width,260px) minmax(0,1fr)}.notefold-app[data-pane=folders] .notefold-columns{grid-template-columns:var(--notefold-folders-width,220px) minmax(0,1fr)}.notefold-folders{display:none}.notefold-icon.notefold-folders-toggle{display:inline-flex}.notefold-app[data-pane=folders] .notefold-folders{display:flex}.notefold-app[data-pane=folders] .notefold-list{display:none}.notefold-list-head .notefold-heading{padding-inline:10px;gap:5px}}\n@container notefoldotes (max-width:580px){.notefold-columns{display:flex}.notefold-columns>section,.notefold-columns>aside{flex:1;border:0}.notefold-list,.notefold-detail{display:none}.notefold-app[data-pane=list] .notefold-list,.notefold-app[data-pane=editor] .notefold-detail{display:flex}.notefold-icon.notefold-back{display:inline-flex}.notefold-compose{width:34px;padding:0}.notefold-compose-label{display:none}.notefold-row{padding:13px}.notefold-error{flex-wrap:wrap}.notefold-toast{width:max-content}.notefold-list-body{padding-inline:12px}}\n@media(pointer:coarse){.notefold-icon,.notefold-compose,.notefold-primary,.notefold-dialog button,.notefold-toast button,.notefold-folder,.notefold-foot button,.notefold-theme-control select,.notefold-search{min-height:44px}.notefold-icon,.notefold-compose,.notefold-toast button{min-width:44px}.notefold-search .notefold-icon{min-height:44px;width:44px}}\n@media(forced-colors:active){.notefold-row[aria-current=true],.notefold-folder[aria-current=location]{background:ButtonFace;color:ButtonText}.notefold-app[data-window-focused=true] .notefold-list:focus-within .notefold-row[aria-current=true]{background:Highlight;color:HighlightText}.notefold-compose,.notefold-primary{border:1px solid ButtonText}}\n@media(prefers-reduced-motion:reduce){.notefold-app *,.notefold-app *::before,.notefold-app *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}\n/* Splitters sit inside their own pane's right edge; never touch host layout. */\n.notefold-pane-resize{position:absolute;z-index:5;inset-block:0;inset-inline-end:0;width:var(--notefold-resize-hit);cursor:col-resize;touch-action:none;background:transparent;outline-offset:-2px}\n.notefold-pane-resize::after{content:'';position:absolute;inset-block:0;inset-inline-end:0;width:2px;background:transparent}\n.notefold-pane-resize:hover::after,.notefold-pane-resize:focus-visible::after,.notefold-app[data-resizing=true] .notefold-pane-resize::after{background:var(--mark)}\n.notefold-app[data-resizing=true],.notefold-app[data-resizing=true] *{user-select:none;cursor:col-resize!important}\n@media(any-pointer:coarse){.notefold-folders,.notefold-list{--notefold-resize-hit:12px}}\n@container notefoldotes (max-width:580px){.notefold-pane-resize{display:none}.notefold-folders,.notefold-list{padding-inline-end:0}}\n\n.notefold-app {position:relative;--notefold-side-hit:26px;--notefold-row-hit:34px}\n/* Selection keeps only its neutral/active background; keyboard focus is separate. */\n.notefold-app .notefold-row[aria-current=true]:not(:focus-visible) {outline:none;box-shadow:none}\n.notefold-dialog {overflow-wrap:anywhere}\n\n/* Flexible indentation keeps nested names readable; the design system places\n   actions over the count in a shared trailing slot. */\n.notefold-branch {display:flex;align-items:stretch;min-width:0}\n.notefold-branch::before {content:'';flex:0 999 calc(var(--depth,0)*7px);min-width:0}\n.notefold-branch .notefold-folder {flex:1 1 0;min-width:44px;min-height:var(--notefold-row-hit);padding-inline:0 4px;gap:0;container:notefold-folder-name / inline-size}\n.notefold-folder>svg {width:var(--notefold-side-hit);height:18px;flex:0 0 var(--notefold-side-hit);padding-inline:calc((var(--notefold-side-hit) - 16px)/2)}\n.notefold-branch .notefold-folder>svg {display:block}\n.notefold-branch .notefold-disclose+.notefold-folder>svg {display:block}\n.notefold-branch .notefold-disclose-placeholder {visibility:hidden;pointer-events:none}\n.notefold-branch:has(.notefold-folder[aria-current]) {background:color-mix(in srgb,var(--muted) 18%,var(--paper));border-radius:7px}\n.notefold-branch:has(.notefold-folder[aria-current]) .notefold-folder {background:transparent}\n.notefold-app[data-active-pane=folders] .notefold-branch:has(.notefold-folder[aria-current]) {background:var(--wash);color:var(--mark)}\n@container notefold-folder-name (max-width:76px){.notefold-branch .notefold-folder>svg {display:none}}\n.notefold-branch .notefold-folder span {flex:1;min-width:0}\n.notefold-branch-count {align-self:center;flex:0 0 34px;width:34px;min-width:34px;padding:0;text-align:center;font-size:12px;font-variant-numeric:tabular-nums;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.notefold-branch .notefold-disclose,.notefold-branch .notefold-dots,.notefold-note-line .notefold-note-more {border:0;background:transparent;color:var(--muted);border-radius:5px;display:grid;place-items:center;padding:0;flex:0 0 var(--notefold-side-hit);min-width:var(--notefold-side-hit);min-height:var(--notefold-row-hit)}\n.notefold-branch .notefold-dots,.notefold-note-line .notefold-note-more {opacity:0;pointer-events:none}\n.notefold-branch:hover .notefold-dots,.notefold-branch:focus-within .notefold-dots,.notefold-note-line:hover .notefold-note-more,.notefold-note-line:focus-within .notefold-note-more,\n.notefold-branch .notefold-dots[aria-expanded=true],.notefold-note-line .notefold-note-more[aria-expanded=true] {opacity:1;pointer-events:auto}\n.notefold-note-line {display:flex;align-items:stretch;min-width:0}\n.notefold-note-line .notefold-row {flex:1 1 0;min-width:0}\n.notefold-note-line .notefold-note-more {align-self:flex-end}\n@media (hover:hover) {\n  .notefold-branch .notefold-dots:hover,.notefold-branch .notefold-disclose:hover,.notefold-note-line .notefold-note-more:hover {background:var(--dsw-alias-bg-layer-2);color:var(--ink)}\n}\n.notefold-branch button:focus-visible,.notefold-note-line button:focus-visible,.notefold-pop button:focus-visible {outline:2px solid var(--mark,var(--tint));outline-offset:-2px}\n.notefold-app .notefold-tags {margin-top:22px}.notefold-hint {font-size:12px;color:var(--muted);line-height:1.55;margin:6px 9px}\n\n.notefold-pop {position:absolute;z-index:12;display:flex;flex-direction:column;width:max-content;min-width:0;max-width:calc(100% - 8px);max-height:calc(100% - 8px);overflow:hidden;padding:4px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--popover-surface,var(--dsw-alias-bg-overlay,var(--paper)));box-shadow:var(--dsw-elevation-panel,0 8px 24px color-mix(in srgb,var(--ink) 12%,transparent))}\n.notefold-menu-title {display:flex;align-items:center;gap:6px;padding:7px 8px;min-width:min(190px,100%);max-width:32ch;color:var(--ink);font-size:13px;font-weight:650;flex:none}\n.notefold-menu-title svg,.notefold-pop button svg {flex:none}\n.notefold-menu-title span,.notefold-menu-title b,.notefold-pop button span {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.notefold-menu-title b {flex:none;max-width:55%;font:inherit;color:var(--muted)}\n.notefold-menu-list {border-top:1px solid var(--line);overflow:auto;overscroll-behavior:contain;min-height:0}\n.notefold-menu-caption {color:var(--muted);padding:5px 8px 1px;font-size:11px;font-weight:600}\n.notefold-menu-rule {border-top:1px solid var(--line);margin-block:3px}\n.notefold-pop button {border:0;border-radius:5px;display:flex;align-items:center;gap:8px;width:100%;max-width:38ch;min-height:32px;text-align:start;color:var(--ink);background:transparent;padding:5px 9px;font-size:13px}\n.notefold-pop button span {flex:1}\n.notefold-pop button[role=menuitemradio] span {white-space:normal;overflow-wrap:anywhere}\n.notefold-pop button:focus-visible {background:var(--wash)}\n@media(hover:hover){.notefold-pop button:enabled:hover{background:var(--wash)}}\n.notefold-pop .notefold-danger {color:var(--dsw-alias-state-error-primary)}\n\n/* Include hybrid devices: a paired mouse doesn't make a touch target smaller. */\n@media (any-pointer:coarse),(hover:none) {\n  .notefold-app {--notefold-side-hit:44px;--notefold-row-hit:44px}\n  .notefold-branch .notefold-dots,.notefold-note-line .notefold-note-more {opacity:1;pointer-events:auto}\n  .notefold-app .notefold-folder,.notefold-app .notefold-row,.notefold-pop button,.notefold-app button[aria-haspopup=menu] {min-height:44px;min-width:44px}\n}\n@media(forced-colors:active){.notefold-branch button:focus-visible,.notefold-note-line button:focus-visible,.notefold-pop button:focus-visible {outline-color:Highlight}}\n\n\n\n/* Notes UI foundations: one vocabulary for every surface and control.\n   Scope is intentionally the test plugin; authored note colors stay intact. */\n.notefold-app {\n  --notefold-font:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",sans-serif;\n  --notefold-text-xs:12px;--notefold-text-sm:13px;--notefold-text-ui:14px;--notefold-text-body:16px;--notefold-text-title:26px;\n  --notefold-space-1:4px;--notefold-space-2:8px;--notefold-space-3:12px;--notefold-space-4:16px;--notefold-space-6:24px;\n  --notefold-radius-control:6px;--notefold-radius-row:8px;--notefold-radius-popup:10px;--notefold-radius-dialog:12px;\n  --notefold-control-height:32px;--notefold-menu-height:34px;--notefold-icon-size:18px;\n  --notefold-action:#e5b400;--notefold-on-action:#241f00;--notefold-danger:#b72e3b;\n  --paper:var(--dsw-alias-bg-base,#fff);--ink:var(--dsw-alias-label-primary,#202124);--muted:var(--dsw-alias-label-secondary,#66696d);\n  --neutral:var(--dsw-alias-bg-layer-2,#f1f2f3);--line:var(--dsw-alias-border-l1,#e4e5e7);\n  --tint:var(--notefold-action);--mark:var(--notefold-action);--wash:color-mix(in srgb,var(--notefold-action) 13%,var(--paper));\n  --side:color-mix(in srgb,var(--neutral) 55%,var(--paper));--list-surface:var(--paper);--editor-surface:var(--paper);--popover-surface:var(--notefold-overlay-surface,var(--dsw-alias-bg-overlay,var(--paper)));\n  --notefold-hover:color-mix(in srgb,var(--ink) 6%,var(--paper));--notefold-pressed:color-mix(in srgb,var(--ink) 10%,var(--paper));\n  --notefold-shadow-popup:0 8px 28px rgb(0 0 0 / .14),0 2px 6px rgb(0 0 0 / .05);\n  --notefold-shadow-dialog:0 20px 70px rgb(0 0 0 / .2);--notefold-duration:120ms;\n  font-family:var(--notefold-font);font-size:var(--notefold-text-ui);line-height:1.5;\n}\n.notefold-app[data-theme-preset=blueprint]{--notefold-on-action:#fff;--notefold-action:#285fb4}\n.notefold-app[data-theme-preset=clay]{--notefold-on-action:#fff;--notefold-action:#a94c38}\n.notefold-app[data-theme-preset=fern]{--notefold-on-action:#fff;--notefold-action:#2b7154}\n.notefold-app[data-theme-preset=iris]{--notefold-on-action:#fff;--notefold-action:#7053ac}\nbody[data-ds-dark-theme] .notefold-app{--notefold-action:#ffd60a;--notefold-on-action:#191b1d;--notefold-danger:#ff929d;--notefold-shadow-popup:0 8px 28px rgb(0 0 0 / .4);--notefold-shadow-dialog:0 20px 70px rgb(0 0 0 / .5)}\n body[data-ds-dark-theme] .notefold-app[data-theme-preset=blueprint]{--notefold-action:#94baf8}body[data-ds-dark-theme] .notefold-app[data-theme-preset=clay]{--notefold-action:#efa38e}body[data-ds-dark-theme] .notefold-app[data-theme-preset=fern]{--notefold-action:#83c8a6}body[data-ds-dark-theme] .notefold-app[data-theme-preset=iris]{--notefold-action:#bda5ee}\n.notefold-app :is(button,input,select,textarea){font-family:var(--notefold-font)}\n.notefold-app button{transition:background-color var(--notefold-duration),color var(--notefold-duration),border-color var(--notefold-duration);-webkit-tap-highlight-color:transparent}\n.notefold-app svg{stroke-width:1.75;vertical-align:middle;flex-shrink:0}\n.notefold-app :is(button,input,select,[tabindex]):focus-visible{outline:2px solid var(--notefold-action);outline-offset:-2px}\n.notefold-app button:disabled{opacity:.42;cursor:default}\n.notefold-app :is(.notefold-icon,.notefold-compose,.notefold-foot button){min-height:var(--notefold-control-height);border-radius:var(--notefold-radius-control);font-size:var(--notefold-text-sm);font-weight:500}\n.notefold-app .notefold-icon{width:32px;color:var(--muted)}\n.notefold-app :is(.notefold-icon,.notefold-foot button):enabled:hover{background:var(--notefold-hover);color:var(--ink)}\n.notefold-app :is(.notefold-icon,.notefold-compose,.notefold-foot button):enabled:active{background:var(--notefold-pressed)}\n.notefold-app .notefold-compose{color:var(--notefold-action);gap:6px}\n.notefold-app .notefold-compose:hover{background:var(--wash)}\n.notefold-app .notefold-heading{min-height:52px;padding:8px 12px}\n.notefold-app .notefold-brand>strong{font-size:15px;font-weight:600;letter-spacing:0}\n.notefold-app .notefold-list-title{font-size:16px;font-weight:600;letter-spacing:0}\n.notefold-app :is(.notefold-group h3,.notefold-folders h3){font-size:var(--notefold-text-xs);font-weight:500;letter-spacing:0;color:var(--muted)}\n.notefold-app .notefold-folders-body{padding:12px 8px 20px}\n.notefold-app .notefold-folder{min-height:34px;border-radius:var(--notefold-radius-control);font-size:var(--notefold-text-sm);font-weight:400}\n.notefold-app .notefold-folder svg{color:var(--muted)}\n.notefold-app .notefold-folder[aria-current]{font-weight:600}\n.notefold-app[data-active-pane=folders] .notefold-folder[aria-current]{background:var(--wash);color:var(--ink)}\n.notefold-app[data-active-pane=folders] .notefold-folder[aria-current] svg{color:var(--notefold-action)}\n.notefold-app .notefold-branch:has(.notefold-folder[aria-current]){border-radius:var(--notefold-radius-control)}\n.notefold-app .notefold-branch .notefold-folder[aria-current]{background:transparent}\n/* One trailing slot: count at rest, actions on hover/focus/open menu. */\n.notefold-app .notefold-branch{position:relative;--notefold-folder-trailing:34px;border-radius:var(--notefold-radius-control)}\n.notefold-app .notefold-branch .notefold-folder:hover{background:transparent}\n.notefold-app .notefold-branch:hover:not(:has(.notefold-folder[aria-current])){background:var(--notefold-hover)}\n.notefold-app .notefold-branch .notefold-branch-count{flex:0 0 var(--notefold-folder-trailing);width:var(--notefold-folder-trailing);min-width:var(--notefold-folder-trailing)}\n.notefold-app .notefold-branch .notefold-dots{position:absolute;inset-inline-end:0;top:0;bottom:0;width:var(--notefold-folder-trailing);min-width:var(--notefold-folder-trailing);height:100%;border-radius:var(--notefold-radius-control);opacity:0;pointer-events:none}\n.notefold-app .notefold-branch:is(:hover,:focus-within):has(.notefold-dots) .notefold-branch-count,.notefold-app .notefold-branch:has(.notefold-dots[aria-expanded=true]) .notefold-branch-count{visibility:hidden}\n.notefold-app .notefold-branch:is(:hover,:focus-within) .notefold-dots,.notefold-app .notefold-branch .notefold-dots[aria-expanded=true]{opacity:1;pointer-events:auto}\n@media(any-pointer:coarse),(hover:none){.notefold-app .notefold-branch{--notefold-folder-trailing:44px}.notefold-app .notefold-branch:has(.notefold-dots) .notefold-branch-count{visibility:hidden}.notefold-app .notefold-branch .notefold-dots{opacity:1;pointer-events:auto}}\n.notefold-app .notefold-tags{padding-top:16px;margin-top:20px}\n.notefold-app .notefold-tags b{font-size:15px;font-weight:500;color:var(--notefold-action)}\n.notefold-app .notefold-search{height:32px;border-radius:var(--notefold-radius-control);background:var(--side);padding-inline:8px;margin-inline:12px}\n.notefold-app .notefold-search input{font-size:var(--notefold-text-sm)}\n.notefold-app .notefold-search:focus-within{outline:2px solid var(--notefold-action);outline-offset:-1px}\n.notefold-app .notefold-list-body{padding:12px 8px}\n.notefold-app .notefold-row{border-radius:var(--notefold-radius-row);padding:10px 12px;gap:3px;min-height:62px}\n.notefold-app .notefold-note-line+.notefold-note-line{border-top:0;margin-top:2px}\n.notefold-app .notefold-row-title strong{font-size:14px;font-weight:600;letter-spacing:0}\n.notefold-app :is(.notefold-row-title time,.notefold-row-path){font-size:var(--notefold-text-xs)}\n.notefold-app .notefold-preview{font-size:var(--notefold-text-sm);line-height:1.45}\n.notefold-app .notefold-row:hover{background:var(--notefold-hover)}\n.notefold-app .notefold-row[aria-current=true]{background:var(--neutral)}\n.notefold-app[data-window-focused=true] .notefold-list:focus-within .notefold-row[aria-current=true]{background:var(--wash)}\n.notefold-app .notefold-foot{padding:8px 12px;gap:8px}\n.notefold-app .notefold-theme-control{position:static;display:inline-flex;background:transparent;border:0;border-radius:var(--notefold-radius-control)}\n.notefold-app .notefold-theme-control>button{display:flex;align-items:center;gap:6px;padding:4px 6px;min-width:0;font-size:var(--notefold-text-xs);color:var(--muted)}\n.notefold-app .notefold-theme-swatch{position:static;display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--notefold-action);flex:none}\n.notefold-app [data-swatch=classic]{background:#e5b400}.notefold-app [data-swatch=blueprint]{background:#285fb4}.notefold-app [data-swatch=clay]{background:#a94c38}.notefold-app [data-swatch=fern]{background:#2b7154}.notefold-app [data-swatch=iris]{background:#7053ac}\n/* Shared popup surface, rows, hover/selected/focus states. */\n.notefold-app :is(.notefold-pop,.notefold-theme-menu),.notefold-app .notefold-editor :is(.notefold-quick-block-menu,.notefold-quick-paint-panel,.notefold-edit-menu,.notefold-tag-suggestions){\n background:var(--popover-surface);color:var(--ink);border:1px solid var(--line);border-radius:var(--notefold-radius-popup);box-shadow:var(--notefold-shadow-popup);padding:6px;font-family:var(--notefold-font);font-size:var(--notefold-text-sm);line-height:1.5;\n}\n.notefold-app .notefold-theme-menu{position:absolute;z-index:25;display:flex;flex-direction:column;width:208px;overflow:auto;overscroll-behavior:contain}\n.notefold-app :is(.notefold-pop,.notefold-theme-menu) button,.notefold-app .notefold-editor :is(.notefold-quick-block-option,.notefold-edit-menu button,.notefold-tag-suggestions button){\n display:flex;align-items:center;gap:8px;min-height:var(--notefold-menu-height);width:100%;padding:6px 10px;border:0;border-radius:var(--notefold-radius-control);font-size:var(--notefold-text-sm);font-weight:400;line-height:20px;color:var(--ink);background:transparent;text-align:start;\n}\n.notefold-app :is(.notefold-pop,.notefold-theme-menu) button>span:not(.notefold-theme-swatch),.notefold-app .notefold-editor .notefold-quick-block-option>span{flex:1;min-width:0}\n.notefold-app :is(.notefold-pop,.notefold-theme-menu) button>svg,.notefold-app .notefold-editor .notefold-quick-block-option>svg{color:var(--muted)}\n.notefold-app :is(.notefold-pop,.notefold-theme-menu) button:enabled:hover,.notefold-app .notefold-editor :is(.notefold-quick-block-option,.notefold-edit-menu button,.notefold-tag-suggestions button):enabled:hover{background:var(--notefold-hover)}\n.notefold-app :is(.notefold-pop,.notefold-theme-menu) button[aria-checked=true],.notefold-app .notefold-theme-menu button[aria-selected=true],.notefold-app .notefold-editor :is(.notefold-quick-block-option,.notefold-tag-suggestions button)[aria-selected=true]{background:var(--wash);color:var(--ink)}\n.notefold-app :is(.notefold-pop,.notefold-theme-menu) button:focus-visible,.notefold-app .notefold-editor :is(.notefold-quick-block-option,.notefold-edit-menu button,.notefold-tag-suggestions button):focus-visible{outline:2px solid var(--notefold-action);outline-offset:-2px;background:var(--wash)}\n.notefold-app .notefold-option-check{margin-inline-start:auto;visibility:hidden;color:var(--notefold-action)!important}\n.notefold-app [aria-selected=true]>.notefold-option-check{visibility:visible}\n.notefold-app :is(.notefold-popup-label,.notefold-menu-caption){font-size:var(--notefold-text-xs);font-weight:500;color:var(--muted);padding:6px 10px 4px}\n.notefold-app .notefold-menu-title{font-size:var(--notefold-text-sm);font-weight:600;padding:8px 10px;gap:8px}\n.notefold-app .notefold-menu-list{border-top:1px solid var(--line)}\n.notefold-app .notefold-menu-rule{margin:4px 0}\n.notefold-app .notefold-pop .notefold-danger{color:var(--notefold-danger)}\n.notefold-app .notefold-pop .notefold-danger svg{color:currentColor}\n.notefold-app .notefold-pop .notefold-danger:hover{background:color-mix(in srgb,var(--notefold-danger) 9%,var(--paper))}\n/* One icon grid and action state for the editor toolbar. */\n.notefold-app .notefold-editor{font-family:var(--notefold-font);--notefold-editor-accent:var(--notefold-action)}\n.notefold-app .notefold-editor>.notefold-toolbar{align-items:center;min-height:52px;padding:8px 12px;gap:8px}\n.notefold-app .notefold-editor .notefold-quickbar{gap:4px;align-items:center}\n.notefold-app .notefold-editor .notefold-quick-inline{gap:2px;flex-wrap:nowrap}\n.notefold-app .notefold-editor .notefold-quick-structure{padding-inline-start:6px;margin-inline-start:2px;border-color:var(--line)}\n.notefold-app .notefold-editor :is(.notefold-quick-tool,.notefold-quick-paint-toggle){width:32px;height:32px;min-height:32px;min-width:32px;border:1px solid transparent;border-radius:var(--notefold-radius-control);color:var(--muted)}\n.notefold-app .notefold-editor :is(.notefold-quick-tool,.notefold-quick-paint-toggle):enabled:hover{background:var(--notefold-hover);border-color:transparent;color:var(--ink)}\n.notefold-app .notefold-editor :is(.notefold-quick-tool[aria-pressed=true],.notefold-quick-paint-toggle[aria-expanded=true]){background:var(--wash);color:var(--notefold-action);border-color:transparent}\n.notefold-app .notefold-editor :is(.notefold-quick-tool,.notefold-quick-paint-toggle,.notefold-quick-block):focus-visible{outline:2px solid var(--notefold-action);outline-offset:-2px}\n.notefold-app .notefold-editor .notefold-quick-block-label{height:32px;min-width:92px}\n.notefold-app .notefold-editor .notefold-quick-block{height:32px;min-height:32px;font-size:var(--notefold-text-sm);border-radius:var(--notefold-radius-control);padding-inline:8px 22px;color:var(--ink)}\n.notefold-app .notefold-editor .notefold-quick-block-label:hover{border-radius:var(--notefold-radius-control);background:var(--notefold-hover)}\n.notefold-app .notefold-editor .notefold-quick-block-text{font-size:var(--notefold-text-sm)}\n.notefold-app .notefold-editor .notefold-quick-block-icon{display:flex;align-items:center;color:var(--muted)}\n.notefold-app .notefold-editor .notefold-quick-caret{inset-inline-end:4px;display:flex;align-items:center;color:var(--muted)}\n.notefold-app .notefold-editor .notefold-quick-block-menu{width:216px;min-width:0;overflow:auto;overscroll-behavior:contain}\n.notefold-app .notefold-editor .notefold-quick-block-option:nth-child(5),.notefold-app .notefold-editor .notefold-quick-block-option:nth-child(8){border-top:1px solid var(--line);border-radius:0;margin-top:4px}\n.notefold-app .notefold-editor .notefold-quick-paint-panel{padding:12px;width:280px}\n.notefold-app .notefold-editor .notefold-paint-group{padding:0;border:0}\n.notefold-app .notefold-editor .notefold-paint-group+.notefold-paint-group{margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}\n.notefold-app .notefold-editor .notefold-paint-label{font-size:var(--notefold-text-xs);font-weight:500;color:var(--muted);margin:0 0 8px}\n.notefold-app .notefold-editor .notefold-paint-swatches{gap:4px}\n.notefold-app .notefold-editor .notefold-color-dot{width:32px;height:32px;min-width:32px;min-height:32px;border:1px solid var(--line);border-radius:var(--notefold-radius-control)}\n.notefold-app .notefold-editor .notefold-color-dot[aria-pressed=true]{outline:2px solid var(--notefold-action);outline-offset:0;background:var(--wash)}\n.notefold-app .notefold-editor .notefold-tag-suggestions{width:240px;max-height:240px;scroll-padding:6px}\n.notefold-app .notefold-editor .notefold-edit-menu{min-width:180px}\n.notefold-app .notefold-editor .notefold-edit-menu button>span{flex:1}\n.notefold-app .notefold-editor .notefold-sheet{max-width:840px;padding-top:12px}\n.notefold-app .notefold-editor .notefold-note-time{font-size:var(--notefold-text-xs);line-height:1.5;margin-bottom:12px}\n.notefold-app .notefold-editor .notefold-sheet .notefold-note-title{font-size:var(--notefold-text-title);line-height:1.3;font-weight:650;letter-spacing:-.015em;margin-bottom:20px}\n.notefold-app .notefold-editor .notefold-body{font-size:var(--notefold-text-body);line-height:1.65}\n.notefold-app .notefold-editor .notefold-check:checked::before{background:var(--notefold-action);border-color:var(--notefold-action)}\n.notefold-app .notefold-editor .notefold-check:checked::after{border-color:var(--notefold-on-action)}\n/* Dialogs, feedback and action hierarchy use the same foundations. */\n.notefold-app .notefold-dialog{width:min(380px,calc(100vw - 32px));padding:24px;border:1px solid var(--line);border-radius:var(--notefold-radius-dialog);background:var(--popover-surface);color:var(--ink);box-shadow:var(--notefold-shadow-dialog);font-family:var(--notefold-font)}\n.notefold-app .notefold-dialog::backdrop{background:rgb(0 0 0 / .24)}\n.notefold-app .notefold-dialog h3{font-size:18px;font-weight:600;line-height:1.4;margin-bottom:20px}\n.notefold-app .notefold-dialog label{font-size:var(--notefold-text-sm);font-weight:500}\n.notefold-app .notefold-dialog input{height:36px;border-radius:var(--notefold-radius-control);font-size:var(--notefold-text-ui);padding:8px 10px;background:var(--paper);border:1px solid var(--line)}\n.notefold-app .notefold-dialog-actions{margin-top:24px;gap:8px}\n.notefold-app .notefold-dialog-actions button{min-height:32px;min-width:64px;border-radius:var(--notefold-radius-control);font-size:var(--notefold-text-sm);font-weight:500}\n.notefold-app :is(.notefold-primary,.notefold-dialog .notefold-primary){background:var(--notefold-action);color:var(--notefold-on-action);border:1px solid transparent}\n.notefold-app :is(.notefold-primary,.notefold-dialog .notefold-primary):enabled:hover{background:color-mix(in srgb,var(--notefold-action) 88%,var(--ink));color:var(--notefold-on-action)}\n.notefold-app .notefold-dialog .notefold-destructive{background:var(--notefold-danger);border-color:transparent;color:var(--notefold-on-action)}\n.notefold-app .notefold-toast{border-radius:var(--notefold-radius-popup);box-shadow:var(--notefold-shadow-popup);font-size:var(--notefold-text-sm);padding:6px 8px 6px 12px}\n@container notefoldeditor (max-width:560px){.notefold-app .notefold-editor .notefold-header-before{max-width:80px;flex-basis:14%}.notefold-app .notefold-editor>.notefold-toolbar{gap:4px;padding-inline:8px}.notefold-app .notefold-editor .notefold-quickbar{gap:2px}.notefold-app .notefold-editor .notefold-quick-block-label{min-width:84px}}\n@container notefoldeditor (max-width:400px){.notefold-app .notefold-editor .notefold-header-before{width:32px;flex:0 0 32px}.notefold-app .notefold-editor .notefold-header-before .notefold-crumb{display:none}.notefold-app .notefold-editor .notefold-quickbar{flex:1 1 0}.notefold-app .notefold-editor .notefold-quick-block-label{min-width:70px}.notefold-app .notefold-editor .notefold-quick-block-text{max-width:60px}}\n@media(any-pointer:coarse){.notefold-app{--notefold-control-height:44px;--notefold-menu-height:44px}.notefold-app .notefold-editor :is(.notefold-quick-tool,.notefold-quick-paint-toggle,.notefold-quick-block,.notefold-quick-block-label,.notefold-color-dot){min-width:44px;min-height:44px;height:44px}.notefold-app .notefold-editor .notefold-check{width:44px;height:44px}.notefold-app .notefold-editor .notefold-body ul[data-checklist=true]>li{min-height:44px;padding-inline-start:44px}}\n@media(prefers-reduced-motion:reduce){.notefold-app{--notefold-duration:0ms}}\n@media(forced-colors:active){.notefold-app [aria-selected=true],.notefold-app [aria-checked=true]{outline:1px solid Highlight}.notefold-app .notefold-option-check{forced-color-adjust:auto}}\n\n.notefold-app .notefold-theme-menu .notefold-theme-swatch{flex:0 0 10px;min-width:10px;max-width:10px}\n\n/* Library interactions share opaque surface tokens across all three panes. */\n.notefold-app .notefold-folder:hover,.notefold-app .notefold-note-line:hover .notefold-row,.notefold-app .notefold-branch:hover{background:var(--notefold-hover)}\n.notefold-app .notefold-branch .notefold-folder:hover{background:transparent}\n.notefold-app .notefold-folder[aria-current],.notefold-app .notefold-row[aria-current=true],.notefold-app .notefold-branch:has(.notefold-folder[aria-current]){background:var(--neutral);color:var(--ink)}\n.notefold-app[data-window-focused=false][data-active-pane=folders] .notefold-folder[aria-current],.notefold-app[data-window-focused=false][data-active-pane=folders] .notefold-branch:has(.notefold-folder[aria-current]){background:var(--neutral);color:var(--ink)}\n.notefold-app[data-window-focused=true][data-active-pane=folders] .notefold-folder[aria-current],.notefold-app[data-window-focused=true][data-active-pane=folders] .notefold-branch:has(.notefold-folder[aria-current]),.notefold-app[data-window-focused=true][data-active-pane=list] .notefold-row[aria-current=true]{background:var(--wash);color:var(--ink)}\n.notefold-app .notefold-branch .notefold-folder[aria-current],.notefold-app[data-active-pane=folders] .notefold-branch .notefold-folder[aria-current]{background:transparent}\n.notefold-app :is(.notefold-branch .notefold-dots,.notefold-branch .notefold-disclose,.notefold-note-line .notefold-note-more):hover{background:var(--notefold-pressed);color:var(--ink)}\nbody[data-ds-dark-theme] .notefold-app{--notefold-hover:color-mix(in srgb,var(--ink) 9%,var(--paper));--notefold-pressed:color-mix(in srgb,var(--ink) 14%,var(--paper));--wash:color-mix(in srgb,var(--notefold-action) 18%,var(--paper))}\nbody[data-ds-dark-theme] .notefold-app [data-swatch=classic]{background:#ffd60a}body[data-ds-dark-theme] .notefold-app [data-swatch=blueprint]{background:#94baf8}body[data-ds-dark-theme] .notefold-app [data-swatch=clay]{background:#efa38e}body[data-ds-dark-theme] .notefold-app [data-swatch=fern]{background:#83c8a6}body[data-ds-dark-theme] .notefold-app [data-swatch=iris]{background:#bda5ee}\n\n/* Resize affordances are intentionally quiet, separate from primary actions. */\n.notefold-app{--notefold-resize-hover:color-mix(in srgb,var(--notefold-action) 16%,transparent);--notefold-resize-active:color-mix(in srgb,var(--notefold-action) 24%,transparent)}\n.notefold-app .notefold-pane-resize::after{width:1px;transition:background-color var(--notefold-duration)}\n.notefold-app .notefold-pane-resize:hover::after{background:var(--notefold-resize-hover)}\n.notefold-app[data-resizing=true] .notefold-pane-resize::after{background:var(--notefold-resize-active)}\n.notefold-app .notefold-pane-resize:focus-visible{outline:none}\n.notefold-app .notefold-pane-resize:focus-visible::after{background:var(--notefold-resize-active)}\n.notefold-app .notefold-pane-resize:focus-visible::before{content:'';position:absolute;inset-inline-end:0;top:50%;transform:translateY(-50%);width:6px;height:32px;border-radius:3px;background:var(--paper);outline:2px solid var(--notefold-action);outline-offset:-2px}\n/* Long translations wrap in menus and dialogs instead of hiding the action. */\n.notefold-app .notefold-theme-control>button>span:not(.notefold-theme-swatch){overflow-wrap:anywhere;white-space:normal}\n.notefold-app .notefold-foot>button{display:flex;align-items:center;gap:6px;text-align:start;max-width:100%;white-space:normal}\n.notefold-app .notefold-pop button>span{white-space:normal;overflow-wrap:anywhere}\n.notefold-app .notefold-pop .notefold-menu-title :is(span,b){white-space:normal;overflow-wrap:anywhere}\n.notefold-app .notefold-editor .notefold-quick-block-option{height:auto}\n.notefold-app .notefold-editor .notefold-quick-block-option>span{white-space:normal;overflow-wrap:anywhere}\n.notefold-app .notefold-dialog-actions button{height:auto;white-space:normal;max-width:100%;overflow-wrap:anywhere}\n@media(forced-colors:active){.notefold-app .notefold-pane-resize:is(:hover,:focus-visible)::after,.notefold-app[data-resizing=true] .notefold-pane-resize::after{background:Highlight}}\n\n/* Library action menus keep one comfortable width across folders and tags. */\n.notefold-app{--notefold-action-menu-width:200px}\n.notefold-app .notefold-pop{width:var(--notefold-action-menu-width);min-width:0}\n.notefold-app .notefold-pop :is(.notefold-menu-title,button){max-width:none}\n\n/* Host chrome integration is scoped to this mounted test panel. */\n[data-sidebar-collapsed]:has(.notefold-app[data-notefold-plugin=production]) [data-shell-leading] button:not([data-sidebar-opener]){display:none}\n[data-sidebar-collapsed] .notefold-app .notefold-brand>strong,[data-sidebar-collapsed] .notefold-app .notefold-brand .notefold-exit{visibility:hidden;pointer-events:none}\n[data-sidebar-collapsed] .notefold-app .notefold-brand .notefold-folders-toggle{visibility:hidden;pointer-events:none}\n@container notefoldotes (max-width:900px){\n [data-sidebar-collapsed] .notefold-app:not([data-pane=folders]) .notefold-list-head .notefold-title-block{visibility:hidden;pointer-events:none}\n [data-sidebar-collapsed] .notefold-app .notefold-list-head .notefold-folders-toggle{display:none}\n [data-sidebar-collapsed] .notefold-app .notefold-list-head .notefold-heading{padding-inline-start:136px}\n}\n@container notefoldotes (max-width:580px){\n [data-sidebar-collapsed] .notefold-app[data-pane=editor] .notefold-editor>.notefold-toolbar{padding-top:40px;height:84px}\n}\n/* One icon column and one trailing count edge for folders and tags. */\n.notefold-app .notefold-folders{padding-inline-end:0}\n.notefold-app .notefold-folders-body{padding-inline:8px}\n.notefold-app .notefold-folder{padding-inline:24px 10px;gap:8px}\n.notefold-app .notefold-folder>svg,.notefold-app .notefold-folder>b{width:18px;min-width:18px;height:18px;padding:0;flex:0 0 18px;text-align:center;line-height:18px}\n.notefold-app .notefold-folder>span{flex:1;min-width:0}\n.notefold-app .notefold-folder small{min-width:34px;flex:none;text-align:end;padding:0;margin-inline-start:auto}\n.notefold-app .notefold-branch{padding-inline:24px 10px}\n.notefold-app .notefold-branch::before{flex:0 999 calc(var(--depth,0)*16px)}\n.notefold-app .notefold-branch .notefold-folder{padding:0;gap:8px}\n.notefold-app .notefold-branch .notefold-folder>svg{display:block;width:18px;flex:0 0 18px;padding:0}\n.notefold-app .notefold-branch .notefold-disclose{position:absolute;inset-inline-start:calc(4px + var(--depth,0)*16px);top:0;bottom:0;min-width:16px;width:16px;min-height:34px}\n.notefold-app .notefold-branch .notefold-branch-count{text-align:end;padding:0}\n.notefold-app .notefold-branch .notefold-dots{inset-inline-end:10px}\n/* The bar is centered independently of the lengths of the side labels. */\n.notefold-app .notefold-editor>.notefold-toolbar{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px;padding:8px 12px;height:52px;min-height:52px}\n.notefold-app .notefold-editor .notefold-header-before{grid-column:1;grid-row:1;justify-self:start;width:128px;max-width:128px;min-width:0;margin:0}\n.notefold-app .notefold-editor .notefold-header-after{grid-column:3;grid-row:1;justify-self:end;gap:4px;width:auto;max-width:none;margin:0}\n.notefold-app .notefold-editor>.notefold-toolbar .notefold-quickbar{grid-column:2;grid-row:1;justify-self:center;display:flex;align-items:center;gap:4px;flex:none;flex-wrap:nowrap;width:max-content;min-width:0;max-width:none}\n.notefold-app .notefold-editor .notefold-quick-block-label{width:112px;min-width:112px;max-width:112px;height:32px}\n.notefold-app .notefold-editor .notefold-quick-block-text{max-width:68px}\n.notefold-app .notefold-editor .notefold-quick-tool{flex:none}\n.notefold-app .notefold-editor .notefold-quick-overflow{position:relative;display:flex;flex:none}\n.notefold-app .notefold-editor .notefold-overflow-panel{position:absolute;z-index:30;display:flex;flex-wrap:wrap;gap:4px;align-items:center;width:max-content;max-width:280px;padding:6px;background:var(--popover-surface);border:1px solid var(--line);border-radius:var(--notefold-radius-popup);box-shadow:var(--notefold-shadow-popup)}\n.notefold-app .notefold-editor .notefold-overflow-panel .notefold-quick-paint-panel{z-index:35}\n.notefold-app .notefold-status{position:relative;width:32px;min-width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:var(--notefold-radius-control);color:var(--muted)}\n.notefold-app .notefold-status[data-state=error]>svg{color:var(--notefold-danger)}\n.notefold-app .notefold-status>svg{display:block!important}\n.notefold-app .notefold-editor .notefold-status .notefold-save-hint{display:block;position:absolute;inset-inline-end:0;top:calc(100% + 8px);z-index:45;width:max-content;max-width:220px;white-space:normal;font-size:12px;line-height:1.5;padding:6px 10px;background:var(--popover-surface);border:1px solid var(--line);border-radius:6px;box-shadow:var(--notefold-shadow-popup);color:var(--ink);opacity:0;visibility:hidden;pointer-events:none}\n.notefold-app .notefold-status:is(:hover,:focus-visible) .notefold-save-hint{opacity:1;visibility:visible}\n@container notefoldeditor (max-width:760px){.notefold-app .notefold-editor .notefold-header-before{width:32px;max-width:32px}.notefold-app .notefold-editor .notefold-header-before .notefold-crumb{display:none}}\n@media(any-pointer:coarse){.notefold-app .notefold-editor .notefold-quick-block-label{height:44px}.notefold-app .notefold-branch .notefold-disclose{min-height:44px}}\n\n@container notefoldotes (max-width:900px){\n [data-sidebar-collapsed] .notefold-app .notefold-list-head .notefold-compose-label{display:none}\n [data-sidebar-collapsed] .notefold-app .notefold-list-head .notefold-compose{width:32px;min-width:32px;padding:6px}\n}\n\n/* test.28: consistent icon feedback and quieter navigation. */\n.notefold-app .notefold-compose{display:inline-flex;align-items:center;justify-content:center;width:32px;min-width:32px;height:32px;padding:6px;border-radius:var(--notefold-radius-control)}\n.notefold-app .notefold-editor .notefold-quick-block-menu .notefold-quick-block-option{border-radius:var(--notefold-radius-control)}\n.notefold-app .notefold-branch .notefold-dots{justify-items:end;background:transparent!important;color:var(--muted)}\n.notefold-app .notefold-branch .notefold-dots:is(:hover,:focus-visible,[aria-expanded=true]){background:transparent!important;color:var(--ink)}\n.notefold-app .notefold-folder{padding-inline-start:20px;gap:6px}\n.notefold-app .notefold-branch{padding-inline-start:20px}\n.notefold-app .notefold-branch .notefold-folder{padding-inline-start:0;gap:6px}\n.notefold-app .notefold-branch .notefold-disclose{inset-inline-start:calc(1px + var(--depth,0)*16px)}\n.notefold-app .notefold-tags .notefold-folder{gap:4px}\n.notefold-app .notefold-icon-tooltip{position:fixed;z-index:1000;display:block;width:max-content;max-width:min(260px,calc(100vw - 24px));padding:6px 10px;border:1px solid var(--line);border-radius:6px;background:var(--popover-surface);color:var(--ink);font:400 12px/1.5 var(--notefold-font);box-shadow:var(--notefold-shadow-popup);white-space:normal;pointer-events:none;overflow-wrap:anywhere}\n/* Yellow is a fill/icon accent; inline tag text needs a darker ink on white. */\n.notefold-app[data-theme-preset=classic]{--mark:#896600}\nbody[data-ds-dark-theme] .notefold-app[data-theme-preset=classic]{--mark:var(--notefold-action)}\n\n.notefold-app .notefold-status[data-state=saved]>svg{color:var(--notefold-action)}\n\n/* Classic selection matches the opaque gold in the supplied Notes reference. */\n.notefold-app[data-theme-preset=classic]{--notefold-selection:#ffe58a;--notefold-selection-ink:#3b2d00;--notefold-selection-muted:#5f4a0b}\nbody[data-ds-dark-theme] .notefold-app[data-theme-preset=classic]{--notefold-selection:#9d832b;--notefold-selection-ink:#fff8e8;--notefold-selection-muted:#f0dfaa}\n.notefold-app[data-theme-preset=classic][data-window-focused=true]:not([data-active-pane=folders]) .notefold-row[aria-current=true],\n.notefold-app[data-theme-preset=classic][data-window-focused=true][data-active-pane=folders] .notefold-folder[aria-current],\n.notefold-app[data-theme-preset=classic][data-window-focused=true][data-active-pane=folders] .notefold-branch:has(.notefold-folder[aria-current]){background:var(--notefold-selection);color:var(--notefold-selection-ink)}\n.notefold-app[data-theme-preset=classic][data-window-focused=true]:not([data-active-pane=folders]) .notefold-row[aria-current=true] :is(time,.notefold-preview,.notefold-row-path),\n.notefold-app[data-theme-preset=classic][data-window-focused=true][data-active-pane=folders] :is(.notefold-folder[aria-current] small,.notefold-branch:has(.notefold-folder[aria-current]) .notefold-branch-count){color:var(--notefold-selection-muted)}\n.notefold-app[data-theme-preset=classic][data-window-focused=true][data-active-pane=folders] .notefold-branch .notefold-folder[aria-current]{background:transparent}\n\n/* Disclosure for the pinned group; hidden rows must stay hidden under host styles. */\n.notefold-app .notefold-group>[hidden]{display:none!important}\n.notefold-app :is(.notefold-group,.notefold-tags) h3 .notefold-disclosure-toggle{margin-inline-start:auto;display:inline-flex;align-items:center;justify-content:center;flex:none;width:24px;min-width:24px;height:24px;min-height:24px;padding:3px;border:0;border-radius:var(--notefold-radius-control);background:transparent;color:var(--muted)}\n.notefold-app :is(.notefold-group,.notefold-tags) h3 .notefold-disclosure-toggle:hover{background:var(--notefold-hover);color:var(--ink)}\n@media(any-pointer:coarse){.notefold-app :is(.notefold-group,.notefold-tags) h3 .notefold-disclosure-toggle{width:44px;min-width:44px;height:44px}}\n\n/* Short, reversible disclosure motion; no measured-height jump or delayed timer. */\n.notefold-app .notefold-disclosure-content{display:grid;grid-template-rows:1fr;opacity:1;visibility:visible;transition:grid-template-rows 260ms cubic-bezier(.2,0,0,1),opacity 260ms ease,visibility 0s}\n.notefold-app .notefold-disclosure-inner{min-height:0;overflow:hidden}\n.notefold-app .notefold-disclosure-content[data-collapsed=true]{grid-template-rows:0fr;opacity:0;visibility:hidden;pointer-events:none;transition:grid-template-rows 260ms cubic-bezier(.2,0,0,1),opacity 260ms ease,visibility 0s 260ms}\n@media(prefers-reduced-motion:reduce){.notefold-app .notefold-disclosure-content,.notefold-app .notefold-disclosure-content[data-collapsed=true]{transition:none}}\n\n.notefold-app .notefold-tags h3{display:flex;align-items:center;gap:8px;padding-inline:5px 10px}\n\n/* Quiet trailing actions: a shared 12px inset, no separate hover tile. */\n.notefold-app .notefold-brand,.notefold-app .notefold-list-head .notefold-heading{padding-inline:12px}\n.notefold-app .notefold-tags h3{padding-inline:4px}\n.notefold-app .notefold-group h3{margin-inline:4px}\n.notefold-app .notefold-brand .notefold-exit,.notefold-app .notefold-list-head .notefold-compose,.notefold-app :is(.notefold-group,.notefold-tags) h3 .notefold-disclosure-toggle{background:transparent!important;justify-content:flex-end;padding-inline:0!important;opacity:.76;transition:opacity 120ms ease}\n.notefold-app .notefold-brand .notefold-exit:enabled:hover,.notefold-app .notefold-list-head .notefold-compose:enabled:hover,.notefold-app :is(.notefold-group,.notefold-tags) h3 .notefold-disclosure-toggle:enabled:hover{background:transparent!important;opacity:1}\n.notefold-app .notefold-brand .notefold-exit,.notefold-app :is(.notefold-group,.notefold-tags) h3 .notefold-disclosure-toggle{color:var(--ink)}\n@media(prefers-reduced-motion:reduce){.notefold-app .notefold-brand .notefold-exit,.notefold-app .notefold-list-head .notefold-compose,.notefold-app :is(.notefold-group,.notefold-tags) h3 .notefold-disclosure-toggle{transition:none}}\n\n.notefold-app .notefold-list{padding-inline-end:0}\n\n/* Menus keep their parent visible while a hover/keyboard child opens beside it. */\n.notefold-app .notefold-menu-stack{position:absolute;z-index:50;width:var(--notefold-action-menu-width);max-width:calc(100% - 8px);overflow:visible}\n.notefold-app .notefold-menu-root{position:relative;max-width:100%;max-height:inherit}\n.notefold-app .notefold-submenu{position:fixed;z-index:51;animation:notefold-submenu-enter 120ms ease-out}\n.notefold-app .notefold-pop button:is(:enabled:hover,:focus-visible,[aria-expanded=true]){background:var(--wash);color:var(--ink)}\n.notefold-app .notefold-pop button[aria-checked=true]{background:var(--wash);color:var(--ink)}\n.notefold-app .notefold-pop button[aria-checked=true]>svg:last-child{color:var(--notefold-action)}\n.notefold-app .notefold-pop .notefold-danger:hover{background:color-mix(in srgb,var(--notefold-danger) 9%,var(--paper));color:var(--notefold-danger)}\n@keyframes notefold-submenu-enter{from{opacity:0;transform:translateX(-3px)}to{opacity:1;transform:translateX(0)}}\n@media(prefers-reduced-motion:reduce){.notefold-app .notefold-submenu{animation:none}}\n\n.notefold-app .notefold-submenu button[role=menuitemradio]{position:relative;padding-inline-start:32px}\n.notefold-app .notefold-submenu .notefold-menu-check{position:absolute;inset-inline-start:10px}\n\n.notefold-app .notefold-pop button:is(:enabled:hover,:focus-visible,[aria-expanded=true],[aria-checked=true]){background:var(--notefold-selection,var(--wash));color:var(--notefold-selection-ink,var(--ink))}\n.notefold-app .notefold-pop .notefold-menu-check{color:currentColor!important}\n.notefold-app .notefold-pop .notefold-danger:hover{background:color-mix(in srgb,var(--notefold-danger) 9%,var(--paper));color:var(--notefold-danger)}\n\n/* A single quiet surface for dark overlays, including nested menus and hints. */\nbody[data-ds-dark-theme] .notefold-app{--notefold-shadow-popup:var(--notefold-overlay-shadow);--notefold-shadow-dialog:0 20px 60px rgb(0 0 0 / .55)}\nbody[data-ds-dark-theme] .notefold-app :is(.notefold-pop,.notefold-theme-menu,.notefold-dialog,.notefold-overflow-panel,.notefold-quick-block-menu,.notefold-quick-paint-panel,.notefold-edit-menu,.notefold-tag-suggestions,.notefold-icon-tooltip,.notefold-save-hint,.notefold-toast){--ink:var(--notefold-overlay-ink);--muted:var(--notefold-overlay-muted);--line:var(--notefold-overlay-border);--notefold-hover:var(--notefold-overlay-hover);background:var(--notefold-overlay-surface);color:var(--notefold-overlay-ink);border-color:var(--notefold-overlay-border)}\nbody[data-ds-dark-theme] .notefold-app .notefold-dialog input{background:var(--notefold-overlay-field);border-color:var(--notefold-overlay-border)}\nbody[data-ds-dark-theme] .notefold-app .notefold-dialog::backdrop{background:rgb(0 0 0 / .48)}\n.notefold-app .notefold-toast{background:var(--popover-surface)}\n";
const extraNotesLocales = {"ja":{"name":"Notefold","open":"Notefoldを開く","folders":"フォルダ","local":"このデバイス内","all":"すべてのメモ","trash":"最近削除した項目","addFolder":"新規フォルダ","add":"新規メモ","search":"メモを検索","clear":"検索をクリア","today":"今日","yesterday":"昨日","earlier":"以前","pinned":"ピン留め","recent":"メモ","empty":"メモはまだありません","first":"最初のメモを書く","noHits":"一致するメモはありません","emptyTrash":"削除したメモはありません","trashHint":"削除したメモは、復元するか完全に削除するまでここに表示されます。","noBody":"本文はありません","untitled":"新規メモ","count":"件のメモ","oneNote":"件のメモ","fewNotes":"件のメモ","back":"メモに戻る","conversation":"会話に戻る","move":"フォルダに移動","pin":"メモをピン留め","unpin":"ピン留めを解除","discard":"最近削除した項目に移動","restore":"メモを復元","erase":"完全に削除","erasePrompt":"このメモを完全に削除します。この操作は取り消せません。","cancel":"キャンセル","confirm":"削除","create":"作成","rename":"フォルダ名を変更","remove":"空のフォルダを削除","folderName":"フォルダ名","removePrompt":"この空のフォルダを削除しますか？","save":"保存","saving":"保存中…","saved":"このデバイスに保存済み","retry":"再試行","conflict":"このメモは別の場所で変更されました。両方の版を残すには、編集内容をコピーとして保存してください。","copy":"コピーとして保存","copySuffix":"（コピー）","loading":"メモを開いています…","unavailable":"メモを開けませんでした。","toggleFolders":"フォルダを表示","list":"メモ一覧","choose":"メモを選択","editFolder":"フォルダを編集","moved":"最近削除した項目に移動しました","restored":"メモを復元しました","copySaved":"コピーを保存しました","moveDone":"メモを移動しました","localOnly":"ローカルのメモ","deleted":"削除済み","inFolder":"フォルダ","actionError":"操作を完了できませんでした","draftError":"編集内容は保存されていません","newFolderHint":"関連するメモをフォルダにまとめられます。","tagDone":"タグを追加しました","renameDone":"フォルダ名を変更しました","removedFolder":"フォルダを削除しました","erased":"メモを完全に削除しました","pinnedDone":"メモをピン留めしました","unpinnedDone":"ピン留めを解除しました","clearNotice":"通知を閉じる","index":"メモの索引","workspace":"メモ帳","composeShort":"新規","scopeSearch":"メモを検索","undo":"取り消す","retrySave":"保存を再試行","refresh":"再読み込み","unsaved":"未保存","clearFilter":"検索をクリア","emptyFolderHint":"メモを作成して始めましょう。","searchHint":"短いキーワードを試すか、検索をクリアしてください。","palette":"配色","collection":"ライブラリ","editorTitle":"タイトル","editorBody":"メモの本文","editorPlaceholder":"","editorTagSuggestions":"既存のタグ","editorTagEmpty":"一致するタグはありません","editorUndo":"取り消す","editorRedo":"やり直す","editorCut":"切り取り","editorCopy":"コピー","editorPaste":"貼り付け","editorSelectAll":"すべて選択","editorClipboardError":"クリップボードを読み取れません。貼り付けのショートカットを使用してください。","editorFormat":"書式","editorTools":"文字の書式","editorType":"文字","editorLists":"リスト","editorHeading":"タイトル","editorSubtitle":"見出し","editorSubheading":"小見出し","editorBodyText":"本文","editorBold":"太字","editorItalic":"斜体","editorUnderline":"下線","editorStrike":"取り消し線","editorQuote":"引用","editorBullets":"箇条書き","editorDash":"ダッシュ付きリスト","editorNumbers":"番号付きリスト","editorColors":"文字色","editorHighlight":"ハイライトの色","editorSize":"文字サイズ","colorDefault":"デフォルト","colorNone":"なし","colorBlack":"黒","colorGray":"グレー","colorRed":"赤","colorOrange":"オレンジ","colorGreen":"緑","colorBlue":"青","colorPurple":"紫","colorYellow":"黄","colorPink":"ピンク","editorChecklist":"チェックリスト","editorToggle":"完了にする","editorUntoggle":"未完了にする","editorQuoteError":"引用の書式を適用できませんでした。文字を選択して再試行してください。","editorTrash":"最近削除した項目 · 読み取り専用","editorLimit":"メモのサイズ上限（256 KiB）を超えています。","subfolders":"サブフォルダ","liveNotes":"最近削除した項目に移動するメモ","trashedNotes":"最近削除した項目内のメモ","tags":"タグ","tagHint":"#アイデア や #🌱 を入力し、スペースキーでタグを確定します。","tagAdd":"タグを追加","tagName":"タグ名","tagInvalid":"アイデア、2026、🌱 など、1つの連続したタグを入力してください。","duplicate":"メモを複製","more":"その他の操作","sort":"並べ替え","updatedAt":"編集日","createdAt":"作成日","desc":"降順","asc":"昇順","removeTree":"フォルダを削除","treePrompt":"このフォルダとサブフォルダを削除します。メモは「最近削除した項目」に移動し、復元後は「すべてのメモ」で確認できます。","expand":"展開","collapse":"折りたたむ","peerHint":"フォルダは5階層まで作成できます。新しいフォルダはこのフォルダと同じ階層に作成されます。","childHint":"新規フォルダの作成先","rootFolder":"このデバイス内","menuBack":"メニューに戻る","noteActions":"メモの操作","renameTag":"タグ名を変更","deleteTag":"タグを削除","tagSort":"タグを並べ替え","sortByName":"名前順","sortByCount":"メモ数順","tagDeletePrompt":"使用中のすべてのメモからタグの文字を削除します。メモ自体は残ります。","tagRenameDone":"タグ名を変更しました","tagDeleted":"タグを削除しました","themeColor":"アクセントカラー","themeClassic":"クラシック","themeBlueprint":"オーシャン","themeClay":"テラコッタ","themeFern":"フォレスト","themeIris":"アイリス","capture":"メモに追加","captureList":"Notefoldからメモを選択","captureFilter":"メモを検索","captureLoading":"メモを読み込み中…","captureEmpty":"メモはまだありません。","captureNoMatch":"一致するメモはありません","captureNew":"選択範囲を新規メモとして保存","captureTitle":"会話からのメモ","captureSaving":"選択範囲を保存中…","captureRich":"リストと文字の書式を保持","capturePlain":"書式を保持できません。プレーンテキストで保存します。","captureSaved":"保存先","captureDraftError":"編集内容を保存できなかったため、選択範囲は追加されませんでした。再試行してください。","captureConflict":"編集内容が別の変更と競合しているため、選択範囲は追加されませんでした。先にメモで競合を解決してください。","captureReadError":"メモ一覧を読み込めませんでした。","captureWriteError":"保存を確認できませんでした。重複を避けるため、再試行する前にメモを確認してください。","captureGone":"このメモは削除されたか、最近削除した項目に移動されました。別のメモを選択してください。","captureLong":"選択範囲またはメモがサイズ上限を超えています。内容を短くするか、別のメモを選択してください。","captureInvalid":"この選択範囲の形式には対応していません。DSHを再起動して更新を読み込み、もう一度選択してください。","captureClose":"閉じる","menuCreate":"作成","menuOrganize":"整理","menuDanger":"削除","menuField":"日付","menuDirection":"順序","resizeFolders":"フォルダ欄の幅を調整（200–300px）","resizeList":"メモ一覧の幅を調整（200–300px）","errorMissing":"この項目は見つかりません。再読み込みしてください。","errorLimit":"メモまたはライブラリの容量上限に達しました。","errorDuplicate":"この名前はすでに使われています。別の名前を入力してください。","errorInvalid":"入力内容を確認して、もう一度お試しください。","errorProtected":"デフォルトのフォルダは削除または名前変更できません。","errorNotEmpty":"このフォルダにはメモまたはサブフォルダがあります。","errorTrash":"編集するには、先にこのメモを復元してください。","errorNotTrash":"このメモは最近削除した項目にありません。再読み込みしてください。","editorMore":"その他の書式","expandPinned":"ピン留めしたメモを展開","collapsePinned":"ピン留めしたメモを折りたたむ","expandTags":"タグを展開","collapseTags":"タグを折りたたむ","sortDefault":"デフォルト（{field}）","sortTitle":"タイトル"},"es":{"name":"Notefold","open":"Abrir Notefold","folders":"Carpetas","local":"En este dispositivo","all":"Todas las notas","trash":"Eliminadas recientemente","addFolder":"Nueva carpeta","add":"Nueva nota","search":"Buscar notas","clear":"Borrar búsqueda","today":"Hoy","yesterday":"Ayer","earlier":"Anteriores","pinned":"Fijadas","recent":"Notas","empty":"Aún no hay notas","first":"Escribe tu primera nota","noHits":"No hay notas coincidentes","emptyTrash":"No hay notas eliminadas","trashHint":"Las notas eliminadas aparecen aquí hasta que las restaures o las elimines definitivamente.","noBody":"Sin texto adicional","untitled":"Nueva nota","count":"notas","oneNote":"nota","fewNotes":"notas","back":"Volver a las notas","conversation":"Volver a la conversación","move":"Mover a carpeta","pin":"Fijar nota","unpin":"Desfijar nota","discard":"Mover a eliminadas recientemente","restore":"Restaurar nota","erase":"Eliminar definitivamente","erasePrompt":"La nota se eliminará definitivamente. Esta acción no se puede deshacer.","cancel":"Cancelar","confirm":"Eliminar","create":"Crear","rename":"Renombrar carpeta","remove":"Eliminar carpeta vacía","folderName":"Nombre de la carpeta","removePrompt":"¿Eliminar esta carpeta vacía?","save":"Guardar","saving":"Guardando…","saved":"Guardado en este dispositivo","retry":"Reintentar","conflict":"Esta nota se modificó en otro lugar. Guarda tus cambios como copia para conservar ambas versiones.","copy":"Guardar una copia","copySuffix":" (copia)","loading":"Abriendo cuaderno…","unavailable":"No se pudo abrir el cuaderno.","toggleFolders":"Mostrar carpetas","list":"Lista de notas","choose":"Selecciona una nota","editFolder":"Editar carpeta","moved":"Movida a eliminadas recientemente","restored":"Nota restaurada","copySaved":"Copia guardada","moveDone":"Nota movida","localOnly":"Cuaderno local","deleted":"Eliminada","inFolder":"Carpeta","actionError":"No se pudo completar la acción","draftError":"Los cambios no se han guardado","newFolderHint":"Agrupa notas relacionadas en una carpeta.","tagDone":"Etiqueta añadida","renameDone":"Carpeta renombrada","removedFolder":"Carpeta eliminada","erased":"Nota eliminada definitivamente","pinnedDone":"Nota fijada","unpinnedDone":"Nota desfijada","clearNotice":"Descartar notificación","index":"Índice de notas","workspace":"Cuaderno","composeShort":"Nueva","scopeSearch":"Buscar notas","undo":"Deshacer","retrySave":"Volver a guardar","refresh":"Recargar","unsaved":"Sin guardar","clearFilter":"Borrar búsqueda","emptyFolderHint":"Crea una nota para empezar.","searchHint":"Prueba una frase más corta o borra la búsqueda.","palette":"Paleta","collection":"Biblioteca","editorTitle":"Título","editorBody":"Contenido de la nota","editorPlaceholder":"","editorTagSuggestions":"Etiquetas existentes","editorTagEmpty":"No hay etiquetas coincidentes","editorUndo":"Deshacer","editorRedo":"Rehacer","editorCut":"Cortar","editorCopy":"Copiar","editorPaste":"Pegar","editorSelectAll":"Seleccionar todo","editorClipboardError":"El portapapeles no está disponible. Usa el atajo de teclado para pegar.","editorFormat":"Formato","editorTools":"Formato de texto","editorType":"Texto","editorLists":"Listas","editorHeading":"Título","editorSubtitle":"Encabezado","editorSubheading":"Subencabezado","editorBodyText":"Cuerpo","editorBold":"Negrita","editorItalic":"Cursiva","editorUnderline":"Subrayado","editorStrike":"Tachado","editorQuote":"Cita","editorBullets":"Lista con viñetas","editorDash":"Lista con guiones","editorNumbers":"Lista numerada","editorColors":"Color del texto","editorHighlight":"Color de resaltado","editorSize":"Tamaño del texto","colorDefault":"Predeterminado","colorNone":"Ninguno","colorBlack":"Negro","colorGray":"Gris","colorRed":"Rojo","colorOrange":"Naranja","colorGreen":"Verde","colorBlue":"Azul","colorPurple":"Morado","colorYellow":"Amarillo","colorPink":"Rosa","editorChecklist":"Lista de tareas","editorToggle":"Marcar como completada","editorUntoggle":"Marcar como pendiente","editorQuoteError":"No se pudo aplicar el formato de cita. Selecciona el texto e inténtalo de nuevo.","editorTrash":"Eliminadas recientemente · Solo lectura","editorLimit":"Este cambio supera el límite de tamaño de la nota (256 KiB).","subfolders":"Subcarpetas","liveNotes":"Notas que se moverán a eliminadas recientemente","trashedNotes":"Notas ya eliminadas recientemente","tags":"Etiquetas","tagHint":"Escribe #ideas o #🌱 y pulsa Espacio para confirmar la etiqueta.","tagAdd":"Añadir etiqueta","tagName":"Nombre de la etiqueta","tagInvalid":"Introduce una sola etiqueta, como ideas, 2026 o 🌱.","duplicate":"Duplicar nota","more":"Más acciones","sort":"Ordenar por","updatedAt":"Fecha de edición","createdAt":"Fecha de creación","desc":"Descendente","asc":"Ascendente","removeTree":"Eliminar carpeta","treePrompt":"Se eliminarán esta carpeta y sus subcarpetas. Las notas pasarán a Eliminadas recientemente y, al restaurarlas, aparecerán en Todas las notas.","expand":"Expandir","collapse":"Contraer","peerHint":"Las carpetas pueden tener hasta cinco niveles. La nueva carpeta se creará al mismo nivel que esta.","childHint":"Ubicación de la nueva carpeta","rootFolder":"En este dispositivo","menuBack":"Volver al menú","noteActions":"Acciones de la nota","renameTag":"Renombrar etiqueta","deleteTag":"Eliminar etiqueta","tagSort":"Ordenar etiquetas","sortByName":"Por nombre","sortByCount":"Por número de notas","tagDeletePrompt":"Se eliminará el texto de la etiqueta de todas las notas activas. Las notas se conservarán.","tagRenameDone":"Etiqueta renombrada","tagDeleted":"Etiqueta eliminada","themeColor":"Color de acento","themeClassic":"Clásico","themeBlueprint":"Océano","themeClay":"Terracota","themeFern":"Bosque","themeIris":"Iris","capture":"Añadir a Notas","captureList":"Elige una nota en Notefold","captureFilter":"Buscar notas","captureLoading":"Cargando notas…","captureEmpty":"Aún no hay notas.","captureNoMatch":"No hay notas coincidentes","captureNew":"Guardar selección como nueva nota","captureTitle":"Nota de la conversación","captureSaving":"Guardando selección…","captureRich":"Conservar listas y formato de texto","capturePlain":"El formato no está disponible. Se guardará como texto sin formato.","captureSaved":"Guardado en","captureDraftError":"No se guardaron los cambios y la selección no se añadió. Inténtalo de nuevo.","captureConflict":"Los cambios entran en conflicto con otros y la selección no se añadió. Resuelve el conflicto en Notas primero.","captureReadError":"No se pudo cargar la lista de notas.","captureWriteError":"No se pudo confirmar el guardado. Revisa Notas antes de reintentar para evitar duplicados.","captureGone":"Esta nota se eliminó o se movió a eliminadas recientemente. Elige otra nota.","captureLong":"La selección o la nota supera el límite de tamaño. Acórtala o elige otra nota.","captureInvalid":"No se admitió el formato de la selección. Reinicia DSH para cargar la actualización y selecciona de nuevo.","captureClose":"Cerrar","menuCreate":"Crear","menuOrganize":"Organizar","menuDanger":"Eliminar","menuField":"Fecha","menuDirection":"Orden","resizeFolders":"Ajustar ancho de carpetas (200–300 px)","resizeList":"Ajustar ancho de notas (200–300 px)","errorMissing":"Este elemento ya no está disponible. Recarga la lista.","errorLimit":"Se alcanzó el límite de tamaño de la nota o de la biblioteca.","errorDuplicate":"Este nombre ya existe. Elige otro.","errorInvalid":"Revisa los datos e inténtalo de nuevo.","errorProtected":"No se puede eliminar ni renombrar la carpeta predeterminada.","errorNotEmpty":"Esta carpeta contiene notas o subcarpetas.","errorTrash":"Restaura esta nota antes de editarla.","errorNotTrash":"Esta nota no está en eliminadas recientemente. Recarga la lista.","editorMore":"Más formato","expandPinned":"Expandir notas fijadas","collapsePinned":"Contraer notas fijadas","expandTags":"Expandir etiquetas","collapseTags":"Contraer etiquetas","sortDefault":"Predeterminado ({field})","sortTitle":"Título"},"fr":{"name":"Notefold","open":"Ouvrir Notefold","folders":"Dossiers","local":"Sur cet appareil","all":"Toutes les notes","trash":"Suppressions récentes","addFolder":"Nouveau dossier","add":"Nouvelle note","search":"Rechercher des notes","clear":"Effacer la recherche","today":"Aujourd’hui","yesterday":"Hier","earlier":"Plus anciennes","pinned":"Épinglées","recent":"Notes","empty":"Aucune note pour le moment","first":"Rédigez votre première note","noHits":"Aucune note correspondante","emptyTrash":"Aucune note supprimée","trashHint":"Les notes supprimées restent ici jusqu’à leur restauration ou leur suppression définitive.","noBody":"Aucun texte supplémentaire","untitled":"Nouvelle note","count":"notes","oneNote":"note","fewNotes":"notes","back":"Revenir aux notes","conversation":"Revenir à la conversation","move":"Déplacer vers un dossier","pin":"Épingler la note","unpin":"Désépingler la note","discard":"Déplacer vers les suppressions récentes","restore":"Restaurer la note","erase":"Supprimer définitivement","erasePrompt":"Cette note sera supprimée définitivement. Cette action est irréversible.","cancel":"Annuler","confirm":"Supprimer","create":"Créer","rename":"Renommer le dossier","remove":"Supprimer le dossier vide","folderName":"Nom du dossier","removePrompt":"Supprimer ce dossier vide ?","save":"Enregistrer","saving":"Enregistrement…","saved":"Enregistré sur cet appareil","retry":"Réessayer","conflict":"Cette note a été modifiée ailleurs. Enregistrez vos modifications dans une copie pour conserver les deux versions.","copy":"Enregistrer une copie","copySuffix":" (copie)","loading":"Ouverture du carnet…","unavailable":"Impossible d’ouvrir le carnet.","toggleFolders":"Afficher les dossiers","list":"Liste des notes","choose":"Sélectionnez une note","editFolder":"Modifier le dossier","moved":"Déplacée vers les suppressions récentes","restored":"Note restaurée","copySaved":"Copie enregistrée","moveDone":"Note déplacée","localOnly":"Carnet local","deleted":"Supprimée","inFolder":"Dossier","actionError":"Impossible de terminer l’action","draftError":"Les modifications n’ont pas été enregistrées","newFolderHint":"Regroupez les notes liées dans un dossier.","tagDone":"Étiquette ajoutée","renameDone":"Dossier renommé","removedFolder":"Dossier supprimé","erased":"Note supprimée définitivement","pinnedDone":"Note épinglée","unpinnedDone":"Note désépinglée","clearNotice":"Fermer la notification","index":"Index des notes","workspace":"Carnet","composeShort":"Nouvelle","scopeSearch":"Rechercher des notes","undo":"Annuler","retrySave":"Réessayer l’enregistrement","refresh":"Recharger","unsaved":"Non enregistré","clearFilter":"Effacer la recherche","emptyFolderHint":"Créez une note pour commencer.","searchHint":"Essayez une expression plus courte ou effacez la recherche.","palette":"Palette","collection":"Bibliothèque","editorTitle":"Titre","editorBody":"Corps de la note","editorPlaceholder":"","editorTagSuggestions":"Étiquettes existantes","editorTagEmpty":"Aucune étiquette correspondante","editorUndo":"Annuler","editorRedo":"Rétablir","editorCut":"Couper","editorCopy":"Copier","editorPaste":"Coller","editorSelectAll":"Tout sélectionner","editorClipboardError":"Le presse-papiers est indisponible. Utilisez le raccourci clavier pour coller.","editorFormat":"Format","editorTools":"Mise en forme du texte","editorType":"Texte","editorLists":"Listes","editorHeading":"Titre","editorSubtitle":"En-tête","editorSubheading":"Sous-titre","editorBodyText":"Corps","editorBold":"Gras","editorItalic":"Italique","editorUnderline":"Souligné","editorStrike":"Barré","editorQuote":"Citation","editorBullets":"Liste à puces","editorDash":"Liste à tirets","editorNumbers":"Liste numérotée","editorColors":"Couleur du texte","editorHighlight":"Couleur de surlignage","editorSize":"Taille du texte","colorDefault":"Par défaut","colorNone":"Aucun","colorBlack":"Noir","colorGray":"Gris","colorRed":"Rouge","colorOrange":"Orange","colorGreen":"Vert","colorBlue":"Bleu","colorPurple":"Violet","colorYellow":"Jaune","colorPink":"Rose","editorChecklist":"Liste de tâches","editorToggle":"Marquer comme terminé","editorUntoggle":"Marquer comme non terminé","editorQuoteError":"Impossible d’appliquer le format de citation. Sélectionnez le texte et réessayez.","editorTrash":"Suppressions récentes · Lecture seule","editorLimit":"Cette modification dépasse la taille maximale de la note (256 Kio).","subfolders":"Sous-dossiers","liveNotes":"Notes à déplacer vers les suppressions récentes","trashedNotes":"Notes déjà dans les suppressions récentes","tags":"Étiquettes","tagHint":"Saisissez #idées ou #🌱, puis appuyez sur Espace pour confirmer l’étiquette.","tagAdd":"Ajouter une étiquette","tagName":"Nom de l’étiquette","tagInvalid":"Saisissez une seule étiquette, comme idées, 2026 ou 🌱.","duplicate":"Dupliquer la note","more":"Autres actions","sort":"Trier par","updatedAt":"Date de modification","createdAt":"Date de création","desc":"Décroissant","asc":"Croissant","removeTree":"Supprimer le dossier","treePrompt":"Ce dossier et ses sous-dossiers seront supprimés. Leurs notes seront placées dans Suppressions récentes, puis visibles dans Toutes les notes après restauration.","expand":"Développer","collapse":"Réduire","peerHint":"Les dossiers peuvent être imbriqués sur cinq niveaux. Le nouveau dossier sera créé au même niveau que celui-ci.","childHint":"Emplacement du nouveau dossier","rootFolder":"Sur cet appareil","menuBack":"Revenir au menu","noteActions":"Actions de la note","renameTag":"Renommer l’étiquette","deleteTag":"Supprimer l’étiquette","tagSort":"Trier les étiquettes","sortByName":"Par nom","sortByCount":"Par nombre de notes","tagDeletePrompt":"Le texte de l’étiquette sera retiré de toutes les notes actives. Les notes seront conservées.","tagRenameDone":"Étiquette renommée","tagDeleted":"Étiquette supprimée","themeColor":"Couleur d’accentuation","themeClassic":"Classique","themeBlueprint":"Océan","themeClay":"Terre cuite","themeFern":"Forêt","themeIris":"Iris","capture":"Ajouter à Notes","captureList":"Choisissez une note dans Notefold","captureFilter":"Rechercher des notes","captureLoading":"Chargement des notes…","captureEmpty":"Aucune note pour le moment.","captureNoMatch":"Aucune note correspondante","captureNew":"Enregistrer la sélection dans une nouvelle note","captureTitle":"Note de la conversation","captureSaving":"Enregistrement de la sélection…","captureRich":"Conserver les listes et la mise en forme","capturePlain":"La mise en forme est indisponible. Enregistrement en texte brut.","captureSaved":"Enregistré dans","captureDraftError":"Les modifications n’ont pas pu être enregistrées. La sélection n’a pas été ajoutée. Réessayez.","captureConflict":"Les modifications sont en conflit avec une autre version. La sélection n’a pas été ajoutée. Résolvez d’abord le conflit dans Notes.","captureReadError":"Impossible de charger la liste des notes.","captureWriteError":"Impossible de confirmer l’enregistrement. Vérifiez Notes avant de réessayer pour éviter les doublons.","captureGone":"Cette note a été supprimée ou déplacée vers les suppressions récentes. Choisissez une autre note.","captureLong":"La sélection ou la note dépasse la taille maximale. Raccourcissez-la ou choisissez une autre note.","captureInvalid":"Le format de cette sélection n’a pas été accepté. Redémarrez DSH pour charger la mise à jour, puis sélectionnez à nouveau.","captureClose":"Fermer","menuCreate":"Créer","menuOrganize":"Organiser","menuDanger":"Supprimer","menuField":"Date","menuDirection":"Ordre","resizeFolders":"Redimensionner les dossiers (200–300 px)","resizeList":"Redimensionner la liste des notes (200–300 px)","errorMissing":"Cet élément n’est plus disponible. Rechargez la liste.","errorLimit":"La limite de taille de la note ou de la bibliothèque est atteinte.","errorDuplicate":"Ce nom existe déjà. Choisissez un autre nom.","errorInvalid":"Vérifiez les informations saisies et réessayez.","errorProtected":"Le dossier par défaut ne peut pas être supprimé ou renommé.","errorNotEmpty":"Ce dossier contient des notes ou des sous-dossiers.","errorTrash":"Restaurez cette note avant de la modifier.","errorNotTrash":"Cette note ne figure pas dans les suppressions récentes. Rechargez la liste.","editorMore":"Autres formats","expandPinned":"Développer les notes épinglées","collapsePinned":"Réduire les notes épinglées","expandTags":"Développer les étiquettes","collapseTags":"Réduire les étiquettes","sortDefault":"Par défaut ({field})","sortTitle":"Titre"},"de":{"name":"Notefold","open":"Notefold öffnen","folders":"Ordner","local":"Auf diesem Gerät","all":"Alle Notizen","trash":"Zuletzt gelöscht","addFolder":"Neuer Ordner","add":"Neue Notiz","search":"Notizen suchen","clear":"Suche löschen","today":"Heute","yesterday":"Gestern","earlier":"Früher","pinned":"Angeheftet","recent":"Notizen","empty":"Noch keine Notizen","first":"Erste Notiz schreiben","noHits":"Keine passenden Notizen","emptyTrash":"Keine gelöschten Notizen","trashHint":"Gelöschte Notizen bleiben hier, bis du sie wiederherstellst oder endgültig löschst.","noBody":"Kein weiterer Text","untitled":"Neue Notiz","count":"Notizen","oneNote":"Notiz","fewNotes":"Notizen","back":"Zurück zu den Notizen","conversation":"Zurück zum Gespräch","move":"In Ordner verschieben","pin":"Notiz anheften","unpin":"Notiz lösen","discard":"Nach „Zuletzt gelöscht“ verschieben","restore":"Notiz wiederherstellen","erase":"Endgültig löschen","erasePrompt":"Diese Notiz wird endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.","cancel":"Abbrechen","confirm":"Löschen","create":"Erstellen","rename":"Ordner umbenennen","remove":"Leeren Ordner löschen","folderName":"Ordnername","removePrompt":"Diesen leeren Ordner löschen?","save":"Speichern","saving":"Wird gespeichert…","saved":"Auf diesem Gerät gespeichert","retry":"Erneut versuchen","conflict":"Diese Notiz wurde anderswo geändert. Speichere deine Änderungen als Kopie, um beide Versionen zu behalten.","copy":"Kopie speichern","copySuffix":" (Kopie)","loading":"Notizbuch wird geöffnet…","unavailable":"Das Notizbuch konnte nicht geöffnet werden.","toggleFolders":"Ordner anzeigen","list":"Notizliste","choose":"Notiz auswählen","editFolder":"Ordner bearbeiten","moved":"Nach „Zuletzt gelöscht“ verschoben","restored":"Notiz wiederhergestellt","copySaved":"Kopie gespeichert","moveDone":"Notiz verschoben","localOnly":"Lokales Notizbuch","deleted":"Gelöscht","inFolder":"Ordner","actionError":"Aktion konnte nicht abgeschlossen werden","draftError":"Änderungen wurden nicht gespeichert","newFolderHint":"Fasse zusammengehörige Notizen in einem Ordner zusammen.","tagDone":"Tag hinzugefügt","renameDone":"Ordner umbenannt","removedFolder":"Ordner gelöscht","erased":"Notiz endgültig gelöscht","pinnedDone":"Notiz angeheftet","unpinnedDone":"Notiz gelöst","clearNotice":"Benachrichtigung schließen","index":"Notizindex","workspace":"Notizbuch","composeShort":"Neu","scopeSearch":"Notizen suchen","undo":"Rückgängig","retrySave":"Erneut speichern","refresh":"Neu laden","unsaved":"Nicht gespeichert","clearFilter":"Suche löschen","emptyFolderHint":"Erstelle eine Notiz, um loszulegen.","searchHint":"Versuche einen kürzeren Suchbegriff oder lösche die Suche.","palette":"Farbpalette","collection":"Bibliothek","editorTitle":"Titel","editorBody":"Notiztext","editorPlaceholder":"","editorTagSuggestions":"Vorhandene Tags","editorTagEmpty":"Keine passenden Tags","editorUndo":"Rückgängig","editorRedo":"Wiederholen","editorCut":"Ausschneiden","editorCopy":"Kopieren","editorPaste":"Einfügen","editorSelectAll":"Alles auswählen","editorClipboardError":"Zwischenablage nicht verfügbar. Verwende die Tastenkombination zum Einfügen.","editorFormat":"Format","editorTools":"Textformatierung","editorType":"Text","editorLists":"Listen","editorHeading":"Titel","editorSubtitle":"Überschrift","editorSubheading":"Unterüberschrift","editorBodyText":"Text","editorBold":"Fett","editorItalic":"Kursiv","editorUnderline":"Unterstrichen","editorStrike":"Durchgestrichen","editorQuote":"Zitat","editorBullets":"Aufzählung","editorDash":"Strichliste","editorNumbers":"Nummerierte Liste","editorColors":"Textfarbe","editorHighlight":"Hervorhebungsfarbe","editorSize":"Textgröße","colorDefault":"Standard","colorNone":"Keine","colorBlack":"Schwarz","colorGray":"Grau","colorRed":"Rot","colorOrange":"Orange","colorGreen":"Grün","colorBlue":"Blau","colorPurple":"Violett","colorYellow":"Gelb","colorPink":"Rosa","editorChecklist":"Checkliste","editorToggle":"Als erledigt markieren","editorUntoggle":"Als unerledigt markieren","editorQuoteError":"Zitatformatierung konnte nicht angewendet werden. Wähle den Text aus und versuche es erneut.","editorTrash":"Zuletzt gelöscht · Schreibgeschützt","editorLimit":"Diese Änderung überschreitet die maximale Notizgröße (256 KiB).","subfolders":"Unterordner","liveNotes":"Nach „Zuletzt gelöscht“ zu verschiebende Notizen","trashedNotes":"Bereits unter „Zuletzt gelöscht“ befindliche Notizen","tags":"Tags","tagHint":"Gib #Ideen oder #🌱 ein und bestätige das Tag mit der Leertaste.","tagAdd":"Tag hinzufügen","tagName":"Tag-Name","tagInvalid":"Gib ein einzelnes Tag ein, zum Beispiel Ideen, 2026 oder 🌱.","duplicate":"Notiz duplizieren","more":"Weitere Aktionen","sort":"Sortieren nach","updatedAt":"Änderungsdatum","createdAt":"Erstellungsdatum","desc":"Absteigend","asc":"Aufsteigend","removeTree":"Ordner löschen","treePrompt":"Dieser Ordner und seine Unterordner werden gelöscht. Die Notizen werden nach Zuletzt gelöscht verschoben und erscheinen nach der Wiederherstellung unter Alle Notizen.","expand":"Aufklappen","collapse":"Zuklappen","peerHint":"Ordner können bis zu fünf Ebenen tief verschachtelt werden. Der neue Ordner wird auf derselben Ebene erstellt.","childHint":"Speicherort des neuen Ordners","rootFolder":"Auf diesem Gerät","menuBack":"Zurück zum Menü","noteActions":"Notizaktionen","renameTag":"Tag umbenennen","deleteTag":"Tag löschen","tagSort":"Tags sortieren","sortByName":"Nach Name","sortByCount":"Nach Notizanzahl","tagDeletePrompt":"Der Tag-Text wird aus allen aktiven Notizen entfernt. Die Notizen selbst bleiben erhalten.","tagRenameDone":"Tag umbenannt","tagDeleted":"Tag gelöscht","themeColor":"Akzentfarbe","themeClassic":"Klassisch","themeBlueprint":"Ozean","themeClay":"Terrakotta","themeFern":"Wald","themeIris":"Iris","capture":"Zu Notizen hinzufügen","captureList":"Notiz in Notefold auswählen","captureFilter":"Notizen suchen","captureLoading":"Notizen werden geladen…","captureEmpty":"Noch keine Notizen.","captureNoMatch":"Keine passenden Notizen","captureNew":"Auswahl als neue Notiz speichern","captureTitle":"Notiz aus dem Gespräch","captureSaving":"Auswahl wird gespeichert…","captureRich":"Listen und Textformatierung beibehalten","capturePlain":"Formatierung nicht verfügbar. Als reinen Text speichern.","captureSaved":"Gespeichert in","captureDraftError":"Die Änderungen konnten nicht gespeichert werden. Die Auswahl wurde nicht hinzugefügt. Versuche es erneut.","captureConflict":"Die Änderungen stehen im Konflikt mit einer anderen Version. Die Auswahl wurde nicht hinzugefügt. Löse zuerst den Konflikt in Notizen.","captureReadError":"Notizliste konnte nicht geladen werden.","captureWriteError":"Speichern konnte nicht bestätigt werden. Prüfe Notizen, bevor du es erneut versuchst, um Duplikate zu vermeiden.","captureGone":"Diese Notiz wurde gelöscht oder nach „Zuletzt gelöscht“ verschoben. Wähle eine andere Notiz.","captureLong":"Die Auswahl oder Notiz überschreitet die Größenbegrenzung. Kürze sie oder wähle eine andere Notiz.","captureInvalid":"Das Format dieser Auswahl wurde nicht akzeptiert. Starte DSH neu, um das Update zu laden, und wähle den Text erneut aus.","captureClose":"Schließen","menuCreate":"Erstellen","menuOrganize":"Organisieren","menuDanger":"Löschen","menuField":"Datum","menuDirection":"Reihenfolge","resizeFolders":"Ordnerbreite ändern (200–300 px)","resizeList":"Notizlistenbreite ändern (200–300 px)","errorMissing":"Dieses Element ist nicht mehr verfügbar. Lade die Liste neu.","errorLimit":"Die Größenbegrenzung der Notiz oder Bibliothek wurde erreicht.","errorDuplicate":"Dieser Name ist bereits vergeben. Wähle einen anderen.","errorInvalid":"Prüfe deine Eingabe und versuche es erneut.","errorProtected":"Der Standardordner kann nicht gelöscht oder umbenannt werden.","errorNotEmpty":"Dieser Ordner enthält Notizen oder Unterordner.","errorTrash":"Stelle diese Notiz vor dem Bearbeiten wieder her.","errorNotTrash":"Diese Notiz befindet sich nicht unter „Zuletzt gelöscht“. Lade die Liste neu.","editorMore":"Weitere Formatierungen","expandPinned":"Angeheftete Notizen ausklappen","collapsePinned":"Angeheftete Notizen einklappen","expandTags":"Tags ausklappen","collapseTags":"Tags einklappen","sortDefault":"Standard ({field})","sortTitle":"Titel"},"ru":{"name":"Notefold","open":"Открыть Notefold","folders":"Папки","local":"На этом устройстве","all":"Все заметки","trash":"Недавно удалённые","addFolder":"Новая папка","add":"Новая заметка","search":"Поиск заметок","clear":"Очистить поиск","today":"Сегодня","yesterday":"Вчера","earlier":"Ранее","pinned":"Закреплённые","recent":"Заметки","empty":"Пока нет заметок","first":"Напишите первую заметку","noHits":"Заметки не найдены","emptyTrash":"Нет удалённых заметок","trashHint":"Удалённые заметки остаются здесь до восстановления или окончательного удаления.","noBody":"Нет дополнительного текста","untitled":"Новая заметка","count":"заметок","oneNote":"заметка","fewNotes":"заметки","back":"Назад к заметкам","conversation":"Назад к беседе","move":"Переместить в папку","pin":"Закрепить заметку","unpin":"Открепить заметку","discard":"Переместить в недавно удалённые","restore":"Восстановить заметку","erase":"Удалить навсегда","erasePrompt":"Заметка будет удалена навсегда. Это действие нельзя отменить.","cancel":"Отмена","confirm":"Удалить","create":"Создать","rename":"Переименовать папку","remove":"Удалить пустую папку","folderName":"Имя папки","removePrompt":"Удалить эту пустую папку?","save":"Сохранить","saving":"Сохранение…","saved":"Сохранено на этом устройстве","retry":"Повторить","conflict":"Эта заметка была изменена в другом месте. Сохраните изменения как копию, чтобы оставить обе версии.","copy":"Сохранить копию","copySuffix":" (копия)","loading":"Открытие блокнота…","unavailable":"Не удалось открыть блокнот.","toggleFolders":"Показать папки","list":"Список заметок","choose":"Выберите заметку","editFolder":"Изменить папку","moved":"Перемещено в недавно удалённые","restored":"Заметка восстановлена","copySaved":"Копия сохранена","moveDone":"Заметка перемещена","localOnly":"Локальный блокнот","deleted":"Удалено","inFolder":"Папка","actionError":"Не удалось выполнить действие","draftError":"Изменения не сохранены","newFolderHint":"Объединяйте связанные заметки в папке.","tagDone":"Тег добавлен","renameDone":"Папка переименована","removedFolder":"Папка удалена","erased":"Заметка удалена навсегда","pinnedDone":"Заметка закреплена","unpinnedDone":"Заметка откреплена","clearNotice":"Закрыть уведомление","index":"Указатель заметок","workspace":"Блокнот","composeShort":"Новая","scopeSearch":"Поиск заметок","undo":"Отменить","retrySave":"Повторить сохранение","refresh":"Перезагрузить","unsaved":"Не сохранено","clearFilter":"Очистить поиск","emptyFolderHint":"Создайте заметку, чтобы начать.","searchHint":"Попробуйте более короткий запрос или очистите поиск.","palette":"Палитра","collection":"Библиотека","editorTitle":"Заголовок","editorBody":"Текст заметки","editorPlaceholder":"","editorTagSuggestions":"Существующие теги","editorTagEmpty":"Теги не найдены","editorUndo":"Отменить","editorRedo":"Повторить","editorCut":"Вырезать","editorCopy":"Копировать","editorPaste":"Вставить","editorSelectAll":"Выделить всё","editorClipboardError":"Буфер обмена недоступен. Используйте сочетание клавиш для вставки.","editorFormat":"Формат","editorTools":"Форматирование текста","editorType":"Текст","editorLists":"Списки","editorHeading":"Заголовок","editorSubtitle":"Раздел","editorSubheading":"Подзаголовок","editorBodyText":"Обычный текст","editorBold":"Полужирный","editorItalic":"Курсив","editorUnderline":"Подчёркнутый","editorStrike":"Зачёркнутый","editorQuote":"Цитата","editorBullets":"Маркированный список","editorDash":"Список с тире","editorNumbers":"Нумерованный список","editorColors":"Цвет текста","editorHighlight":"Цвет выделения","editorSize":"Размер текста","colorDefault":"По умолчанию","colorNone":"Нет","colorBlack":"Чёрный","colorGray":"Серый","colorRed":"Красный","colorOrange":"Оранжевый","colorGreen":"Зелёный","colorBlue":"Синий","colorPurple":"Фиолетовый","colorYellow":"Жёлтый","colorPink":"Розовый","editorChecklist":"Контрольный список","editorToggle":"Отметить как выполненное","editorUntoggle":"Отметить как невыполненное","editorQuoteError":"Не удалось применить формат цитаты. Выделите текст и повторите попытку.","editorTrash":"Недавно удалённые · Только чтение","editorLimit":"Это изменение превышает предельный размер заметки (256 КиБ).","subfolders":"Вложенные папки","liveNotes":"Заметки для перемещения в недавно удалённые","trashedNotes":"Заметки, уже находящиеся в недавно удалённых","tags":"Теги","tagHint":"Введите #идеи или #🌱 и нажмите пробел, чтобы подтвердить тег.","tagAdd":"Добавить тег","tagName":"Имя тега","tagInvalid":"Введите один тег, например идеи, 2026 или 🌱.","duplicate":"Дублировать заметку","more":"Другие действия","sort":"Сортировать по","updatedAt":"Дата изменения","createdAt":"Дата создания","desc":"По убыванию","asc":"По возрастанию","removeTree":"Удалить папку","treePrompt":"Эта папка и её вложенные папки будут удалены. Заметки переместятся в «Недавно удалённые», а после восстановления появятся в разделе «Все заметки».","expand":"Развернуть","collapse":"Свернуть","peerHint":"Папки могут быть вложены на пять уровней. Новая папка будет создана на том же уровне, что и эта.","childHint":"Расположение новой папки","rootFolder":"На этом устройстве","menuBack":"Назад в меню","noteActions":"Действия с заметкой","renameTag":"Переименовать тег","deleteTag":"Удалить тег","tagSort":"Сортировать теги","sortByName":"По имени","sortByCount":"По числу заметок","tagDeletePrompt":"Текст тега будет удалён из всех активных заметок. Сами заметки сохранятся.","tagRenameDone":"Тег переименован","tagDeleted":"Тег удалён","themeColor":"Акцентный цвет","themeClassic":"Классическая","themeBlueprint":"Океан","themeClay":"Терракота","themeFern":"Лес","themeIris":"Ирис","capture":"Добавить в заметки","captureList":"Выберите заметку в Notefold","captureFilter":"Поиск заметок","captureLoading":"Загрузка заметок…","captureEmpty":"Пока нет заметок.","captureNoMatch":"Заметки не найдены","captureNew":"Сохранить выделенное как новую заметку","captureTitle":"Заметка из беседы","captureSaving":"Сохранение выделенного…","captureRich":"Сохранить списки и форматирование","capturePlain":"Форматирование недоступно. Сохранить как обычный текст.","captureSaved":"Сохранено в","captureDraftError":"Не удалось сохранить изменения, поэтому выделенный текст не добавлен. Повторите попытку.","captureConflict":"Изменения конфликтуют с другой версией, поэтому выделенный текст не добавлен. Сначала устраните конфликт в Заметках.","captureReadError":"Не удалось загрузить список заметок.","captureWriteError":"Не удалось подтвердить сохранение. Проверьте Заметки перед повторной попыткой, чтобы избежать дубликатов.","captureGone":"Эта заметка удалена или перемещена в недавно удалённые. Выберите другую заметку.","captureLong":"Выделенный текст или заметка превышает допустимый размер. Сократите текст или выберите другую заметку.","captureInvalid":"Формат выделенного текста не принят. Перезапустите DSH, чтобы загрузить обновление, и повторите выделение.","captureClose":"Закрыть","menuCreate":"Создать","menuOrganize":"Упорядочить","menuDanger":"Удалить","menuField":"Дата","menuDirection":"Порядок","resizeFolders":"Изменить ширину папок (200–300 пикс.)","resizeList":"Изменить ширину списка заметок (200–300 пикс.)","errorMissing":"Этот элемент больше недоступен. Перезагрузите список.","errorLimit":"Достигнут предел размера заметки или библиотеки.","errorDuplicate":"Это имя уже используется. Выберите другое.","errorInvalid":"Проверьте введённые данные и повторите попытку.","errorProtected":"Папку по умолчанию нельзя удалить или переименовать.","errorNotEmpty":"Эта папка содержит заметки или вложенные папки.","errorTrash":"Восстановите эту заметку перед редактированием.","errorNotTrash":"Этой заметки нет в недавно удалённых. Перезагрузите список.","editorMore":"Дополнительное форматирование","expandPinned":"Развернуть закреплённые заметки","collapsePinned":"Свернуть закреплённые заметки","expandTags":"Развернуть теги","collapseTags":"Свернуть теги","sortDefault":"По умолчанию ({field})","sortTitle":"Заголовок"},"pt":{"name":"Notefold","open":"Abrir Notefold","folders":"Pastas","local":"Neste dispositivo","all":"Todas as notas","trash":"Apagadas recentemente","addFolder":"Nova pasta","add":"Nova nota","search":"Pesquisar notas","clear":"Limpar pesquisa","today":"Hoje","yesterday":"Ontem","earlier":"Anteriores","pinned":"Fixadas","recent":"Notas","empty":"Ainda não há notas","first":"Escreva a sua primeira nota","noHits":"Nenhuma nota encontrada","emptyTrash":"Não há notas apagadas","trashHint":"As notas apagadas ficam aqui até serem restauradas ou apagadas definitivamente.","noBody":"Sem texto adicional","untitled":"Nova nota","count":"notas","oneNote":"nota","fewNotes":"notas","back":"Voltar às notas","conversation":"Voltar à conversa","move":"Mover para pasta","pin":"Fixar nota","unpin":"Desafixar nota","discard":"Mover para apagadas recentemente","restore":"Restaurar nota","erase":"Apagar definitivamente","erasePrompt":"Esta nota será apagada definitivamente. Esta ação não pode ser desfeita.","cancel":"Cancelar","confirm":"Apagar","create":"Criar","rename":"Renomear pasta","remove":"Apagar pasta vazia","folderName":"Nome da pasta","removePrompt":"Apagar esta pasta vazia?","save":"Guardar","saving":"A guardar…","saved":"Guardado neste dispositivo","retry":"Tentar novamente","conflict":"Esta nota foi alterada noutro local. Guarde as alterações como cópia para manter ambas as versões.","copy":"Guardar uma cópia","copySuffix":" (cópia)","loading":"A abrir o bloco de notas…","unavailable":"Não foi possível abrir o bloco de notas.","toggleFolders":"Mostrar pastas","list":"Lista de notas","choose":"Selecione uma nota","editFolder":"Editar pasta","moved":"Movida para apagadas recentemente","restored":"Nota restaurada","copySaved":"Cópia guardada","moveDone":"Nota movida","localOnly":"Bloco de notas local","deleted":"Apagada","inFolder":"Pasta","actionError":"Não foi possível concluir a ação","draftError":"As alterações não foram guardadas","newFolderHint":"Agrupe notas relacionadas numa pasta.","tagDone":"Etiqueta adicionada","renameDone":"Pasta renomeada","removedFolder":"Pasta apagada","erased":"Nota apagada definitivamente","pinnedDone":"Nota fixada","unpinnedDone":"Nota desafixada","clearNotice":"Fechar notificação","index":"Índice de notas","workspace":"Bloco de notas","composeShort":"Nova","scopeSearch":"Pesquisar notas","undo":"Desfazer","retrySave":"Tentar guardar novamente","refresh":"Recarregar","unsaved":"Não guardado","clearFilter":"Limpar pesquisa","emptyFolderHint":"Crie uma nota para começar.","searchHint":"Experimente uma expressão mais curta ou limpe a pesquisa.","palette":"Paleta","collection":"Biblioteca","editorTitle":"Título","editorBody":"Corpo da nota","editorPlaceholder":"","editorTagSuggestions":"Etiquetas existentes","editorTagEmpty":"Nenhuma etiqueta encontrada","editorUndo":"Desfazer","editorRedo":"Refazer","editorCut":"Cortar","editorCopy":"Copiar","editorPaste":"Colar","editorSelectAll":"Selecionar tudo","editorClipboardError":"A área de transferência não está disponível. Use o atalho de teclado para colar.","editorFormat":"Formato","editorTools":"Formatação de texto","editorType":"Texto","editorLists":"Listas","editorHeading":"Título","editorSubtitle":"Cabeçalho","editorSubheading":"Subcabeçalho","editorBodyText":"Corpo","editorBold":"Negrito","editorItalic":"Itálico","editorUnderline":"Sublinhado","editorStrike":"Rasurado","editorQuote":"Citação","editorBullets":"Lista com marcas","editorDash":"Lista com travessões","editorNumbers":"Lista numerada","editorColors":"Cor do texto","editorHighlight":"Cor de realce","editorSize":"Tamanho do texto","colorDefault":"Predefinida","colorNone":"Nenhuma","colorBlack":"Preto","colorGray":"Cinzento","colorRed":"Vermelho","colorOrange":"Laranja","colorGreen":"Verde","colorBlue":"Azul","colorPurple":"Roxo","colorYellow":"Amarelo","colorPink":"Rosa","editorChecklist":"Lista de tarefas","editorToggle":"Marcar como concluído","editorUntoggle":"Marcar como não concluído","editorQuoteError":"Não foi possível aplicar o formato de citação. Selecione o texto e tente novamente.","editorTrash":"Apagadas recentemente · Só de leitura","editorLimit":"Esta alteração excede o tamanho máximo da nota (256 KiB).","subfolders":"Subpastas","liveNotes":"Notas a mover para apagadas recentemente","trashedNotes":"Notas já em apagadas recentemente","tags":"Etiquetas","tagHint":"Escreva #ideias ou #🌱 e prima Espaço para confirmar a etiqueta.","tagAdd":"Adicionar etiqueta","tagName":"Nome da etiqueta","tagInvalid":"Introduza uma única etiqueta, como ideias, 2026 ou 🌱.","duplicate":"Duplicar nota","more":"Mais ações","sort":"Ordenar por","updatedAt":"Data de edição","createdAt":"Data de criação","desc":"Decrescente","asc":"Crescente","removeTree":"Apagar pasta","treePrompt":"Esta pasta e as subpastas serão eliminadas. As notas irão para Eliminadas recentemente e, após o restauro, aparecerão em Todas as notas.","expand":"Expandir","collapse":"Recolher","peerHint":"As pastas podem ter até cinco níveis. A nova pasta será criada no mesmo nível desta.","childHint":"Local da nova pasta","rootFolder":"Neste dispositivo","menuBack":"Voltar ao menu","noteActions":"Ações da nota","renameTag":"Renomear etiqueta","deleteTag":"Apagar etiqueta","tagSort":"Ordenar etiquetas","sortByName":"Por nome","sortByCount":"Por número de notas","tagDeletePrompt":"O texto da etiqueta será removido de todas as notas ativas. As notas serão mantidas.","tagRenameDone":"Etiqueta renomeada","tagDeleted":"Etiqueta apagada","themeColor":"Cor de destaque","themeClassic":"Clássico","themeBlueprint":"Oceano","themeClay":"Terracota","themeFern":"Floresta","themeIris":"Íris","capture":"Adicionar às Notas","captureList":"Escolha uma nota em Notefold","captureFilter":"Pesquisar notas","captureLoading":"A carregar notas…","captureEmpty":"Ainda não há notas.","captureNoMatch":"Nenhuma nota encontrada","captureNew":"Guardar seleção como nova nota","captureTitle":"Nota da conversa","captureSaving":"A guardar seleção…","captureRich":"Manter listas e formatação de texto","capturePlain":"A formatação não está disponível. Guardar como texto simples.","captureSaved":"Guardado em","captureDraftError":"Não foi possível guardar as alterações, pelo que a seleção não foi adicionada. Tente novamente.","captureConflict":"As alterações estão em conflito com outra versão e a seleção não foi adicionada. Resolva primeiro o conflito em Notas.","captureReadError":"Não foi possível carregar a lista de notas.","captureWriteError":"Não foi possível confirmar que foi guardado. Verifique Notas antes de tentar novamente para evitar duplicados.","captureGone":"Esta nota foi apagada ou movida para apagadas recentemente. Escolha outra nota.","captureLong":"A seleção ou a nota excede o tamanho máximo. Reduza o texto ou escolha outra nota.","captureInvalid":"O formato desta seleção não foi aceite. Reinicie o DSH para carregar a atualização e selecione novamente.","captureClose":"Fechar","menuCreate":"Criar","menuOrganize":"Organizar","menuDanger":"Apagar","menuField":"Data","menuDirection":"Ordem","resizeFolders":"Ajustar largura das pastas (200–300 px)","resizeList":"Ajustar largura da lista de notas (200–300 px)","errorMissing":"Este item já não está disponível. Recarregue a lista.","errorLimit":"Foi atingido o limite de tamanho da nota ou da biblioteca.","errorDuplicate":"Este nome já existe. Escolha outro.","errorInvalid":"Verifique os dados e tente novamente.","errorProtected":"Não é possível apagar ou renomear a pasta predefinida.","errorNotEmpty":"Esta pasta contém notas ou subpastas.","errorTrash":"Restaure esta nota antes de a editar.","errorNotTrash":"Esta nota não está em apagadas recentemente. Recarregue a lista.","editorMore":"Mais formatação","expandPinned":"Expandir notas fixadas","collapsePinned":"Recolher notas fixadas","expandTags":"Expandir etiquetas","collapseTags":"Recolher etiquetas","sortDefault":"Predefinido ({field})","sortTitle":"Título"}};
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

// Quote structure is owned by this editable root. Never replace the root itself.
function quoteElement(node){return node?.nodeType===1?node:node?.parentElement ?? null;}
function quoteInside(root,node){return !!node && (root===node || root.contains(node));}
function quoteNearest(root,node,selector){const el=quoteElement(node)?.closest(selector);return el && el!==root && root.contains(el)?el:null;}
function quoteContainer(root,node){let quote=quoteNearest(root,node,'blockquote');if(!quote)return null;for(let parent=quoteNearest(root,quote.parentElement,'blockquote');parent;parent=quoteNearest(root,quote.parentElement,'blockquote'))quote=parent;return quote;}
function quoteEmpty(text,hasEmbeddedContent=false){return !hasEmbeddedContent && !String(text ?? '').replace(/\u200b/g,'').trim();}
function quotePlan({collapsed=false,insideQuote=false,empty=false}){
  if(!collapsed)return insideQuote?'merge-selection':'wrap-selection';
  return insideQuote?(empty?'exit-empty-line':'split-quote-line'):'wrap-current-line';
}
function quotePartitions(items,index){if(!Number.isInteger(index)||index<0||index>=items.length)return null;return {before:items.slice(0,index),current:items[index],after:items.slice(index+1)};}
function quoteTextLines(text){return String(text).replace(/\r\n?/g,'\n').split('\n');}
function quotePlaceholderBreak({terminalBreak=false,caretAfter=false}){return terminalBreak && !caretAfter;}
const quoteStructuralTags=new Set(['P','DIV','H1','H2','H3','BLOCKQUOTE','UL','OL']);
function quotePoint(doc,node,offset){const r=doc.createRange();r.setStart(node,offset);r.collapse(true);return r;}
function quoteCaret(doc,node){const r=doc.createRange();r.selectNodeContents(node);r.collapse(true);return r;}
function quoteIndex(node){return Array.prototype.indexOf.call(node.parentNode.childNodes,node);}
const quoteRangeMetadata=new WeakMap();
function quoteTextBreaks(text){return Array.from(String(text).matchAll(/\r\n?|\n/g),match=>({start:match.index,end:match.index+match[0].length}));}
function quoteLineRange(root,node,offset){
  const doc=root.ownerDocument,point=quotePoint(doc,node,offset),block=quoteNearest(root,node,'p,div,h1,h2,h3,li'),scope=block || root;
  const out=doc.createRange();out.selectNodeContents(scope);
  const candidates=[],placeholder=quoteTrailingPlaceholder(Array.from(scope.childNodes));
  for(const br of scope.querySelectorAll('br'))if(br!==placeholder?.node || placeholder?.kind!=='br')candidates.push({start:quotePoint(doc,br.parentNode,quoteIndex(br)),end:quotePoint(doc,br.parentNode,quoteIndex(br)+1),lineBreak:true});
  const walker=doc.createTreeWalker(scope,4);let text;
  while((text=walker.nextNode()))for(const part of quoteTextBreaks(text.data)){
    candidates.push({start:quotePoint(doc,text,part.start),end:quotePoint(doc,text,part.end),lineBreak:true});
    if(candidates.length>10000)throw new Error('too many quote lines');
  }
  if(block && !candidates.length){out.selectNode(block);return out;}
  if(scope===root)for(const child of root.children)if(quoteStructuralTags.has(child.tagName) && !child.contains(node))candidates.push({start:quotePoint(doc,root,quoteIndex(child)),end:quotePoint(doc,root,quoteIndex(child)+1),lineBreak:false});
  let trimBefore=false;
  for(const boundary of candidates){
    if(boundary.end.compareBoundaryPoints(0,point)<=0 && boundary.end.compareBoundaryPoints(0,out)>0){out.setStart(boundary.end.startContainer,boundary.end.startOffset);trimBefore=boundary.lineBreak;}
    const endOfOut=out.cloneRange();endOfOut.collapse(false);
    if(boundary.start.compareBoundaryPoints(0,point)>=0 && boundary.start.compareBoundaryPoints(0,endOfOut)<0){const end=boundary.lineBreak?boundary.end:boundary.start;out.setEnd(end.startContainer,end.startOffset);}
  }
  if(block){
    const before=doc.createRange();before.selectNodeContents(block);before.setEnd(out.startContainer,out.startOffset);
    const after=doc.createRange();after.selectNodeContents(block);after.setStart(out.endContainer,out.endOffset);
    const prefix=before.cloneContents(),suffix=after.cloneContents();
    if(quoteEmpty(prefix.textContent,!!prefix.querySelector('br,ul,ol,input')))out.setStartBefore(block);
    if(quoteEmpty(suffix.textContent,!!suffix.querySelector('br,ul,ol,input')))out.setEndAfter(block);
  }
  quoteRangeMetadata.set(out,{trimBefore});return out;
}
function quoteExpandedRange(root,range){
  const a=quoteLineRange(root,range.startContainer,range.startOffset);
  if(range.collapsed)return a;
  const b=quoteLineRange(root,range.endContainer,range.endOffset),probe=b.cloneRange();
  probe.setEnd(range.endContainer,range.endOffset);
  // A selection ending at the next paragraph's offset zero excludes that line.
  const atNextStart=probe.toString()==='';
  const out=root.ownerDocument.createRange();out.setStart(a.startContainer,a.startOffset);
  out.setEnd(atNextStart?b.startContainer:b.endContainer,atNextStart?b.startOffset:b.endOffset);
  quoteRangeMetadata.set(out,quoteRangeMetadata.get(a) || {});return out;
}
function quoteTrailingPlaceholder(nodes){
  const leaves=[];
  function scan(node){if(node.nodeType===3 && node.data.length || node.nodeType===1 && (node.tagName==='BR'||node.hasAttribute('data-notefold-quote-caret')))leaves.push(node);else for(const child of node.childNodes ?? [])scan(child);}
  for(const node of nodes)scan(node);
  let last=-1;for(let i=leaves.length-1;i>=0;i--){if(!(leaves[i].nodeType===1 && leaves[i].hasAttribute('data-notefold-quote-caret'))){last=i;break;}}
  const terminal=leaves[last],caretAfter=leaves.slice(last+1).some(node=>node.nodeType===1&&node.hasAttribute('data-notefold-quote-caret'));
  const kind=terminal?.nodeName==='BR'?'br':terminal?.nodeType===3 && /(?:\r\n?|\n)$/.test(terminal.data)?'text':null;
  return quotePlaceholderBreak({terminalBreak:!!kind,caretAfter})?{node:terminal,kind}:null;
}
function quoteInlineLines(nodes,doc){
  const ignore=quoteTrailingPlaceholder(nodes),lines=[doc.createDocumentFragment()];
  function append(leaf,path){let parent=lines[lines.length-1];for(const wrapper of path)parent=parent.appendChild(wrapper.cloneNode(false));parent.appendChild(leaf);}
  function visit(node,path){
    if(node.nodeType===3){const value=ignore?.node===node&&ignore.kind==='text'?node.data.replace(/(?:\r\n?|\n)$/,''):node.data;const parts=quoteTextLines(value);parts.forEach((text,index)=>{if(index)lines.push(doc.createDocumentFragment());if(text)append(doc.createTextNode(text),path);});return;}
    if(node.nodeType!==1)return;
    if(node.tagName==='BR'){if(node!==ignore?.node)lines.push(doc.createDocumentFragment());return;}
    if(!node.childNodes.length){append(node.cloneNode(false),path);return;}
    for(const child of node.childNodes)visit(child,[...path,node]);
  }
  for(const node of nodes)visit(node,[]);
  return lines.map(line=>{const p=doc.createElement('p');p.appendChild(line);if(!p.textContent && !p.querySelector('br,input,ul,ol'))p.appendChild(doc.createElement('br'));return p;});
}
function quoteTrimBoundary(fragment){
  const walker=fragment.ownerDocument.createTreeWalker(fragment,5);let node,last=null;
  while((node=walker.nextNode()))if(node.nodeType===3&&node.data.length || node.nodeType===1&&node.tagName==='BR')last=node;
  if(last?.nodeType===3)last.data=last.data.replace(/(?:\r\n?|\n)$/,'');else if(last?.tagName==='BR')last.remove();
}
function quoteNormalize(fragment,doc){
  const output=doc.createDocumentFragment();let inline=[];
  const flush=()=>{if(inline.length){for(const p of quoteInlineLines(inline,doc))output.appendChild(p);inline=[];}};
  function collect(nodes){for(const node of nodes){
    if(node.nodeType===1 && (node.tagName==='UL'||node.tagName==='OL')){
      flush();const list=node.cloneNode(true);
      for(const nested of list.querySelectorAll('blockquote'))nested.replaceWith(...Array.from(nested.childNodes));
      output.appendChild(list);continue;
    }
    if(node.nodeType===1 && quoteStructuralTags.has(node.tagName)){
      flush();
      if(node.querySelector('p,div,h1,h2,h3,blockquote,ul,ol'))collect(Array.from(node.childNodes));
      else for(const p of quoteInlineLines(Array.from(node.childNodes),doc))output.appendChild(p);
      continue;
    }
    inline.push(node);
  }}
  collect(Array.from(fragment.childNodes));flush();
  if(!output.childNodes.length){const p=doc.createElement('p');p.appendChild(doc.createElement('br'));output.appendChild(p);}
  return output;
}
function quoteMarker(doc){const marker=doc.createElement('span');marker.setAttribute('data-notefold-quote-caret','true');return marker;}
function quoteClearMarkers(root){for(const marker of root.querySelectorAll('[data-notefold-quote-caret]'))marker.remove();}
function quoteRangeAtMarker(root,fallback){
  const doc=root.ownerDocument,marker=root.querySelector('[data-notefold-quote-caret]');
  const range=marker?quotePoint(doc,marker.parentNode,quoteIndex(marker)):quoteCaret(doc,fallback);
  quoteClearMarkers(root);return range;
}
function quoteRemove(root,range){
  const quote=quoteContainer(root,range?.startContainer);
  if(!quote || !quoteInside(root,range.commonAncestorContainer))return {handled:false,range:null};
  const doc=root.ownerDocument,collapsed=range.collapsed;quoteClearMarkers(root);
  const end=quoteMarker(doc),finish=range.cloneRange();finish.collapse(false);finish.insertNode(end);
  let start=null;
  if(!collapsed){start=quoteMarker(doc);const begin=range.cloneRange();begin.collapse(true);begin.insertNode(start);}
  quote.replaceWith(...Array.from(quote.childNodes));
  const restored=doc.createRange();
  if(start){restored.setStartAfter(start);restored.setEndBefore(end);}else{restored.setStartBefore(end);restored.collapse(true);}
  quoteClearMarkers(root);return {handled:true,range:restored};
}
function quoteApply(root,range){
  if(!root || !range || !quoteInside(root,range.commonAncestorContainer))return {handled:false,range:null};
  const doc=root.ownerDocument,startQuote=quoteContainer(root,range.startContainer),endQuote=quoteContainer(root,range.endContainer);
  if(startQuote && startQuote===endQuote)return {handled:true,range};
  quoteClearMarkers(root);
  const collapsed=range.collapsed;
  let point=range.cloneRange();
  if(collapsed){const marker=quoteMarker(doc);point.insertNode(marker);point=quotePoint(doc,marker.parentNode,quoteIndex(marker));}
  const expanded=quoteExpandedRange(root,point);
  const before=doc.createRange();before.selectNodeContents(root);before.setEnd(expanded.startContainer,expanded.startOffset);
  const after=doc.createRange();after.selectNodeContents(root);after.setStart(expanded.endContainer,expanded.endOffset);
  const left=before.cloneContents(),right=after.cloneContents();let selected=expanded.cloneContents();
  if(quoteRangeMetadata.get(expanded)?.trimBefore)quoteTrimBoundary(left);
  const common=quoteElement(expanded.commonAncestorContainer);
  if(common && (common.tagName==='UL'||common.tagName==='OL')){const list=common.cloneNode(false);list.appendChild(selected);selected=doc.createDocumentFragment();selected.appendChild(list);}
  const wrap=doc.createElement('blockquote');wrap.appendChild(quoteNormalize(selected,doc));
  // Replace children, not the React-owned editable. Before/after clones retain
  // unselected paragraph/list/paint structure and are never included in the quote.
  root.replaceChildren(left,wrap,right);
  let caret;
  if(collapsed)caret=quoteRangeAtMarker(root,wrap.firstChild);
  else{quoteClearMarkers(root);caret=doc.createRange();caret.selectNodeContents(wrap);caret.collapse(false);}
  return {handled:true,range:caret};
}
function quoteEnter(root,range){
  if(!root || !range || !quoteInside(root,range.commonAncestorContainer))return {handled:false,range:null};
  const quote=quoteContainer(root,range.startContainer);
  if(!quote || quote!==quoteContainer(root,range.endContainer) || quoteNearest(root,range.startContainer,'li'))return {handled:false,range:null};
  if(!range.collapsed){range.deleteContents();range.collapse(true);}
  const doc=root.ownerDocument;quoteClearMarkers(root);
  const marker=quoteMarker(doc);range.insertNode(marker);
  quote.replaceChildren(quoteNormalize(quote,doc));
  const current=quote.querySelector('[data-notefold-quote-caret]');
  const paragraph=quoteNearest(quote,current,'p');
  if(!current || !paragraph)throw new Error('quote caret could not be restored');
  const parts=quotePartitions(Array.from(quote.childNodes),Array.prototype.indexOf.call(quote.childNodes,paragraph));
  const plan=quotePlan({collapsed:true,insideQuote:true,empty:quoteEmpty(paragraph.textContent,!!paragraph.querySelector('ul,ol,input'))});
  if(plan==='exit-empty-line'){
    const left=doc.createElement('blockquote'),right=doc.createElement('blockquote'),outside=doc.createElement('p');outside.appendChild(doc.createElement('br'));
    left.append(...parts.before);right.append(...parts.after);quoteClearMarkers(left);quoteClearMarkers(right);
    const replacement=doc.createDocumentFragment();
    if(!quoteEmpty(left.textContent,!!left.querySelector('ul,ol,li')))replacement.appendChild(left);
    replacement.appendChild(outside);
    if(!quoteEmpty(right.textContent,!!right.querySelector('ul,ol,li')))replacement.appendChild(right);
    quote.replaceWith(replacement);quoteClearMarkers(root);
    return {handled:true,range:quoteCaret(doc,outside)};
  }
  const leftRange=doc.createRange();leftRange.selectNodeContents(paragraph);leftRange.setEndBefore(current);
  const rightRange=doc.createRange();rightRange.selectNodeContents(paragraph);rightRange.setStartAfter(current);
  const left=doc.createElement('p'),right=doc.createElement('p');left.appendChild(leftRange.cloneContents());right.appendChild(rightRange.cloneContents());
  if(!left.textContent && !left.querySelector('br'))left.appendChild(doc.createElement('br'));
  if(!right.textContent && !right.querySelector('br'))right.appendChild(doc.createElement('br'));
  paragraph.replaceWith(left,right);quoteClearMarkers(root);
  return {handled:true,range:quoteCaret(doc,right)};
}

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

const editorEn = {
  editorTitle: 'Title', editorBody: 'Note body', editorPlaceholder: '', editorTagSuggestions: 'Existing tags', editorTagEmpty: 'No matching tags', editorUndo:'Undo', editorRedo:'Redo', editorCut:'Cut', editorCopy:'Copy', editorPaste:'Paste', editorSelectAll:'Select all', editorClipboardError:'Clipboard unavailable. Use the keyboard paste shortcut.',
  editorFormat: 'Format', editorTools: 'Text formatting', editorType: 'Text', editorLists: 'Lists',
  editorHeading: 'Title', editorSubtitle: 'Heading', editorSubheading: 'Subheading', editorBodyText: 'Body', editorBold: 'Bold', editorItalic: 'Italic',
  editorUnderline: 'Underline', editorStrike: 'Strikethrough', editorQuote: 'Quote', editorBullets: 'Bulleted list', editorDash: 'Dash list', editorNumbers: 'Numbered list', editorColors: 'Text color', editorHighlight: 'Highlight color', editorSize: 'Text size', colorDefault:'Default',colorNone:'None',colorBlack:'Black',colorGray:'Gray',colorRed:'Red',colorOrange:'Orange',colorGreen:'Green',colorBlue:'Blue',colorPurple:'Purple',colorYellow:'Yellow',colorPink:'Pink',
  editorChecklist: 'Checklist', editorToggle: 'Mark item complete', editorUntoggle: 'Mark item incomplete',
  editorQuoteError:'Couldn’t apply quote formatting. Select the text and try again.', editorTrash: 'Recently deleted · Read-only', editorLimit: 'This edit exceeds the note size limit (256 KiB).',
};
const editorZh = {
  editorTitle: '标题', editorBody: '笔记正文', editorPlaceholder: '', editorTagSuggestions: '已有标签', editorTagEmpty: '没有匹配的标签', editorUndo:'撤销', editorRedo:'重做', editorCut:'剪切', editorCopy:'复制', editorPaste:'粘贴', editorSelectAll:'全选', editorClipboardError:'无法读取剪贴板，请使用快捷键粘贴。',
  editorFormat: '格式', editorTools: '文本格式', editorType: '文字', editorLists: '列表',
  editorHeading: '标题', editorSubtitle: '小标题', editorSubheading: '副标题', editorBodyText: '正文', editorBold: '粗体', editorItalic: '斜体',
  editorUnderline: '下划线', editorStrike: '删除线', editorQuote: '引用块', editorBullets: '项目符号列表', editorDash: '短划线列表', editorNumbers: '编号列表', editorColors: '文字颜色', editorHighlight:'文字高亮',editorSize:'字号',colorDefault:'默认',colorNone:'无高亮',colorBlack:'黑色',colorGray:'灰色',colorRed:'红色',colorOrange:'橙色',colorGreen:'绿色',colorBlue:'蓝色',colorPurple:'紫色',colorYellow:'黄色',colorPink:'粉色',
  editorChecklist: '核对清单', editorToggle: '标记为已完成', editorUntoggle: '标记为未完成',
  editorQuoteError:'当前引用选区未能安全转换，请重新选择文本。', editorTrash: '最近删除 · 只读', editorLimit: '本次编辑超出了笔记大小限制（256 KiB）。',
};

// Pure input policy shared by desktop keydown and mobile beforeinput. Never parse
// headings: #words remain ordinary text so the notebook's tag index stays intact.
function editorInputRule({ inputType, data = '', prefix = '', list = '', empty = false, atStart = false, beforeCheckbox = false, checkbox = false, collapsed = true, composing = false, modified = false }) {
  if (composing || modified || !collapsed) return null;
  if (checkbox && (inputType === 'deleteContentBackward' || inputType === 'deleteContentForward')) return 'exit-list';
  if (checkbox) return null;
  if (list === 'checklist' && (inputType === 'deleteContentBackward' && (atStart || empty) || inputType === 'deleteContentForward' && (beforeCheckbox || empty))) return 'exit-list';
  if (inputType === 'insertParagraph' && ['ol', 'ul', 'dash', 'checklist'].includes(list)) return empty ? 'exit-list' : 'split-list';
  // Dash and dot are separate list markers, never interchangeable styles.
  if (inputType === 'insertText' && data === ' ' && !list) return prefix === '1.' ? 'ordered' : prefix === '-' ? 'dash' : null;
  return null;
}
function editorListKind(tag, checklist, style) {
  return tag === 'ol' ? 'ol' : tag === 'ul' ? checklist === 'true' ? 'checklist' : style === 'dash' ? 'dash' : 'ul' : '';
}
function editorListAttributes(kind) {
  return kind === 'checklist' ? {'data-checklist':'true'} : kind === 'dash' ? {'data-list-style':'dash'} : {};
}
function editorTagContext(text, offset, tags=[]) {
  const value=String(text??''), at=Math.max(0,Math.min(Number.isFinite(offset)?offset:value.length,value.length));
  const line=value.slice(0,at), match=/(^|[\s>])#([\p{L}\p{M}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200d_\-]*)$/u.exec(line);
  if(!match)return null;
  const query=match[2], known=[...new Set(tags.map(String))];
  return {query,start:at-query.length-1,confirmed:tagSpaceConfirmed(value.slice(at)),suggestions:known.filter(tag=>tag.toLocaleLowerCase().startsWith(query.toLocaleLowerCase()))};
}
function editorTagMatches(text) {
  const matches=[];
  const re=/(^|[\s>])([#＃][\p{L}\p{M}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200d_\-]+)/gu;
  for(const match of String(text??'').matchAll(re)){const token=match[2],start=(match.index??0)+match[1].length;matches.push({start,end:start+token.length,token});}
  return matches;
}
const editorColorPalette = [
  ['default', 'default'], ['gray', '#6b7280'], ['red', '#dc2626'],
  ['orange', '#ea580c'], ['green', '#16a34a'], ['blue', '#2563eb'], ['purple', '#9333ea'],
];
const editorHighlightPalette = [['none','none'],['yellow','#fef08a'],['orange','#fed7aa'],['green','#bbf7d0'],['blue','#bfdbfe'],['pink','#fecdd3'],['purple','#e9d5ff']];
const editorHighlightValues = new Set(editorHighlightPalette.map(([,value])=>value));
const editorColorValues = new Set(editorColorPalette.map(([, value]) => value).filter(Boolean));
function editorPaintValue(value) {
  const raw=String(value ?? '').trim().toLowerCase();
  const match=/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/.exec(raw);
  if(match && match.slice(1).every(n=>Number(n)<=255))return '#'+match.slice(1).map(n=>Number(n).toString(16).padStart(2,'0')).join('');
  return raw;
}
function editorCanonicalColor(value) {
  const raw=editorPaintValue(value),canonical=raw==='#010203'?'default':raw;
  return editorColorValues.has(canonical)?canonical:null;
}
function editorCanonicalHighlight(value) {
  const raw=editorPaintValue(value),canonical=raw==='#010204'?'none':raw;
  return editorHighlightValues.has(canonical)?canonical:null;
}
function editorTailClickPolicy({button=0,modified=false,composing=false,locked=false,excluded=false,dragged=false,y,bodyTop,contentBottom}) {
  return button===0 && !modified && !composing && !locked && !excluded && !dragged &&
    Number.isFinite(y) && Number.isFinite(bodyTop) && Number.isFinite(contentBottom) && y>=bodyTop && y>contentBottom+3;
}
function editorToolbarFits(width, before, after, tools, padding = 0, gaps = 0) {
  return width > 0 && width - before - after - padding - gaps >= tools;
}
function editorListPartitions(items, index) {
  if (!Number.isInteger(index) || index < 0 || index >= items.length) return null;
  return { before: items.slice(0, index), current: items[index], after: items.slice(index + 1) };
}

// Bounded document history includes structural DOM edits and native input alike.
function createEditorHistory(limit=100, byteLimit=4*1024*1024) {
  let entries=[], index=-1, lastGroup='', lastTime=0;
  return {
    reset(value){entries=[value];index=0;lastGroup='';lastTime=0;},
    push(value,group='',now=Date.now()){
      if(entries[index]?.html===value.html)return;
      entries=entries.slice(0,index+1);
      if(group && group===lastGroup && now-lastTime<650 && index>0)entries[index]=value;
      else {entries.push(value);index++;}
      lastGroup=group;lastTime=now;
      while(entries.length>1 && (entries.length>limit || entries.reduce((n,e)=>n+e.html.length*2,0)>byteLimit)){entries.shift();index--;}
    },
    move(delta){const next=index+delta;if(next<0||next>=entries.length)return null;index=next;lastGroup='';return entries[index];},
    bookmark(selection){if(entries[index]){if(JSON.stringify(entries[index].selection)!==JSON.stringify(selection))lastGroup='';entries[index].selection=selection;}},
  };
}

// Logical positions count structural boundaries as well as text. Empty sibling
// paragraphs and soft breaks must never share the previous paragraph's endpoint.
function editorCaretStructural(node){return node.nodeType===1 && /^(P|DIV|LI|UL|OL|BLOCKQUOTE|H[1-6])$/.test(node.nodeName);}
function editorCaretWeight(node){
  if(node.nodeType===3)return node.length;
  if(node.nodeType!==1)return 0;
  if(node.nodeName==='INPUT')return 0;
  if(node.nodeName==='BR')return 1;
  return (editorCaretStructural(node)?2:0)+Array.from(node.childNodes).reduce((sum,child)=>sum+editorCaretWeight(child),0);
}
function editorCaretOffset(root,node,offset){
  let value=node.nodeType===3?offset:(node!==root&&editorCaretStructural(node)?1:0)+Array.from(node.childNodes).slice(0,offset).reduce((sum,child)=>sum+editorCaretWeight(child),0);
  for(let child=node;child!==root&&child.parentNode;child=child.parentNode){
    const parent=child.parentNode;
    for(const sibling of parent.childNodes){if(sibling===child)break;value+=editorCaretWeight(sibling);}
    if(parent!==root&&editorCaretStructural(parent))value++;
  }
  return value;
}
function editorCaretPoint(root,offset){
  function inside(parent,value){
    const children=Array.from(parent.childNodes);
    for(let i=0;i<children.length;i++){
      const node=children[i],weight=editorCaretWeight(node);
      if(!weight)continue;
      if(value===0)return [parent,i];
      if(value<=weight){
        if(node.nodeType===3)return [node,Math.min(value,node.length)];
        if(node.nodeName==='BR')return [parent,i+1];
        if(editorCaretStructural(node)){
          if(value===weight)return [parent,i+1];
          return inside(node,value-1);
        }
        return inside(node,value);
      }
      value-=weight;
    }
    return [parent,children.length];
  }
  return inside(root,Math.max(0,offset));
}

// Walk backwards from the real caret. A text-count roundtrip would collapse
// empty paragraphs and soft breaks into the preceding line's endpoint.
function editorTagStart(scope,node,offset,length){
  let remaining=length;
  while(node){
    if(node.nodeType===3){
      const take=Math.min(offset,remaining);offset-=take;remaining-=take;
      if(!remaining)return [node,offset];
    }else if(offset>0){
      node=node.childNodes[offset-1];
      if(node.nodeName==='BR'||node.nodeName==='INPUT')return null;
      offset=node.nodeType===3?node.length:node.childNodes.length;
      continue;
    }
    if(node===scope)return null;
    const parent=node.parentNode;if(!parent)return null;
    offset=Array.from(parent.childNodes).indexOf(node);node=parent;
  }
  return null;
}

function createEditor(React) {
  const { createElement: h, useState, useRef, useEffect, useLayoutEffect } = React;
  const bodyLimit = 256 * 1024;
  const htmlNS = 'http://www.w3.org/1999/xhtml';
  const tags = new Set('p div br b i u s h1 h2 h3 blockquote ul ol li span'.split(' '));
  const aliases = new Map([['strong', 'b'], ['em', 'i'], ['strike', 's'], ['del', 's'], ['font', 'span']]);
  const discard = new Set('script style template iframe object embed audio video canvas input button select textarea noscript head link meta'.split(' '));

  // Only freshly constructed HTML elements or text nodes cross into the editing surface.
  // A template's content is inert, including its resource URLs and custom elements.
  function cleanChildren(doc, source, target, depth = 0) {
    for (const node of source.childNodes) {
      if (node.nodeType === 3) {
        target.appendChild(doc.createTextNode(node.data));
        continue;
      }
      if (node.nodeType !== 1 || node.namespaceURI !== htmlNS || discard.has(node.localName)) continue;
      const tag = aliases.get(node.localName) || node.localName;
      let parent = target;
      const spanColor = tag === 'span' ? editorCanonicalColor(node.style?.color || node.getAttribute('color') || node.getAttribute('data-color')) : null;
      const spanHighlight = tag === 'span' ? editorCanonicalHighlight(node.style?.backgroundColor || node.getAttribute('data-highlight')) : null;
      const emitTag = tags.has(tag) && tag !== 'span';
      if(tag === 'span') {
        if(spanColor){parent=target.appendChild(doc.createElement('span'));parent.setAttribute('data-color',spanColor);}
        if(spanHighlight){parent=parent.appendChild(doc.createElement('span'));parent.setAttribute('data-highlight',spanHighlight);}
      }
      if (emitTag) {
        parent = doc.createElement(tag);
        if (tag === 'ul') {
          const kind = editorListKind(tag, node.getAttribute('data-checklist'), node.getAttribute('data-list-style'));
          for (const [name, value] of Object.entries(editorListAttributes(kind))) parent.setAttribute(name, value);
        }
        if (tag === 'li' && target.dataset?.checklist === 'true') parent.dataset.checked = String(node.dataset.checked === 'true');
        target.appendChild(parent);
      }
      // Some editing engines and office clipboards represent inline marks using a span.
      if (tag === 'span') {
        const style = node.style;
        const marks = [];
        if (style.fontWeight === 'bold' || Number(style.fontWeight) >= 600) marks.push('b');
        if (style.fontStyle === 'italic') marks.push('i');
        if (style.textDecorationLine.includes('underline')) marks.push('u');
        if (style.textDecorationLine.includes('line-through')) marks.push('s');
        for (const mark of marks) parent = parent.appendChild(doc.createElement(mark));
      }
      if (depth < 96) cleanChildren(doc, node, parent, depth + 1);
      else parent.appendChild(doc.createTextNode(node.textContent || ''));
    }
  }
  function cleanHTML(doc, html) {
    const template = doc.createElement('template');
    template.innerHTML = html;
    const out = doc.createElement('div');
    cleanChildren(doc, template.content, out);
    return out;
  }
  function normalizePaintNodes(root) {
    // Native commands may emit font[color] or span[style]. Convert only our fixed
    // paint values to inert metadata; normal/default paint is theme-relative.
    for(const node of root.querySelectorAll('span,font')) {
      const nativeColor=node.style.color || node.getAttribute('color');
      if(nativeColor){const color=editorCanonicalColor(nativeColor);node.removeAttribute('color');node.style.removeProperty('color');if(color)node.setAttribute('data-color',color);else node.removeAttribute('data-color');}
      const nativeHighlight=node.style.backgroundColor;
      if(nativeHighlight){const value=editorCanonicalHighlight(nativeHighlight);node.style.removeProperty('background-color');if(value)node.setAttribute('data-highlight',value);else node.removeAttribute('data-highlight');}
    }
  }
  function ensureCaretPlaceholders(root){
    for(const node of root.querySelectorAll('p,div,li,h1,h2,h3')){
      if(!node.textContent && !node.querySelector('br,ul,ol,blockquote,p,div,h1,h2,h3'))node.replaceChildren(root.ownerDocument.createElement('br'));
    }
  }
  function bodyValue(root) {
    const out = root.ownerDocument.createElement('div');
    cleanChildren(root.ownerDocument, root, out);
    return out.innerHTML === '<br>' ? '' : out.innerHTML;
  }
  function localRange(root) {
    const selection = root.ownerDocument.getSelection();
    if (!selection?.rangeCount) return null;
    const range = selection.getRangeAt(0);
    return root.contains(range.commonAncestorContainer) ? range : null;
  }
  function placeRange(doc, range) {
    const sel = doc.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
  function nearest(root, node, selector) {
    const element = (node?.nodeType === 1 ? node : node?.parentElement)?.closest(selector);
    return element && root.contains(element) ? element : null;
  }
  function textOffset(root, node, offset) {
    const range = root.ownerDocument.createRange();
    range.selectNodeContents(root);
    range.setEnd(node, offset);
    return range.toString().length;
  }
  function textPoint(root, offset) {
    const walker = root.ownerDocument.createTreeWalker(root, 4 /* SHOW_TEXT */);
    let node;
    while ((node = walker.nextNode())) {
      if (offset <= node.length) return [node, offset];
      offset -= node.length;
    }
    return [root, root.childNodes.length];
  }
  // Checkboxes are native controls for mouse, keyboard and accessibility. They exist
  // only in the view. The persisted data is strictly <ul data-checklist> / <li data-checked>.
  function updateChecks(root, locked, t) {
    const items = root.querySelectorAll('ul[data-checklist="true"] > li');
    for (const input of root.querySelectorAll('input.notefold-check')) {
      const li = input.parentElement;
      if (!li.matches('ul[data-checklist="true"] > li') || li.firstChild !== input) input.remove();
    }
    const caret = localRange(root)?.cloneRange();
    const caretItem = caret?.collapsed ? nearest(root, caret.startContainer, 'li') : null;
    const caretAtStart = caretItem && textOffset(caretItem, caret.startContainer, caret.startOffset) === 0;
    for (const li of items) {
      let input = li.firstChild;
      if (!input?.matches?.('input.notefold-check')) {
        input = root.ownerDocument.createElement('input');
        input.type = 'checkbox';
        input.className = 'notefold-check';
        input.contentEditable = 'false';
        li.prepend(input);
      }
      const checked = li.dataset.checked === 'true';
      input.checked = checked;
      input.disabled = locked;
      input.setAttribute('aria-label', [t(checked ? 'editorUntoggle' : 'editorToggle'), li.firstChild.nextSibling ? li.textContent.trim().slice(0, 80) : ''].filter(Boolean).join(' · '));
      // A newly prepended non-editable checkbox must never sit after the caret.
      // Keep empty items editable using a normal <br>, not persisted sentinel text.
      if (!input.nextSibling) li.appendChild(root.ownerDocument.createElement('br'));
    }
    if (caretAtStart && caretItem.matches('ul[data-checklist="true"] > li')) {
      const next = root.ownerDocument.createRange();
      next.setStartAfter(caretItem.firstChild); next.collapse(true);
      placeRange(root.ownerDocument, next);
    }
  }

  const paths = {
    editorQuote: ['M4 5h6v6H7l-1 6H3l1-6V5Z M14 5h6v6h-3l-1 6h-3l1-6V5Z'],
    editorBullets: ['M9 6h12M9 12h12M9 18h12', 'M3.5 6h.7M3.5 12h.7M3.5 18h.7'],
    editorDash: ['M10 6h11M10 12h11M10 18h11', 'M2 6h4M2 12h4M2 18h4'],
    editorNumbers: ['M10 6h11M10 12h11M10 18h11', 'M3 5l1.5-1v5M3 9h3M3 15c1-2 4-2 3 0-.5 1-2 2.5-3 3.5h3'],
    editorChecklist: ['M10 6h11M10 17h11M2 6l2 2 3-4', 'M7 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z'],
  };
  function glyph(key) {
    if (!paths[key]) return h('span', { 'aria-hidden': true, className: 'notefold-tool-glyph' }, ({ editorBold: 'B', editorItalic: 'I', editorUnderline: 'U', editorStrike:'S', editorHeading: 'Aa' })[key]);
    return h('svg', { width: 19, height: 19, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, paths[key].map((d, i) => h('path', { d, key: i })));
  }
  const css = `
.notefold-editor { --notefold-editor-accent: var(--tint, var(--dsw-alias-brand-primary)); box-sizing: border-box; display: flex; flex-direction: column; flex: 1 1 auto; min-width: 0; min-height: 0; height: 100%; position: relative; container: notefoldeditor / inline-size; background: var(--editor-surface); color: var(--dsw-alias-label-primary); font-family: inherit; }
.notefold-editor > .notefold-toolbar { position:relative;flex:none;display:flex;flex-wrap:nowrap;gap:8px;min-width:0;min-height:52px;height:auto;z-index:2;overflow:visible;align-items:flex-start; }
.notefold-editor > .notefold-toolbar .notefold-quickbar { flex:1 1 auto;min-width:0;overflow:visible; }
.notefold-editor > .notefold-toolbar .notefold-quickbar::-webkit-scrollbar{display:none;}
@container notefoldeditor (max-width:760px){.notefold-editor > .notefold-toolbar{gap:4px;}.notefold-editor .notefold-header-before{flex:0 1 28%;}.notefold-editor .notefold-header-after{flex:0 0 auto;}}
.notefold-editor .notefold-header-before { display: flex; align-items: center; gap: 8px; min-width: 0; width: 20%; max-width: 160px; flex: 0 1 20%; }
.notefold-editor .notefold-header-after { display: flex; align-items: center; gap: 8px; min-width: 0; margin-inline-start: auto; flex: none; }
.notefold-editor .notefold-header-before:empty, .notefold-editor .notefold-header-after:empty { display: none; }
.notefold-editor .notefold-header-before .notefold-crumb { min-width: 0; overflow: hidden; }
.notefold-editor .notefold-header-after .notefold-status { white-space: nowrap; }
@container notefoldeditor (max-width: 440px) {
  .notefold-editor > .notefold-toolbar { padding-inline: 8px; gap: 5px; }
  .notefold-editor .notefold-header-before { width: 44px; min-width: 44px; flex: 0 0 44px; }
  .notefold-editor .notefold-header-before .notefold-crumb { display: none; }
  .notefold-editor .notefold-format-toggle > span { display: none; }
  .notefold-editor .notefold-header-after { gap: 4px; }
  .notefold-editor .notefold-header-after .notefold-status > span { display: none; }
}
@container notefoldeditor (max-width: 260px) { .notefold-editor .notefold-header-after .notefold-status > svg { display: none; } }
.notefold-editor .notefold-format-seat { position: relative; min-width: 0; flex: none; }
.notefold-editor .notefold-format-toggle, .notefold-editor .notefold-tool { display: inline-flex; align-items: center; justify-content: center; width: 36px; min-width: 36px; min-height: 36px; padding: 0; border: 1px solid transparent; border-radius: 5px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; cursor: pointer; flex: none; }
.notefold-editor .notefold-format-toggle { width: auto; gap: 5px; padding-inline: 8px; font-size: 13px; font-weight: 550; }
.notefold-editor .notefold-format-toggle[hidden] { display: none; }
.notefold-editor .notefold-format-toggle[aria-expanded=true], .notefold-editor .notefold-tool[aria-pressed=true] { border-color: var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); }
.notefold-editor .notefold-tool:hover, .notefold-editor .notefold-format-toggle:hover { background: var(--dsw-alias-bg-layer-2); }
.notefold-editor .notefold-format-panel { display:flex;flex-direction:column;align-items:stretch;width:350px;gap:10px; }
.notefold-editor .notefold-format-row { display:flex;align-items:center;flex-wrap:wrap;gap:4px; }
.notefold-editor .notefold-paint-group { padding-top:7px;border-top:1px solid var(--dsw-alias-border-l1); }
.notefold-editor .notefold-paint-label { display:block;margin:0 3px 5px;font-size:12px;color:var(--dsw-alias-label-secondary); }
.notefold-editor .notefold-paint-swatches { display:flex;flex-wrap:wrap;gap:4px; }
.notefold-editor .notefold-format-section { display: inline-flex; align-items: center; gap: 2px; padding-inline: 3px; border-inline-end: 1px solid var(--dsw-alias-border-l1); }
.notefold-editor .notefold-size-selector { display: inline-flex; align-items: center; gap: 4px; padding-inline: 5px; border-inline-end: 1px solid var(--dsw-alias-border-l1); }
.notefold-editor .notefold-size-selector span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.notefold-editor .notefold-size-selector select { min-height: 34px; max-width: 116px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 5px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); padding-inline: 6px; font: inherit; font-size: 12px; }
.notefold-editor .notefold-size-selector select:focus-visible { outline: 2px solid var(--notefold-editor-accent); outline-offset: -2px; }
.notefold-editor .notefold-color-section { border-inline-end: 0; gap: 5px; padding-inline: 6px; }
.notefold-editor .notefold-format-panel[data-collapsed=true] { position: absolute; top: calc(100% + 6px); inset-inline-start: 0; z-index: 10; padding: 6px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: var(--popover-surface,var(--dsw-alias-bg-overlay)); box-shadow: var(--dsw-elevation-panel); max-width: var(--notefold-tools-available, 300px); max-height: var(--notefold-tools-height, 260px); overflow: auto; overscroll-behavior: contain; flex-wrap: wrap; }
.notefold-editor[data-paint-placement=up] .notefold-format-panel[data-collapsed=true] { top:auto; bottom:calc(100% + 6px); }
.notefold-editor .notefold-format-panel[data-collapsed=true][data-open=false] { visibility: hidden; pointer-events: none; }
.notefold-editor :is(button, input[type=checkbox]):focus-visible { outline: 2px solid var(--notefold-editor-accent); outline-offset: 2px; }
/* Text editing is a sheet, not a framed form. Text fields match :focus-visible even after a mouse click. */
.notefold-editor .notefold-sheet :is(.notefold-note-title,.notefold-body):is(:focus,:focus-visible) { outline: none; border: 0; box-shadow: none; caret-color: var(--notefold-editor-accent); }
.notefold-editor .notefold-tool-glyph { font-size: 16px; line-height: 1; }
.notefold-editor .notefold-tool[data-tool=editorHeading] .notefold-tool-glyph { font-weight: 550; letter-spacing: -.05em; }
.notefold-editor .notefold-tool[data-tool=editorBold] .notefold-tool-glyph { font-weight: 750; }
.notefold-editor .notefold-tool[data-tool=editorItalic] .notefold-tool-glyph { font-family: Georgia, serif; font-style: italic; }
.notefold-editor .notefold-tool[data-tool=editorUnderline] .notefold-tool-glyph { text-decoration: underline; text-underline-offset: 2px; }
.notefold-editor .notefold-editor-scroll { container-type: inline-size; flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; }
.notefold-editor .notefold-editor-scroll > .notefold-sheet { --gutter: clamp(16px, 5cqw, 44px); width: 100%; max-width: 900px; min-height: 100%; box-sizing: border-box; display:flex;flex-direction:column;margin: 0 auto; padding: 7px var(--gutter) 56px; font-size: 16px; }
.notefold-editor .notefold-note-time { display: block; min-width: 0; margin: 0 0 8px; color: var(--dsw-alias-label-secondary); text-align: center; font: inherit; font-size: 12px; line-height: 1.5; font-variant-numeric: tabular-nums; }
.notefold-editor .notefold-sheet .notefold-note-title { display: block; width: 100%; min-height: 44px; box-sizing: border-box; padding: 0; margin: 0 0 14px; border: 0; border-radius: 0; box-shadow: none; color: inherit; background: transparent; font-family: inherit; font-size: clamp(24px, 3cqw, 28px); font-weight: 700; line-height: 1.25; letter-spacing: -.025em; }
.notefold-editor .notefold-body { display: block; position: relative; flex:1;min-height: 10em; font-size: 16px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; caret-color: var(--notefold-editor-accent); }
 .notefold-editor .notefold-tag-suggestions { position:absolute; z-index:14; inset-inline-start:var(--gutter); max-height:240px;overflow:auto;overscroll-behavior:contain;min-width:180px; max-width:min(280px,calc(100% - 32px)); padding:5px; border:1px solid var(--dsw-alias-border-l1); border-radius:9px; background:var(--popover-surface,var(--dsw-alias-bg-overlay)); box-shadow:var(--dsw-elevation-panel); }
 .notefold-editor .notefold-tag-suggestions button { display:block; width:100%; min-height:34px; padding:6px 9px; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-primary); text-align:start; }
 .notefold-editor .notefold-tag-suggestions button[aria-selected=true],.notefold-editor .notefold-tag-suggestions button:hover,.notefold-editor .notefold-tag-suggestions button:focus-visible { background:var(--wash); }
 .notefold-editor .notefold-body [data-notefold-tag=active] { color:var(--dsw-alias-label-secondary); }
 .notefold-editor .notefold-body [data-notefold-tag=confirmed] { color:var(--notefold-editor-accent); }
.notefold-editor .notefold-body[data-empty=true]::before { content: none; }
.notefold-editor .notefold-body p, .notefold-editor .notefold-body h1, .notefold-editor .notefold-body h2, .notefold-editor .notefold-body h3 { margin: 0; }
.notefold-editor .notefold-body h1 { font-size: 1.7em; line-height: 1.3; }
.notefold-editor .notefold-body h2 { font-size: 1.35em; line-height: 1.45; }
.notefold-editor .notefold-tool[data-tool=editorStrike] .notefold-tool-glyph { text-decoration:line-through; }
.notefold-editor .notefold-body h3 { font-size:1.15em;line-height:1.5;font-weight:600; }
.notefold-editor .notefold-body :is(span,font)[data-color=default] { color:var(--dsw-alias-label-primary); }
.notefold-editor .notefold-body :is(span,font)[data-color='#000000'] { color: #000000; }
.notefold-editor .notefold-body :is(span,font)[data-color='#6b7280'] { color: #6b7280; }
.notefold-editor .notefold-body :is(span,font)[data-color='#dc2626'] { color: #dc2626; }
.notefold-editor .notefold-body :is(span,font)[data-color='#ea580c'] { color: #ea580c; }
.notefold-editor .notefold-body :is(span,font)[data-color='#16a34a'] { color: #16a34a; }
.notefold-editor .notefold-body :is(span,font)[data-color='#2563eb'] { color: #2563eb; }
.notefold-editor .notefold-body :is(span,font)[data-color='#9333ea'] { color: #7e22ce; }
/* Keep stored semantic colors stable while rendering accessible foregrounds. */
.notefold-editor .notefold-body :is(span,font)[data-color='#ea580c'] { color: #c2410c; }
.notefold-editor .notefold-body :is(span,font)[data-color='#16a34a'] { color: #15803d; }
.notefold-editor .notefold-body :is(span,font)[data-color='#16a34a'] :is(span,font)[data-highlight='#bbf7d0'],.notefold-editor .notefold-body :is(span,font)[data-color='#16a34a'] :is(span,font)[data-highlight='#bfdbfe'] { color: #166534; }
.notefold-editor .notefold-body :is(span,font)[data-highlight=none] { background-color:var(--dsw-alias-bg-base); }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#fed7aa'] { background-color:#fed7aa; color:#402a13; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#fef08a'] { background-color:#fef08a; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#bbf7d0'] { background-color:#bbf7d0; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#bfdbfe'] { background-color:#bfdbfe; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#fecdd3'] { background-color:#fecdd3; }
.notefold-editor .notefold-body :is(span,font)[data-highlight='#e9d5ff'] { background-color:#e9d5ff; }
.notefold-editor .notefold-color-dot { display:grid;place-items:center;flex:none;width:34px;height:34px;min-width:34px;min-height:34px;padding:5px;border-radius:5px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer; }
.notefold-editor .notefold-color-letter { display:block;font-weight:750;font-size:18px;line-height:1; }
.notefold-editor .notefold-color-letter[data-paint=default] { color:var(--dsw-alias-label-primary); }
.notefold-editor .notefold-color-chip { display:block;width:20px;height:20px;border-radius:4px;border:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 28%,transparent); }
.notefold-editor .notefold-color-chip[data-paint=none] { background:var(--dsw-alias-bg-base); }
@media(any-pointer:coarse){.notefold-editor .notefold-color-dot,.notefold-editor .notefold-size-selector select { min-width:44px;min-height:44px; }}
.notefold-editor .notefold-color-dot[aria-pressed=true] { outline: 2px solid var(--notefold-editor-accent); outline-offset: 2px; }
.notefold-editor .notefold-body blockquote { margin: .5em 0; padding-inline-start: 12px; border-inline-start: 3px solid var(--notefold-editor-accent); }
.notefold-editor .notefold-body ul, .notefold-editor .notefold-body ol { padding-inline-start: 1.6em; margin: .2em 0; }
.notefold-editor .notefold-body ul { list-style: disc; } .notefold-editor .notefold-body ol { list-style: decimal; }
.notefold-editor .notefold-body ul[data-list-style=dash] { list-style-type: '–  '; }
.notefold-editor .notefold-body ul[data-checklist=true] { list-style: none; padding-inline-start: 0; }
.notefold-editor .notefold-body ul[data-checklist=true] > li { position: relative; min-height: 30px; padding-block: 2px; padding-inline-start: 32px; }
.notefold-editor .notefold-body ul[data-checklist=true] > li[data-checked=true] { color: var(--dsw-alias-label-secondary); text-decoration: line-through; }
.notefold-editor .notefold-check { appearance: none; cursor: pointer; box-sizing: border-box; position: absolute; inset-inline-start: 0; top: 0; width: 30px; height: 30px; margin: 0; padding: 0; border: 0; border-radius: 4px; background: transparent; }
.notefold-editor .notefold-check::before { content: ''; position: absolute; inset: 6px; border: 1.5px solid var(--dsw-alias-label-secondary); border-radius: 50%; }
.notefold-editor .notefold-check:checked::before { background: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-label-primary); }
.notefold-editor .notefold-check:checked::after { content: ''; position: absolute; left: 12px; top: 9px; height: 9px; width: 5px; border: solid var(--dsw-alias-bg-base); border-width: 0 2px 2px 0; transform: rotate(43deg); }
@media (forced-colors: active) { .notefold-editor .notefold-check { appearance: auto; } .notefold-editor .notefold-check::before, .notefold-editor .notefold-check::after { display: none; } }
.notefold-editor .notefold-check:disabled { cursor: default; }
@media (pointer: coarse) { .notefold-editor .notefold-tool, .notefold-editor .notefold-format-toggle { min-width: 44px; min-height: 44px; } }
.notefold-editor .notefold-editor-notice { color: var(--dsw-alias-label-secondary); font-size: 12px; padding: 8px 16px; }
.notefold-editor .notefold-editor-error { color: var(--dsw-alias-state-error-primary); }
.notefold-editor .notefold-edit-menu { position:absolute; z-index:40; min-width:148px; padding:5px; border:1px solid var(--dsw-alias-border-l1); border-radius:9px; background:var(--popover-surface,var(--dsw-alias-bg-overlay)); box-shadow:var(--dsw-elevation-panel); }
.notefold-editor .notefold-edit-menu button { display:block; width:100%; min-height:32px; padding:6px 10px; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-primary); text-align:start; font:inherit; }
.notefold-editor .notefold-edit-menu button:hover,.notefold-editor .notefold-edit-menu button:focus-visible { background:var(--wash); }
`;

  return function Editor({ note, onChange, t, locale, focusTitle, headerBefore = null, headerAfter = null, tags = [] }) {
    const editorRoot = useRef(null), header = useRef(null), before = useRef(null), after = useRef(null);
    const title = useRef(null);
    const body = useRef(null);
    const savedRange = useRef(null);
    const history=useRef(createEditorHistory()), replaying=useRef(false);
    const tagsRef=useRef(tags);tagsRef.current=tags;
    const tagDismissed=useRef(false);
    const [tagIndex,setTagIndex]=useState(0);
    const tagId=React.useId();
    const [tagPosition,setTagPosition]=useState({left:16,top:118});
    const composing = useRef({ title: false, body: false });
    const last = useRef({ title: null, body: null });
    const pending = useRef({ title: false, body: false });
    const handledKey = useRef(null);
    const tailPointer = useRef(null);
    const formatToggle = useRef(null);
    const formatPanel = useRef(null);
    const formatId = React.useId();
    const [formatsOpen, setFormatsOpen] = useState(false);
    const [paintPlacement, setPaintPlacement] = useState('down');
     const formatsCollapsed = true;
    const [active, setActive] = useState('');
    const [activeColor, setActiveColor] = useState('default');
    const [activeHighlight,setActiveHighlight]=useState('none');
    const [activeBlock,setActiveBlock]=useState('p');
    const [tagContext,setTagContext]=useState(null);
     const tagFrame=useRef(0);
     const [editMenu,setEditMenu]=useState(null);
     const [overLimit, setOverLimit] = useState(false);
    const [interactionError,setInteractionError]=useState('');
    const paintSeat=useRef(null);
    const locked = note.deletedAt != null;

    function setBody(clean) {
      const root = body.current;
      const doc = root.ownerDocument;
      const sel = doc.getSelection();
      const bookmark = doc.activeElement === root && localRange(root)
        ? [editorCaretOffset(root, sel.anchorNode, sel.anchorOffset), editorCaretOffset(root, sel.focusNode, sel.focusOffset)] : null;
      const fragment = doc.createDocumentFragment();
      while (clean.firstChild) fragment.appendChild(clean.firstChild);
      root.replaceChildren(fragment);
      ensureCaretPlaceholders(root);
      updateChecks(root, locked, t);
      root.dataset.empty = String(!root.textContent && !root.querySelector('li,h1,h2,h3') && root.childNodes.length <= 1);
      savedRange.current = null;
      if (bookmark) sel.setBaseAndExtent(...editorCaretPoint(root, bookmark[0]), ...editorCaretPoint(root, bookmark[1]));
    }
    // Parent keys by note.id. Track acknowledgments per field, so a server title
    // change still lands during a body edit, and stale echoes never move the caret.
    function tagAtCaret(range){
      if(!range?.collapsed)return null;
      const root=body.current,block=nearest(root,range.startContainer,'p,div,li,h1,h2,h3,blockquote')||root;
      const local=textOffset(block,range.startContainer,range.startOffset);
      const context=editorTagContext(block.textContent,local,tagsRef.current);
      if(context)context.start+=textOffset(root,block,0);
      return context;
    }
    function refreshTagPresentation() {
      const root=body.current;if(!root||locked)return;
      const sel=root.ownerDocument.getSelection(),range=localRange(root);
      const bookmark=range?[editorCaretOffset(root,sel.anchorNode,sel.anchorOffset),editorCaretOffset(root,sel.focusNode,sel.focusOffset)]:null;
      let changed=false;
      const confirmation=(node,end)=>{
        const block=nearest(root,node,'p,div,li,h1,h2,h3,blockquote')||root;
        const tail=root.ownerDocument.createRange();tail.selectNodeContents(block);
        if(node.nodeType===3)tail.setStart(node,end);else tail.setStartAfter(node);
        const fragment=tail.cloneContents();
        const leading=node=>{if(node.nodeType===3)return node.data;if(node.nodeName==='BR'||/^(P|DIV|LI|H[1-6]|BLOCKQUOTE)$/.test(node.nodeName))return '\n';for(const child of node.childNodes){const value=leading(child);if(value)return value;}return '';};
        return tagSpaceConfirmed(leading(fragment))?'confirmed':'active';
      };
      // Existing valid decorations keep their text nodes and native typing state.
      for(const span of Array.from(root.querySelectorAll('[data-notefold-tag]'))){
        const matches=editorTagMatches(span.textContent||'');
        if(matches.length===1&&matches[0].start===0&&matches[0].end===span.textContent.length){span.dataset.notefoldTag=confirmation(span);continue;}
        span.replaceWith(...span.childNodes);changed=true;
      }
      const walker=root.ownerDocument.createTreeWalker(root,4),nodes=[];let node;
      while((node=walker.nextNode()))if(!node.parentElement?.closest('[data-notefold-tag]'))nodes.push(node);
      for(const textNode of nodes){
        const data=textNode.data,matches=editorTagMatches(data);if(!matches.length)continue;
        const fragment=root.ownerDocument.createDocumentFragment();let cursor=0;
        for(const match of matches){
          if(match.start>cursor)fragment.appendChild(root.ownerDocument.createTextNode(data.slice(cursor,match.start)));
          const span=root.ownerDocument.createElement('span');span.dataset.notefoldTag=confirmation(textNode,match.end);span.textContent=match.token;fragment.appendChild(span);cursor=match.end;
        }
        if(cursor<data.length)fragment.appendChild(root.ownerDocument.createTextNode(data.slice(cursor)));
        textNode.replaceWith(fragment);changed=true;
      }
      if(changed&&bookmark)sel.setBaseAndExtent(...editorCaretPoint(root,bookmark[0]),...editorCaretPoint(root,bookmark[1]));
      const current=localRange(root);setTagContext(!tagDismissed.current&&current?.collapsed?tagAtCaret(current):null);
    }
     function scheduleTagPresentation() {
        const root=body.current;if(!root||locked)return;
        const win=root.ownerDocument.defaultView;
        if(tagFrame.current){win?.cancelAnimationFrame?.(tagFrame.current);tagFrame.current=0;}
        const run=()=>{tagFrame.current=0;if(!body.current||locked||composing.current.body)return;refreshTagPresentation();};
        tagFrame.current=win?.requestAnimationFrame?win.requestAnimationFrame(run):setTimeout(run,0);
      }
      function chooseTag(tag) {
        const root=body.current,current=localRange(root);if(locked||!current?.collapsed)return;
        const context=tagAtCaret(current);if(!context||!context.suggestions.includes(tag))return;
        const scope=nearest(root,current.startContainer,'p,div,li,h1,h2,h3,blockquote')||root;
        const start=editorTagStart(scope,current.startContainer,current.startOffset,context.query.length+1);if(!start)return;
        const range=current.cloneRange();range.setStart(...start);
        if(range.toString()!=='#'+context.query)return;
        range.deleteContents();
        const token=root.ownerDocument.createTextNode('#'+tag+' ');range.insertNode(token);
        // Explicitly place the caret after the inserted node, never at the old
        // Range end (which can now refer to a split text or parent boundary).
        range.setStartAfter(token);range.collapse(true);root.focus({preventScroll:true});placeRange(root.ownerDocument,range);
        savedRange.current=range.cloneRange();tagDismissed.current=true;setTagContext(null);commit('body');scheduleTagPresentation();
      }

     function receive(field, value) {
      if (composing.current[field] && !locked) return;
      const root = body.current;
      let clean;
      if (field === 'body' && value !== last.current.body) {
        clean = cleanHTML(root.ownerDocument, value);
        value = clean.innerHTML === '<br>' ? '' : clean.innerHTML;
      }
      if (value === last.current[field]) {
        pending.current[field] = false;
        if (!locked) return;
      }
      if (pending.current[field] && !locked) return;
      pending.current[field] = false;
      last.current[field] = value;
      if (field === 'body') {setBody(clean || cleanHTML(root.ownerDocument, value));history.current.reset({html:value,selection:[0,0]});scheduleTagPresentation();}
      else if (title.current.value !== value) {
        const input = title.current;
        const range = [input.selectionStart, input.selectionEnd, input.selectionDirection];
        input.value = value;
        if (input.ownerDocument.activeElement === input) input.setSelectionRange(...range);
      }
    }
    useLayoutEffect(() => { receive('title', note.title || ''); }, [note.title, locked]);
    useLayoutEffect(() => { receive('body', note.body || ''); }, [note.body, locked]);
    const toggleLabel = t('editorToggle');
    const untoggleLabel = t('editorUntoggle');
    useLayoutEffect(() => { updateChecks(body.current, locked, t); }, [locked, toggleLabel, untoggleLabel]);
    useLayoutEffect(() => { if (focusTitle && !locked) title.current.focus(); }, [focusTitle, locked]);

    function rememberSelection() {
      const root = body.current;
      const range = localRange(root);
      if (!range) return;
      savedRange.current = range.cloneRange();
      const doc = root.ownerDocument;
      const flags = ['bold', 'italic', 'underline'].filter(command => doc.queryCommandState(command));
      if(doc.queryCommandState('strikeThrough'))flags.push('strike');
      setActiveBlock(nearest(root,range.startContainer,'h1,h2,h3,p')?.localName || 'p');
      if(nearest(root,range.startContainer,'blockquote'))flags.push('blockquote');
      const list = nearest(root, range.startContainer, 'ul,ol');
      if (list) flags.push(editorListKind(list.localName, list.dataset.checklist, list.dataset.listStyle));
      setActive(flags.join(' '));
      if(!replaying.current)history.current.bookmark([editorCaretOffset(root,range.startContainer,range.startOffset),editorCaretOffset(root,range.endContainer,range.endOffset)]);
      const paintNodes=[];
      if(range.collapsed){
        let node=range.startContainer;
        if(node.nodeType===1)node=node.childNodes[Math.max(0,range.startOffset-1)]||node;
        while(node?.lastChild)node=node.lastChild;
        paintNodes.push(node);
      }else{
        const walker=root.ownerDocument.createTreeWalker(root,4);let node;
        while((node=walker.nextNode()))if(node.length&&range.intersectsNode(node)){
          const start=range.startContainer===node?range.startOffset:0,end=range.endContainer===node?range.endOffset:node.length;
          if(end>start)paintNodes.push(node);
        }
      }
      const colors=new Set(paintNodes.map(node=>editorCanonicalColor(nearest(root,node,'[data-color]')?.getAttribute('data-color'))||'default'));
      const highlights=new Set(paintNodes.map(node=>editorCanonicalHighlight(nearest(root,node,'[data-highlight]')?.getAttribute('data-highlight'))||'none'));
      setActiveColor(colors.size===1?[...colors][0]:'mixed');setActiveHighlight(highlights.size===1?[...highlights][0]:'mixed');
       setTagContext(!tagDismissed.current && range.collapsed?tagAtCaret(range):null);
    }
    useEffect(() => {
      const doc = body.current.ownerDocument;
      doc.addEventListener('selectionchange', rememberSelection);
      return () => doc.removeEventListener('selectionchange', rememberSelection);
    }, []);
    function ensureRange() {
      const root = body.current;
      const doc = root.ownerDocument;
      let range = localRange(root) || savedRange.current;
      if (!range || !root.contains(range.commonAncestorContainer)) {
        range = doc.createRange();
        range.selectNodeContents(root);
        range.collapse(false);
      }
      root.focus({ preventScroll: true });
      placeRange(doc, range);
      return range;
    }
    // The palette is secondary; measure it against this pane, not the viewport.
    useLayoutEffect(()=>{
      if(locked)return;
      const root=editorRoot.current,bar=header.current;
      const measure=()=>{
        const anchor=paintSeat.current || formatToggle.current;
        if(!anchor)return;
        const box=root.getBoundingClientRect(),button=anchor.getBoundingClientRect();
        const width=Math.min(280,Math.max(44,box.width-16));
        const start=button.left-box.left;
        const left=Math.max(8,Math.min(start,box.width-width-8));
        root.style.setProperty('--notefold-tools-available',width+'px');
        root.style.setProperty('--notefold-paint-offset',(left-start)+'px');
        const viewport=window.visualViewport;
        const bottom=Math.min(box.bottom,viewport?viewport.offsetTop+viewport.height:window.innerHeight);
        const viewportTop=viewport?.offsetTop||0;
         const down=bottom-button.bottom-10,up=button.top-Math.max(box.top,viewportTop)-10;
         const placement=down<180&&up>down?'up':'down';
         root.style.setProperty('--notefold-tools-height',Math.max(44,Math.min(260,placement==='up'?up:down))+'px');
         setPaintPlacement(previous=>previous===placement?previous:placement);
      };
      measure();
      const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(measure);
      for(const node of [root,bar,before.current,after.current,paintSeat.current,formatPanel.current].filter(Boolean))observer?.observe(node);
      window.addEventListener('resize',measure);window.visualViewport?.addEventListener('resize',measure);
      return()=>{observer?.disconnect();window.removeEventListener('resize',measure);window.visualViewport?.removeEventListener('resize',measure);};
    },[locked,formatsOpen]);
    useLayoutEffect(()=>{
      if(formatsOpen)formatPanel.current?.querySelector('button')?.focus({preventScroll:true});
    },[formatsOpen]);
    useEffect(() => {
      if (!formatsCollapsed || !formatsOpen) return;
      const doc = body.current.ownerDocument;
      const outside = e => {
        if (formatPanel.current?.contains(e.target) || formatToggle.current?.contains(e.target)) return;
        setFormatsOpen(false);
      };
      doc.addEventListener('pointerdown', outside, true); doc.addEventListener('focusin', outside);
      return () => { doc.removeEventListener('pointerdown', outside, true); doc.removeEventListener('focusin', outside); };
    }, [formatsCollapsed, formatsOpen]);
    function commit(field, group='') {
      if (locked || composing.current[field]) return;
      const root = body.current;
      let value;
      if (field === 'body') {
        normalizePaintNodes(root);
        ensureCaretPlaceholders(root);
        value = bodyValue(root);
        if (new TextEncoder().encode(value).length > bodyLimit) {
          setBody(cleanHTML(root.ownerDocument, last.current.body || ''));
          setOverLimit(true);
          return;
        }
        setOverLimit(false);
        updateChecks(root, false, t);
        root.dataset.empty = String(!root.textContent && !root.querySelector('li,h1,h2,h3') && root.childNodes.length <= 1);
      } else value = title.current.value;
      if (value === last.current[field]) return;
      if(field==='body'&&!replaying.current){const r=localRange(root);history.current.push({html:value,selection:r?[editorCaretOffset(root,r.startContainer,r.startOffset),editorCaretOffset(root,r.endContainer,r.endOffset)]:[0,0]},group);}
      last.current[field] = value;
      pending.current[field] = true;
      onChange({ [field]: value });
    }
    function travelHistory(delta){
      if(locked||composing.current.body)return;
      const value=history.current.move(delta);if(!value)return;
      replaying.current=true;
      try{
        const root=body.current;setBody(cleanHTML(root.ownerDocument,value.html));
        root.focus({preventScroll:true});const range=root.ownerDocument.createRange();
        range.setStart(...editorCaretPoint(root,value.selection[0]));range.setEnd(...editorCaretPoint(root,value.selection[1]));placeRange(root.ownerDocument,range);
        commit('body');scheduleTagPresentation();rememberSelection();
      }finally{replaying.current=false;}
    }
    useEffect(()=>()=>{if(tagFrame.current)cancelAnimationFrame(tagFrame.current);},[]);
    useLayoutEffect(()=>{
      if(!tagContext)return;
      const root=editorRoot.current,r=localRange(body.current);if(!r)return;
      const rect=r.getBoundingClientRect(),box=root.getBoundingClientRect();
      const height=Math.min(240,tagContext.suggestions.length*34+12);
      setTagPosition({left:Math.max(8,Math.min(rect.left-box.left,box.width-248)),top:Math.max(8,rect.bottom-box.top+height>box.height?rect.top-box.top-height:rect.bottom-box.top+6)});
      setTagIndex(0);
    },[tagContext?.query,tagContext?.start,tagContext?.suggestions.join('|')]);
    useEffect(()=>{
      const root=editorRoot.current,doc=root.ownerDocument;
      const dismiss=e=>{if(!e.target.closest?.('.notefold-tag-suggestions')){tagDismissed.current=true;setTagContext(null);}if(!e.target.closest?.('.notefold-edit-menu'))setEditMenu(null);};
      const escape=e=>{if(e.key==='Escape'&&!e.isComposing){if(e.target.closest?.('.notefold-edit-menu')){body.current.focus({preventScroll:true});if(savedRange.current)placeRange(doc,savedRange.current);}tagDismissed.current=true;setTagContext(null);setEditMenu(null);setFormatsOpen(false);}};
      const scroll=()=>{tagDismissed.current=true;setTagContext(null);setEditMenu(null);};
      doc.addEventListener('pointerdown',dismiss,true);doc.addEventListener('keydown',escape,true);root.querySelector('.notefold-editor-scroll').addEventListener('scroll',scroll);
      return()=>{doc.removeEventListener('pointerdown',dismiss,true);doc.removeEventListener('keydown',escape,true);root.querySelector('.notefold-editor-scroll')?.removeEventListener('scroll',scroll);};
    },[]);
    function endComposition(field) {
      composing.current[field] = false;
      if(field==='body') scheduleTagPresentation();
      commit(field);
      if (!pending.current[field] || locked) receive(field, note[field] || '');
    }
    function caretInItem(item, atEnd = false) {
      const doc = item.ownerDocument, range = doc.createRange();
      range.selectNodeContents(item);
      if (!atEnd && item.firstChild?.matches?.('input.notefold-check')) range.setStartAfter(item.firstChild);
      range.collapse(!atEnd); body.current.focus({ preventScroll: true }); placeRange(doc, range);
    }
    // Replace only the affected list with already allowlisted DOM. Native
    // insertHTML/list continuation can normalize the surrounding list and change
    // an <ol> into <ul> on repeated Enter. Exact DOM insertion preserves its tag
    // and siblings instead. These structural edits are not promised native undo.
    function replaceList(list, output, target) {
      const root = body.current, doc = root.ownerDocument;
      const fragment = doc.createDocumentFragment();
      fragment.append(...Array.from(output.childNodes));
      list.replaceWith(fragment);
      updateChecks(root, locked, t);
      if (root.contains(target)) caretInItem(target);
      commit('body'); rememberSelection();
    }
    function changeListItem(item, action) {
      const root = body.current, doc = root.ownerDocument, list = item.parentElement;
      if (!list.matches('ul,ol')) return false;
      const index = Array.from(list.children).indexOf(item);
      const clean = cleanHTML(doc, list.outerHTML).firstElementChild;
      const cleanItem = clean?.children[index];
      if (!cleanItem || cleanItem.localName !== 'li') return false;
      const out = doc.createElement('div');
      if (action === 'exit-list') {
        const beforeList = clean.cloneNode(false), afterList = clean.cloneNode(false), paragraph = doc.createElement('p');
        const parts = editorListPartitions(Array.from(clean.children), index);
        beforeList.append(...parts.before); afterList.append(...parts.after);
        paragraph.append(...Array.from(parts.current.childNodes));
        if (!paragraph.textContent && !paragraph.querySelector('br,ul,ol,blockquote')) paragraph.replaceChildren(doc.createElement('br'));
        if (beforeList.hasChildNodes()) out.appendChild(beforeList);
        out.appendChild(paragraph);
        if (afterList.hasChildNodes()) out.appendChild(afterList);
        replaceList(list, out, paragraph); return true;
      }
      const range = localRange(root);
      if (!range || !item.contains(range.startContainer) || !item.contains(range.endContainer)) return false;
      const left = doc.createRange(), right = doc.createRange();
      left.selectNodeContents(item); left.setEnd(range.startContainer, range.startOffset);
      right.selectNodeContents(item); right.setStart(range.endContainer, range.endOffset);
      cleanItem.replaceChildren(); cleanChildren(doc, left.cloneContents(), cleanItem);
      const next = doc.createElement('li');
      if (clean.localName === 'ul' && clean.dataset.checklist === 'true') next.dataset.checked = 'false';
      cleanChildren(doc, right.cloneContents(), next);
      if (!cleanItem.textContent && !cleanItem.querySelector('br,ul,ol,blockquote')) cleanItem.replaceChildren(doc.createElement('br'));
      if (!next.textContent && !next.querySelector('br,ul,ol,blockquote')) next.replaceChildren(doc.createElement('br'));
      cleanItem.after(next); out.appendChild(clean); replaceList(list, out, next); return true;
    }
    function changeQuote(operation,range) {
      const root=body.current,doc=root.ownerDocument,snapshot=bodyValue(root);
      try {
        const result=operation(root,range);
        if(!result?.handled){if(bodyValue(root)!==snapshot)setBody(cleanHTML(doc,snapshot));setInteractionError(t('editorQuoteError'));return false;}
        if(result.range){root.focus({preventScroll:true});placeRange(doc,result.range);savedRange.current=result.range.cloneRange();}
        commit('body');rememberSelection();setInteractionError('');return true;
      }catch{
        setBody(cleanHTML(doc,snapshot));setInteractionError(t('editorQuoteError'));return false;
      }
    }
    function applyPaint(kind,value) {
      if(locked || composing.current.body || composing.current.title)return;
      const color=kind==='color'?editorCanonicalColor(value):editorCanonicalHighlight(value);
      if(!color)return;
      ensureRange();
      const nativeValue=color==='default'?'#010203':color==='none'?'#010204':color;
      body.current.ownerDocument.execCommand(kind==='color'?'foreColor':'hiliteColor',false,nativeValue);
      normalizePaintNodes(body.current);commit('body');rememberSelection();
      if(kind==='color')setActiveColor(color);else setActiveHighlight(color);
    }
    function format(command) {
      if (locked || composing.current.body || composing.current.title) return;
      const root = body.current;
      const doc = root.ownerDocument;
      let range = ensureRange();
      if(['h1','h2','h3','p','ul','dash','ol'].includes(command) && quoteContainer(root,range.startContainer)) {
        const converted=quoteRemove(root,range);if(converted.handled && converted.range){range=converted.range;root.focus({preventScroll:true});placeRange(doc,range);}
      }
      let list = nearest(root, range.startContainer, 'ul,ol');
      if(command==='blockquote'){changeQuote(quoteContainer(root,range.startContainer)?quoteRemove:quoteApply,range);return;}
      if (['h1','h2','h3','p'].includes(command)) {
        if(list){doc.execCommand(list.localName==='ol'?'insertOrderedList':'insertUnorderedList',false);updateChecks(root,false,t);}
        doc.execCommand('formatBlock',false,command);
      }
      else if (command === 'bold' || command === 'italic' || command === 'underline' || command === 'strike') doc.execCommand(command === 'strike' ? 'strikeThrough' : command, false);
      else if (['checklist', 'dash', 'ul', 'ol'].includes(command)) {
        const currentKind = list && editorListKind(list.localName, list.dataset.checklist, list.dataset.listStyle);
        if (list?.localName === 'ul' && command !== 'ol' && command !== currentKind) {
          // Switch markers without toggling/removing the existing list.
          delete list.dataset.checklist; delete list.dataset.listStyle;
          for (const [name, value] of Object.entries(editorListAttributes(command))) list.setAttribute(name, value);
        } else {
          if (list && command === 'ol') { delete list.dataset.checklist; delete list.dataset.listStyle; }
          doc.execCommand(command === 'ol' ? 'insertOrderedList' : 'insertUnorderedList', false);
          list = nearest(root, localRange(root)?.startContainer, 'ul,ol');
          // Reapplying an active style toggles it off; a different/new style is
          // normalized to one safe attribute, never dash+checklist together.
          if (list?.localName === 'ul' && command !== currentKind) {
            delete list.dataset.checklist; delete list.dataset.listStyle;
            for (const [name, value] of Object.entries(editorListAttributes(command))) list.setAttribute(name, value);
          }
        }
      } else doc.execCommand(command, false);
      commit('body');
      const current = localRange(root);
      if (command === 'checklist' && current?.collapsed) {
        const item = nearest(root, current.startContainer, 'li');
        const checklist = nearest(root, current.startContainer, 'ul[data-checklist="true"]');
        if (item && checklist && (current.startContainer === item && current.startOffset <= 1 || current.startContainer.nodeType === 1 && current.startContainer.matches?.('input.notefold-check'))) caretInItem(item);
        else if (!item && list?.dataset.checklist === 'true' && list.firstElementChild) caretInItem(list.firstElementChild);
      }
      rememberSelection();
    }
    function paste(event) {
      event.preventDefault();
      if (locked || composing.current.body) return;
      const data = event.clipboardData;
      if (!data) return;
      const root = body.current;
      const doc = root.ownerDocument;
      const html = data.getData('text/html');
      const text = data.getData('text/plain');
      let source;
      if (html && html.length <= bodyLimit * 4) source = cleanHTML(doc, html);
      if (!source?.hasChildNodes()) {
        if (text.length > bodyLimit) { setOverLimit(true); return; }
        source = doc.createElement('div');
        text.replace(/\r\n?/g, '\n').split('\n').forEach((line, index) => {
          if (index) source.appendChild(doc.createElement('br'));
          source.appendChild(doc.createTextNode(line));
        });
      }
      if (!source.innerHTML) return;
      if (new TextEncoder().encode(source.innerHTML).length > bodyLimit) { setOverLimit(true); return; }
      const range = ensureRange();
      // insertHTML retains native undo. Its input is always newly serialized allowlisted DOM.
      if (!doc.execCommand('insertHTML', false, source.innerHTML)) {
        const fragment = doc.createDocumentFragment();
        fragment.append(...Array.from(source.childNodes));
        const end = fragment.lastChild;
        range.deleteContents();
        range.insertNode(fragment);
        range.setStartAfter(end);
        range.collapse(true);
        placeRange(doc, range);
      }
      commit('body');
    }
    function applyInput(inputType, data, event) {
      if (locked || composing.current.body || composing.current.title || event.nativeEvent?.isComposing || event.isComposing || event.keyCode === 229) return false;
      const root = body.current, range = localRange(root), checkbox = event.target.matches?.('input.notefold-check');
      const item = checkbox ? event.target.parentElement : nearest(root, range?.startContainer, 'li');
      const list = item?.parentElement?.matches('ul,ol') ? item.parentElement : null;
      const type = list ? editorListKind(list.localName, list.dataset.checklist, list.dataset.listStyle) : '';
      if(inputType==='insertParagraph' && !type && range && quoteContainer(root,range.startContainer) && quoteContainer(root,range.startContainer)===quoteContainer(root,range.endContainer) && !(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)) {
        event.preventDefault();changeQuote(quoteEnter,range);return true;
      }
      const block = range && (nearest(root, range.startContainer, 'p,div,h1,h2,h3,blockquote') || root);
      let prefix = '', marker = null, afterBreak = false;
      if (range?.collapsed && block) {
        marker = range.cloneRange(); marker.selectNodeContents(block); marker.setEnd(range.startContainer, range.startOffset);
        // Shift+Enter/paste can leave <br> inside one paragraph. Limit matching
        // and deletion to that actual line, never the preceding paragraph text.
        for (const br of block.querySelectorAll('br')) if (marker.comparePoint(br, 0) === 0) { marker.setStartAfter(br); afterBreak = true; }
        prefix = marker.toString();
      }
      const action = editorInputRule({ inputType, data, prefix, list: type,
        empty: !!item && !item.textContent.replace(/\u200b/g, '').length && !item.querySelector('ul,ol'),
        atStart: !!item && !!range?.collapsed && item.contains(range.startContainer) && textOffset(item, range.startContainer, range.startOffset) === 0,
        beforeCheckbox: !!item && !!range?.collapsed && range.startContainer === item && range.startOffset === 0 && item.firstChild?.matches?.('input.notefold-check'),
        checkbox, collapsed: checkbox || !!range?.collapsed,
        modified: !!(event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) });
      if (!action) return false;
      event.preventDefault();
      if (action === 'exit-list' || action === 'split-list') return changeListItem(item, action);
      // Delete only the recognized line prefix, never #tags or a later marker.
      placeRange(root.ownerDocument, marker);
      if (!root.ownerDocument.execCommand('delete', false)) { marker.deleteContents(); marker.collapse(true); placeRange(root.ownerDocument, marker); }
      // Isolate a soft-broken line before converting; do not turn the preceding
      // pasted/Shift+Enter text into a list or delete it along with the marker.
      if (afterBreak) root.ownerDocument.execCommand('insertParagraph', false);
      format(action === 'ordered' ? 'ol' : 'dash');
      return true;
    }
    function keyDown(event) {
      if(!event.isComposing&&!event.nativeEvent?.isComposing&&(event.metaKey||event.ctrlKey)&&!event.altKey&&['z','y'].includes(event.key.toLowerCase())){event.preventDefault();travelHistory(event.key.toLowerCase()==='y'||event.shiftKey?1:-1);return;}
      if(!tagDismissed.current&&tagContext?.suggestions.length&&!event.nativeEvent?.isComposing){
        if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();setTagIndex(i=>{const next=(i+(event.key==='ArrowDown'?1:-1)+tagContext.suggestions.length)%tagContext.suggestions.length;requestAnimationFrame(()=>document.getElementById(tagId+'-'+next)?.scrollIntoView({block:'nearest'}));return next;});return;}
        if(event.key==='Enter'){event.preventDefault();chooseTag(tagContext.suggestions[tagIndex]||tagContext.suggestions[0]);tagDismissed.current=true;setTagContext(null);return;}
      }

      // Held Enter follows the same policy; never fall back to native list edits.
      const inputType = event.key === 'Enter' && !event.shiftKey ? 'insertParagraph' : event.key === 'Backspace' ? 'deleteContentBackward' : event.key === 'Delete' ? 'deleteContentForward' : event.key === ' ' ? 'insertText' : '';
      if (inputType && applyInput(inputType, event.key === ' ' ? ' ' : '', event)) {
        // A prevented keydown normally suppresses beforeinput. Some mobile/hybrid
        // engines still deliver it, so consume only that matching same-key event.
        handledKey.current = { inputType, time: event.timeStamp };
      }
    }
    function beforeInput(event) {
      const native = event.nativeEvent || event, inputType = native.inputType || '', data = native.data || '';
      if (composing.current.body || native.isComposing) return;
      if(inputType==='historyUndo'||inputType==='historyRedo'){event.preventDefault();travelHistory(inputType==='historyUndo'?-1:1);return;}
      const key = handledKey.current;
      if (key && key.inputType === inputType && Math.abs(event.timeStamp - key.time) < 250) { handledKey.current = null; event.preventDefault(); return; }
      handledKey.current = null;
      if (locked || /^(?:insertFromDrop|insertFromPaste|insertReplacementText)/.test(inputType) && native.dataTransfer) { event.preventDefault(); return; }
      // Do not prevent a noncancelable IME/mobile edit after it has committed.
      if (native.cancelable !== false) applyInput(inputType, data, event);
    }
    useEffect(() => {
      const root = body.current;
      // Native beforeinput carries inputType on mobile; React's compatibility
      // beforeinput abstraction may instead originate from a textInput event.
      root.addEventListener('beforeinput', beforeInput);
      return () => root.removeEventListener('beforeinput', beforeInput);
    }, [locked]);
    function clickBelowContent(event) {
      const root=body.current,scroll=event.currentTarget,start=tailPointer.current;
      tailPointer.current=null;
      const lastNode=root.lastChild,box=root.getBoundingClientRect(),scrollBox=scroll.getBoundingClientRect();
      const target=event.target.nodeType===1?event.target:event.target.parentElement;
      const excluded=!!target?.closest('input,button,select,a,[contenteditable="false"]') || event.clientX>=scrollBox.right-12 || event.detail>1;
      let bottom=box.top;
      try {
        if(lastNode){const range=root.ownerDocument.createRange();range.selectNode(lastNode);const rects=Array.from(range.getClientRects());if(rects.length)bottom=Math.max(...rects.map(rect=>rect.bottom));}
      }catch{return;}
      const dragged=!!start && Math.hypot(event.clientX-start.x,event.clientY-start.y)>5;
      if(!editorTailClickPolicy({button:event.button,modified:event.shiftKey||event.metaKey||event.ctrlKey||event.altKey,composing:composing.current.body||composing.current.title,locked,excluded,dragged,y:event.clientY,bodyTop:box.top,contentBottom:bottom}))return;
      event.preventDefault();
      let paragraph=root.lastChild;
      const reuse=paragraph?.nodeType===1 && paragraph.localName==='p' && !paragraph.textContent.trim() && !paragraph.querySelector('ul,ol,blockquote,input');
      if(!reuse){
        paragraph=root.ownerDocument.createElement('p');paragraph.appendChild(root.ownerDocument.createElement('br'));
        if(!root.textContent && Array.from(root.childNodes).every(n=>n.nodeType===3 || n.nodeName==='BR'))root.replaceChildren(paragraph);
        else root.appendChild(paragraph);
      }
      const caret=root.ownerDocument.createRange();caret.selectNodeContents(paragraph);caret.collapse(true);
      root.focus({preventScroll:true});placeRange(root.ownerDocument,caret);savedRange.current=caret.cloneRange();
      commit('body');rememberSelection();paragraph.scrollIntoView({block:'nearest'});
    }
    useLayoutEffect(()=>{if(editMenu)editorRoot.current.querySelector('.notefold-edit-menu button')?.focus({preventScroll:true});},[editMenu]);
    function openEditMenu(event) {
      if (locked) return;
      event.preventDefault();
      event.stopPropagation();
      rememberSelection();setFormatsOpen(false);tagDismissed.current=true;setTagContext(null);
      const box=editorRoot.current.getBoundingClientRect();setEditMenu({x:Math.max(8,Math.min(event.clientX-box.left,box.width-168)),y:Math.max(8,Math.min(event.clientY-box.top,box.height-224))});
    }
    async function runEditMenu(command) {
      setEditMenu(null);
      const root=body.current, doc=root?.ownerDocument;
      if (!root || !doc) return;
      root.focus({preventScroll:true});
      if (savedRange.current) placeRange(doc,savedRange.current);
      if(command==='undo'||command==='redo'){travelHistory(command==='undo'?-1:1);return;}
      if (command==='paste') {
        try {
          const data=new DataTransfer();
          if(navigator.clipboard?.read){for(const item of await navigator.clipboard.read())for(const type of ['text/html','text/plain'])if(item.types.includes(type))data.setData(type,await (await item.getType(type)).text());}
          else {const text=await navigator.clipboard.readText();data.setData('text/plain',text);}
          paste({preventDefault(){},clipboardData:data});
        } catch {setInteractionError(t('editorClipboardError'));}
      } else if (command==='selectAll') {const r=doc.createRange();r.selectNodeContents(root);placeRange(doc,r);}
      else doc.execCommand(command,false);
      commit('body');
    }
    function inputEvents(field) {
      return {
        onInput: event => { tagDismissed.current=false;handledKey.current = null;setInteractionError('');if(field==='body'){const root=body.current,range=localRange(root);setTagContext(range?.collapsed?tagAtCaret(range):null);if(editorTagMatches(root.textContent).length)scheduleTagPresentation();}const type=event.nativeEvent?.inputType||event.inputType;commit(field,['insertText','deleteContentBackward','deleteContentForward'].includes(type)?type:''); },
        onCompositionStart: () => { handledKey.current = null; composing.current[field] = true; },
        onCompositionEnd: () => endComposition(field),
        onBlur: event => {
          if (event.target !== event.currentTarget) return;
          if (composing.current[field]) endComposition(field);
          if (field === 'body') rememberSelection();
        },
      };
    }
    const stamp = Number.isFinite(note.updatedAt) || typeof note.updatedAt === 'string' ? new Date(note.updatedAt) : null;
    let when = '';
    if (stamp && Number.isFinite(stamp.getTime())) {
      const options = { dateStyle: 'long', timeStyle: 'short' };
      try { when = stamp.toLocaleString(locale, options); } catch { when = stamp.toLocaleString(undefined, options); }
    }
    // Capture before a pointer activation can blur the editor. Keyboard activation
    // uses the bookmark captured on body blur; both paths use the same native command.
    const keepSelection = { onPointerDown: rememberSelection, onMouseDown: e => e.preventDefault() };
    // Native selects need their mousedown to open; bookmark the range without cancelling it.
    const keepSelectionControl = { onPointerDown: rememberSelection };
    const colorLabel=key=>t('color'+key[0].toUpperCase()+key.slice(1));
    const colorButton = (kind,[key,value]) => h('button', {
      key, type:'button', className:'notefold-color-dot', 'data-notefold-tip':t(kind==='color'?'editorColors':'editorHighlight')+' · '+colorLabel(key),
      'aria-label':t(kind==='color'?'editorColors':'editorHighlight')+' · '+colorLabel(key),
      'aria-pressed':(kind==='color'?activeColor:activeHighlight)===value,
      tabIndex:formatsCollapsed && !formatsOpen ? -1 : 0,
      ...keepSelection, onClick:()=>applyPaint(kind,value),
    },kind==='color' ? h('span',{'aria-hidden':true,className:'notefold-color-letter','data-paint':key,style:value[0]==='#'?{color:value}:undefined},'A') : h('span',{'aria-hidden':true,className:'notefold-color-chip','data-paint':key,style:value[0]==='#'?{backgroundColor:value}:undefined},key==='none'?'╱':''));
    const paintGroup=(kind,palette)=>h('div',{className:'notefold-paint-group',role:'group','aria-label':t(kind==='color'?'editorColors':'editorHighlight')},
      h('span',{className:'notefold-paint-label','aria-hidden':true},t(kind==='color'?'editorColors':'editorHighlight')),
      h('div',{className:'notefold-paint-swatches'},palette.map(entry=>colorButton(kind,entry))));
    function closeOnEscape(e) {
      if (!formatsCollapsed || !formatsOpen || e.key !== 'Escape' || e.nativeEvent?.isComposing || e.keyCode === 229 || composing.current.body || composing.current.title) return;
      e.preventDefault(); e.stopPropagation();
      if (formatPanel.current?.contains(e.target)) formatToggle.current?.focus();
      setFormatsOpen(false);
    }
    return h('section', { ref: editorRoot, className: 'notefold-editor', 'data-paint-placement': paintPlacement, 'aria-label': t('editorBody'), onKeyDown: closeOnEscape },
      h('style', null, css),
      editMenu && h('div',{className:'notefold-edit-menu',role:'menu',style:{left:editMenu.x+'px',top:editMenu.y+'px'},onMouseDown:e=>e.preventDefault(),onKeyDown:e=>{if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();const items=[...e.currentTarget.querySelectorAll('button')],i=items.indexOf(document.activeElement);items[e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus();}if(e.key==='Escape'){e.preventDefault();setEditMenu(null);}}},[
        ['undo','editorUndo'],['redo','editorRedo'],['cut','editorCut'],['copy','editorCopy'],['paste','editorPaste'],['selectAll','editorSelectAll']
      ].map(([command,label])=>h('button',{key:command,type:'button',role:'menuitem',onClick:()=>runEditMenu(command)},h(Glyph,{name:command,size:16}),h('span',null,t(label))))), 
      h('header', { ref: header, className: 'notefold-toolbar', 'data-window-drag': true },
        h('div', { ref: before, className: 'notefold-header-before' }, headerBefore),
        locked ? h('span', { className: 'notefold-editor-notice' }, t('editorTrash')) : h(EditorQuickControls,{
          t,blockType:active.split(' ').find(key=>['ul','dash','ol'].includes(key)) || (active.split(' ').includes('blockquote')?'blockquote':activeBlock),active,
          composing:composing.current.body||composing.current.title,onCommand:format,onRememberSelection:rememberSelection,
          paintOpen:formatsOpen,onTogglePaint:()=>{setEditMenu(null);tagDismissed.current=true;setTagContext(null);if(!composing.current.body&&!composing.current.title)setFormatsOpen(open=>!open);},
          paintContent:h(React.Fragment,null,paintGroup('color',editorColorPalette),paintGroup('highlight',editorHighlightPalette)),
          paintRef:paintSeat,paintButtonRef:formatToggle,paintPanelRef:formatPanel,paintId:formatId,
        }),
        h('div', { ref: after, className: 'notefold-header-after' }, headerAfter)),
      h('div', { className: 'notefold-editor-scroll', onMouseDown:e=>{tailPointer.current={x:e.clientX,y:e.clientY};}, onClick:clickBelowContent }, h('div', { className: 'notefold-sheet' },
        when && h('time', { className: 'notefold-note-time', dateTime: stamp.toISOString() }, when),
        overLimit && !locked && h('div', { className: 'notefold-editor-notice notefold-editor-error', role: 'status' }, t('editorLimit')),
         interactionError && h('div',{className:'notefold-editor-notice notefold-editor-error',role:'alert'},interactionError),
        h('input', {
          ref: title, type: 'text', className: 'notefold-note-title', placeholder: '', 'aria-label': t('editorTitle'),
          maxLength: 256, readOnly: locked, ...inputEvents('title'), onKeyDown: e => {
            if (!locked && e.key === 'Enter' && !composing.current.title && !e.nativeEvent.isComposing && e.keyCode !== 229) { e.preventDefault(); ensureRange(); }
          },
        }),
        tagContext && tagContext.suggestions.length > 0 && h('div',{id:tagId,className:'notefold-tag-suggestions',style:tagPosition,role:'listbox','aria-label':t('editorTagSuggestions')},tagContext.suggestions.map((tag,index)=>h('button',{id:tagId+'-'+index,key:tag,type:'button',role:'option','aria-selected':tagIndex===index,onMouseDown:e=>e.preventDefault(),onClick:()=>chooseTag(tag)},'#'+tag))),
         h('div', {
          ref: body, className: 'notefold-body',
         role: 'textbox', 'aria-autocomplete':'list','aria-controls':tagContext?tagId:undefined,'aria-activedescendant':tagContext?tagId+'-'+tagIndex:undefined, 'aria-multiline': true, 'aria-readonly': locked,
          'aria-label': t('editorBody'), 'data-placeholder': '', spellCheck: true,
          contentEditable: !locked, suppressContentEditableWarning: true, tabIndex: 0,
          ...inputEvents('body'), onKeyDown: keyDown, onKeyUp: () => { handledKey.current = null; }, onPaste: paste, onDrop: e => e.preventDefault(), onContextMenu: openEditMenu,
          onClick: e => {
            if (locked || !e.target.matches('input.notefold-check')) return;
            const li = e.target.parentElement;
            li.dataset.checked = String(e.target.checked);
            commit('body');
          },
        }))));
  };
}

async function notesRequest(input) {
  const send = window.__DSH_TRANSPORT__?.fetch ?? window.fetch.bind(window);
  const response = await send('api/local-notefold/v1', {
    method: 'POST', credentials: 'same-origin', cache: 'no-store',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input)
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw Object.assign(new Error(result.message || `HTTP ${response.status}`), { code: result.code, current: result.current });
  return result;
}

// Lives with the plugin, so switching to another panel does not cancel a save.
function createNotebook(request, t) {
  let folders = [], notes = [], ready = false, problem = null, busy = false;
  const listeners = new Set(), drafts = new Map();
  let chain = Promise.resolve(), timer, snapshot;
  function publish() {
    snapshot = { folders, notes: notes.map(n => ({ ...n, ...drafts.get(n.id)?.patch })), ready, problem, busy, dirty: drafts.size > 0 };
    for (const notify of listeners) notify();
  }
  function queue(operation) {
    const next = chain.then(operation);
    chain = next.catch(() => {});
    return next;
  }
  function put(note) { notes = [...notes.filter(n => n.id !== note.id), note]; }
  function accept(action, result) {
    if (result.folders) { folders = result.folders; notes = result.notes; ready = true; }
    if (result.note) put(result.note);
    if (result.folder) folders = folders.some(f=>f.id===result.folder.id)
      ? folders.map(f=>f.id===result.folder.id ? result.folder : f) : [...folders,result.folder];
    if (action === 'deletePermanently') notes = notes.filter(n => n.id !== result.id);
    if (action === 'removeFolder') folders = folders.filter(f => f.id !== result.id);
  }
  async function flush() {
    while (drafts.size) {
      const [id, draft] = drafts.entries().next().value;
      const sent = draft.patch;
      try {
        const {note} = await request({ action: 'update', id, expectedVersion: draft.version, ...sent });
        put(note);
        if (sent === draft.patch) drafts.delete(id);
        else draft.version = note.version;
        publish();
      } catch (error) { error.draftId = id; throw error; }
    }
  }
  function run(work, flushFirst = true) {
    return queue(async () => {
      busy = true; publish();
      try {
        if (flushFirst) await flush();
        const result = await work(); problem = null; return result;
      } catch (error) { problem = error; return null; }
      finally { busy = false; publish(); }
    });
  }
  function save() { clearTimeout(timer); return run(() => true); }
  function edit(id, patch) {
    const base = notes.find(n => n.id === id);
    if (!base || base.deletedAt) return;
    let draft = drafts.get(id);
    if (!draft) { draft = {version: base.version, patch: {}, original: base}; drafts.set(id, draft); }
    draft.patch = {...draft.patch, ...patch}; publish();
    clearTimeout(timer); timer = setTimeout(save, 300);
  }
  function act(action, args = {}) {
    return run(async () => {
      const input = {...args, action};
      if (['trash','restore','deletePermanently','update'].includes(action)) input.expectedVersion = notes.find(n => n.id === args.id)?.version;
      const result = await request(input); accept(action, result); return result;
    });
  }
  function saveCopy() {
    return run(async () => {
      const id = problem?.draftId, draft = drafts.get(id);
      if (!draft) return;
      const patch = draft.patch, content = {...draft.original, ...patch};
      const result = await request({action: 'create', title: (content.title || t('untitled')).slice(0,180) + t('copySuffix'), body: content.body, folderId: 'notes'});
      put(result.note);
      if (draft.patch === patch) drafts.delete(id);
      else { drafts.delete(id); drafts.set(result.note.id, {version: result.note.version, patch: draft.patch, original: result.note}); }
      accept('list', await request({action:'list'})); return result;
    }, false);
  }
  publish();
  return {get: () => snapshot, subscribe(fn) {listeners.add(fn); return () => listeners.delete(fn);}, save, edit, act, saveCopy,
    dispose() { clearTimeout(timer); if (drafts.size) void save(); }};
}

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

return plugin;
}});
