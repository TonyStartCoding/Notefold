import { readFile, writeFile } from 'node:fs/promises';
const source = name => readFile(new URL(`./src/${name}`, import.meta.url), 'utf8');
const parts = await Promise.all(['ui.js', 'theme.js', 'library.js', 'menus.js', 'navigation.js', 'resize.js', 'quote-edit.js', 'editor-controls.js', 'editor.js', 'controller.js', 'capture-rich.js', 'capture.js', 'panel.js'].map(source));
const css = (await Promise.all(['panel.css','library.css','design-system.css'].map(source))).join('\n');
const extraLocales=Object.fromEntries(await Promise.all(['ja','es','fr','de','ru','pt'].map(async lang=>[lang,JSON.parse(await source('locales/'+lang+'.json'))])));
const bundle = `window.__ModuleLoader__.load({id:'@local/notefold', factory(require){\n'use strict';\nconst React = require('react');\nconst h = React.createElement;\nconst { IconPanelLeftOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives');\nconst panelCss = ${JSON.stringify(css)};\nconst extraNotesLocales = ${JSON.stringify(extraLocales)};\n${parts.join('\n')}\nreturn plugin;\n}});\n`;
await writeFile(new URL('./client.js', import.meta.url), bundle);
