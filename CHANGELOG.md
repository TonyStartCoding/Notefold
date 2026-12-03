## 1.0 — Notefold

- Rename the product and eight-language entry points to Notefold.
- Rename package, client module, panel, API, tool and CSS identifiers.
- Preserve the existing disk domain and component ID; fall back to legacy theme and pane-width preferences.

## 1.0.0

- 正式 V1.0：同步测试版 1.3.0-test.38 的编辑器、标签、统一视觉规范、八语种、自适应布局、排序与原生标题栏交互。
- 使用正式插件标识与原有 local_os_notes 存储域，不导入测试数据。
- 原测试版本变更记录保留如下。

## 1.3.0-test.38

- Reuse DSH native window drag regions on folder/list headers and editor toolbar, including the empty editor header.
- Keep controls and overlays excluded through the host titlebar rules; native double-click follows the same window zoom behavior as the DSH sidebar.

## 1.3.0-test.37

- Darken and unify all dark-mode popup surfaces, including cascading menus, editor selectors, dialogs, tooltips, notifications and conversation capture.
- Share overlay surface/border/text/input/shadow tokens across notebook and capture mounts; retain theme accents and light-mode surfaces.

## 1.3.0-test.36

- Remove the default folder from product navigation, paths and capture labels while preserving existing root notes and storage compatibility.
- Add All notes context actions and global sort preferences, plus default/date edited/date created/title sorting and independent ascending/descending order.
- Keep card timestamps in sync with the effective sort field.
- Open real side-by-side submenus on hover with viewport-aware flipping and theme-aware action feedback.

## 1.3.0-test.35

- Remove hover/pressed fills from the folder close, disclosure and New note edge actions; use subtle icon opacity feedback instead.
- Right-align glyphs within their hit areas and unify title/icon edge spacing at 12px, preserving the host chrome safe area.

## 1.3.0-test.34

- Add a right-aligned, tooltip-free tag-section disclosure using the same 260ms fade and height transition as pinned notes.
- Share disclosure styles, keyboard activation and collapsed accessibility behavior across both sections; localize tag disclosure labels in all eight languages.

## 1.3.0-test.33

- Set pinned disclosure height and opacity transitions to 260ms.

## 1.3.0-test.32

- Animate pinned group disclosure with a 180ms height transition and 140ms fade, supporting smooth reversal on repeated toggles.
- Exclude collapsed rows from interaction and accessibility immediately; honor reduced-motion preferences.

## 1.3.0-test.31

- Remove the pinned disclosure tooltip while retaining its accessible label and expanded state.

## 1.3.0-test.30

- Add a right-aligned disclosure to the pinned heading: down when expanded, right when collapsed.
- Support click/keyboard activation and eight-language tooltips; skip hidden pinned rows in list keyboard navigation.
- Keep note content, pin state and current selection intact when collapsing the group.

## 1.3.0-test.29

- Give Classic an opaque gold selection surface sampled from the supplied Notes reference, with separate light/dark foregrounds.
- Retain the current note’s gold selection while editing, and keep inactive folder/window selections neutral.
- Keep lightweight menu and control selection separate from the main navigation selection.

## 1.3.0-test.28

- Round every paragraph-menu hover row, including bulleted lists, and unify icon-button tooltips with viewport-aware positioning and keyboard focus support.
- Replace the formatting overflow dots with double downward chevrons; use the host’s own sidebar icon and make New note icon-only.
- Add pale orange highlighting across editor rendering and host persistence validation.
- Remove the folder action button’s extra hover fill, right-align its dots over the count, and tighten folder/tag left spacing.
- Refresh Classic with brighter yellow accents and dark text on yellow action fills; update the design standard.

## 1.3.0-test.27

- Adapt collapsed host/sidebar headers to the macOS window controls, hiding competing titles and actions; use a 900px plugin-width breakpoint.
- Center editor formatting tools and progressively move the right-hand suffix into a keyboard-accessible More formatting popup.
- Use a circled save-status icon with a localized hover/focus tooltip.
- Align first-level folder icons with tags, use 16px nested indentation, tighten disclosure spacing, and right-align shared count/action slots with equal hover insets.
- Add eight-language More formatting copy, adaptive-toolbar policy coverage, and update the design standard.

## 1.3.0-test.26

- Set the shared folder, tag and note action menu width to 200px, including submenus.

## 1.3.0-test.25

- Give folder, tag and note action menus a shared 256px width, including submenus.
- Let menu rows and headings use the full popup width while retaining viewport clamping and long-label wrapping.
- Record the shared action menu width in the design standard.

## 1.3.0-test.24

- Reduce pane resize indicators to a 1px theme tint at 16% on hover and 24% while dragging; retain a compact keyboard focus handle.
- Add complete Japanese, Spanish, French, German, Russian and Portuguese product dictionaries and localized plugin metadata.
- Register all eight DSH languages, apply native plural rules, and localize common server error codes.
- Allow longer translations to wrap in menus, dialogs and footer actions.
- Add eight-language completeness, metadata, plural and localized error regressions; update the design standard and maintenance instructions.

## 1.3.0-test.23

- Unify folder, note and tag hover surfaces, with consistent active/inactive selection states.
- Follow the host’s actual dark theme marker instead of OS-only preferences; retain host surface colors and adjust hover/selection contrast per mode.
- Merge Amber into Classic, retire Graphite, and add Forest and Iris; migrate retired preferences to Classic.
- Update light/dark action colors and matching swatches.
- Audit English product copy across navigation, editor, dialogs, capture and recovery states; standardize naming, sentence case, deletion wording and singular note counts.
- Add retired-theme migration and bilingual dictionary coverage checks.

## 1.3.0-test.22

- Extend folder hover backgrounds through the trailing count area at every nesting level.
- Share one fixed trailing slot between count and actions, replacing the count on hover, keyboard focus and while the menu is open without shifting folder names.
- Retain touch access in the same slot and update the design standard.

## 1.3.0-test.21

- Require a real trailing horizontal space to confirm manually typed body/title tags; line breaks, paragraph boundaries, tabs, blur and save leave them pending.
- Keep pending tag styling and the derived library index consistent, including soft breaks and formatting boundaries.
- Preserve candidate insertion with its automatic trailing space and caret placement.
- Store DESIGN_SYSTEM.txt in the project and add AGENTS.md and README guidance requiring future UI work to follow it; include both documents in package files.
- Regression coverage for confirmed/pending text, spaces, newlines, Unicode tags and rich body indexing.

## 1.3.0-test.20

- Add shared design tokens for typography, spacing, surfaces, action colors, focus, radii and elevation across library and editor controls.
- Use consistent SVG icons in formatting, context menus and folder disclosures.
- Replace the native theme select with an anchored keyboard-accessible selector; constrain anchored selectors to clipping pane and viewport bounds.
- Standardize popups, color picker, dialogs, selected/hover/disabled states and responsive controls.
- Add geometry regressions and light/dark action-label contrast checks; retain test.19 editor behavior.

## 1.3.0-test.19

- Replace only the actual #query DOM range immediately before the caret when accepting a tag, preserving empty paragraphs and soft breaks.
- Explicit caret placement after the inserted tag for mouse and keyboard acceptance.
- Allow suggestions before existing suffix whitespace.
- Added tag range regression tests for empty paragraphs, split inline query nodes and soft breaks.

## 1.3.0-test.18

- Count structural boundaries in caret bookmarks, preserving empty paragraphs and soft breaks during asynchronous tag repaint and undo.
- Update valid tag decorations in place instead of rebuilding every tag on ordinary input.
- Supply visible caret placeholders for empty formatted list items and paragraphs.
- Detect paint state from selected text leaves, including selections starting at element boundaries.
- Added structural caret and empty-format regression tests; detailed real DSH step-by-step acceptance recorded separately.

## 1.3.0-test.17

- Unified editor undo/redo for text, lists, quotes, colors and checklists; bounded in-memory history.
- Caret-anchored tag picker, keyboard navigation and reliable Escape dismissal; latest tag candidates.
- Close conflicting popups; consistent clipboard paste and visible failures.
- Safe tag rename/delete, filter migration, folder menu keyboard access.
- Readable block selector, calmer title scale and compact checklist spacing.

# 备忘录双轨版本记录

## 2026-11-27 · 1.3.0-test.16

- 测试线：恢复标签编辑反馈；未输入空格确认的 `#标签` 保持灰色，空格确认后切换为主题行动色；已有标签后再次输入 `#` 展示全部匹配候选。
- 标签装饰延后到浏览器完成当前输入后执行，并跳过普通 Enter 的结构输入，避免再次破坏 contentEditable 原生换行；正式线 `@local/notefold` 继续保持 `1.2.1`，不修改、不构建、不安装或同步正式版。
- 增加标签上下文、样式契约回归；真实浏览器的光标、IME、候选栏键盘选择仍需人工验收。

## 2026-11-27 · 1.3.0-test.15

- 测试线：恢复普通正文 Enter/回车的原生换行，不再在每次输入时重建标签 DOM；正式线 `@local/notefold` 继续保持 `1.2.1`，不修改、不构建、不安装或同步正式版。
- 编辑器右键选区改用中文本地化菜单（撤销、重做、剪切、复制、粘贴、全选），输入 `#` 时展示全部匹配已有标签；编辑器新增标签通过草稿状态立即刷新左侧索引。
- 左侧标签支持右键重命名、删除和按名称/数量排序；真实 contentEditable、剪贴板权限、IME 和菜单键盘行为仍需人工验收。

## 2026-11-27 · 1.3.0-test.14

- 测试线：移除标题/正文默认占位文案，统一暗色弹窗、菜单、对话框与提示的语义表面和弱阴影；正式线 `@local/notefold` 继续保持 `1.2.1`，不修改、不构建、不安装或同步正式版。
- 文件夹树左移图标并保留层级对齐；标签输入提供已有标签筛选，未空格确认时为灰色，输入空格后转为编辑器主题强调色；标签装饰为临时 UI 标记，不写入 Host HTML。
- 增加标签纯函数和 UI 源码契约回归；真实浏览器的 contentEditable 光标、IME、主题对比度和标签选择仍需人工验收。

## 2026-11-26 · 1.3.0-test.13

- 测试线：修复对话选区捕捉的列表符号回退；正式线 `@local/notefold` 继续保持 `1.2.1`，不修改、不构建、不安装或同步正式版。
- DSH `readText()` 可能把 CSS/HTML 列表标记投影到权威文本，而 `cloneContents()` 不含 marker。现在仅当安全 IR 确实包含 `ul/ol` 时，才容忍行首 `•/◦/▪/‣/⁃/–/—/-`、`1.`/`1)` 或复选标记；普通文本仍严格比较，失败继续纯文本回退。
- 增加圆点、编号、短划线回归测试；构建、语法检查和完整自动测试通过后再安装测试版。真实 DSH 选区、IME 和原生撤销仍需人工验收。

## 2026-11-26 · 1.3.0-test.12

- 测试线：按截图修正编辑器与文件夹视觉细节；正式线 `@local/notefold` 继续保持 `1.2.1`，不修改、不构建、不安装或同步正式版。
- 移除正文/标题编辑区域的彩色焦点框；首个块类型菜单改为自绘 listbox，固定从按钮下方展开，不再依赖原生 select 的弹出方向。
- 文件夹树为无子级节点保留对齐占位，统一各层级图标列；选中分支的背景覆盖整行，右侧计数列固定宽度，左右留白一致。
- 增加对应源码契约回归；真实页面的下拉键盘行为、主题对比度、IME、原生撤销/重做仍需人工验收。

## 2026-11-26 · 1.3.0-test.11

- 测试线：修复 test.10 色板向上展开的实际 CSS 选择器，使低矮编辑器在 `data-paint-placement=up` 时真正从按钮上方打开；正式线 `@local/notefold` 继续保持 `1.2.1`，不修改、不构建、不安装或同步正式版。
- 增加源码契约回归，覆盖实际 `.notefold-quick-paint-panel` 的向上定位；深浅色对比度、真实 DSH 页面、IME、原生撤销/重做、VoiceOver/NVDA 仍需人工验收。

## 2026-11-26 · 1.3.0-test.10

- 测试线：针对 UI/UX 审查实施结构、响应式、焦点和主题可读性优化；正式线 `@local/notefold` 继续保持 `1.2.1`，不修改、不构建、不安装或同步正式版。
- 列表头改为自然高度，搜索框纳入头部布局；中等宽度三栏布局为编辑器保留 320px 最小宽度；清理文档中的一行预览描述偏差。
- 色板根据可用视口向上/向下展开，正文/标题增加键盘可见焦点，统一面板/编辑器/弹层语义主题 token；工具栏采用命名 group 与普通 Tab 顺序。
- 增加 reduced-motion、forced-colors 和触控目标适配；颜色元数据保持兼容，但部分前景色使用更高对比度的渲染值。
- 真实 DSH 页面、IME、原生撤销/重做、VoiceOver/NVDA、窄宽度弹层仍需人工验收。

## 2026-11-26 · 1.3.0-test.9

- 测试线：针对 test.8 复查发现的色板弹层焦点风险补丁；正式线 `@local/notefold` 继续保持 `1.2.1`，不修改、不构建、不安装或同步正式版。
- 色板按钮不再阻止原生 `mousedown` 焦点行为；打开弹层后统一将焦点移入第一个色板按钮，鼠标、键盘和辅助技术路径保持一致。
- 增加源码契约回归，验证色板按钮没有阻止默认焦点动作；真实浏览器中的键盘/读屏体验仍需人工验收。

## 2026-11-25 · 1.3.0-test.8

- 测试线：`@local/notefold` 从 `1.3.0-test.7` 更新至 `1.3.0-test.8`。
- 正式线：`@local/notefold` 保持 `1.2.1`；本轮不修改、不构建、不安装或同步正式版，test.8尚无正式发布对应关系。
- 用户明确纠正后撤回test.7“所有操作收入格式”的布局，以高频操作低摩擦为本轮原则。

### 交互调整

- 标题/小标题/副标题/正文/圆点/短划线/编号/引用整合为一个下拉；BIUS四按钮直接平铺，待办/引用快捷按钮保留。颜色和高亮单独弹层；窄区允许工具行换行而不隐藏BIUS。
- 引用改用受保护的结构编辑：当前段落/BR或原始CR/LF硬行及选中的多行统一为一块，保留前后未选内容；不替换React拥有的编辑器根节点。引用内部以p续行，一条左侧边线；空行回车产生块外正文，右侧未编辑内容继续作为后续引用保留。
- 临时caret marker定位后立即清理；原生placeholder BR不被当成额外空行，避免回车时空行增生。异常时由编辑器恢复原文快照并提示。引用/列表结构操作仍不承诺完整浏览器原生撤销。
- 正文底部点击只在主键、无修饰键、非IME、未拖选、非控件/滚动条且在最后内容下方时创建/复用末尾根p；普通文字定位与选择优先。sheet/body撑满空白编辑区域。
- Host数据格式、schema=1、工作区授权、自动保存和对话捕捉保持不变，无笔记迁移。

### 验证边界

- 纯策略、源码契约及既有回归检查不替代真实DOM；引用Range/marker、空行退出、soft BR/raw LF、跨列表、多段颜色、下拉/BIUS、底部点击/拖选/滚动条与原生undo需在DSH实际验收。
- 客户端构建与语法检查通过，91项自动回归全部通过；包含统一下拉/平铺控制、引用续行/空行退出策略、CR/LF准确偏移、占位BR处理、末尾点击保护与新旧存储/捕捉回归。纯策略及源码契约不等同真实DOM验收。
- 视觉迭代：暗色三栏采用接近系统备忘录的深灰层级，三栏与顶部栏统一52px边界；列表底部统计行移除，失焦选中项保留浅灰底色、聚焦列表使用主题色且保持左右间距；笔记卡片时间右对齐，卡片不再显示三点按钮但保留右键/键盘菜单。
- 编辑器工具栏保持在顶部栏内，保存状态改为仅图标并保留悬停/无障碍提示；块类型改为无边框图标+下拉箭头，引用按钮重复点击移除引用；文字颜色显示真实颜色的“A”，移除与默认色重复的黑色色板入口；高亮使用不混色的实际色块。
- 工具栏与引用实现经过独立只读审查；审查发现的原始换行行边界问题已修复并补测。正式版25文件SHA-256与基线一致。
- test.8安装回执为 `application: applied`，无插件警告；包管理器存在非阻断peer依赖提示。请先保存编辑并刷新现有DSH页面，若仍显示旧模块可重启DSH；真实页面的Range/Enter/IME/拖选/焦点/原生undo仍待人工验收。
- 本轮只在已有DSH插件内更新，无独立应用、无新服务器、无新依赖。

## 2026-11-25 · 1.3.0-test.7

- 测试线：`@local/notefold` 从 `1.3.0-test.6` 更新至 `1.3.0-test.7`。
- 正式线：`@local/notefold` 保持 `1.2.1`；本轮不修改、不构建、不安装或同步正式版，双轨发布关系仍待用户确认。

### 格式工具栏

- 编辑器头部保持一个「格式」按钮，点击后打开单层面板；不再把操作横向铺在头部，适配窄编辑区。
- 字号下拉提供标题（h1）、小标题（h2）、副标题（h3）和正文（p）；并列提供粗体、斜体、下划线、删除线、待办、圆点、短划线、编号和引用块。
- 文字颜色使用默认/黑/灰/红/橙/绿/蓝/紫固定色板；文字高亮使用无/黄/绿/蓝/粉/紫固定色板。只允许互斥的 `span data-color` 或 `span data-highlight`，两者叠加使用嵌套span，不接收任意style、事件或外部资源。`</span>`明确允许，裸span禁止。
- 颜色操作直接传递当次点击值；浏览器原生命令生成的font/span样式在序列化前转为固定元数据，default/none使用主题文字/纸面背景，不把默认硬编码为黑色。字号下拉保留原生mousedown，不会因阻止默认动作而打不开。
- 新增h1的显示/存储与捕捉投影支持；小标题、副标题、删除线和引用块均保留既有受控语义。
- 自动保存、标签、列表语义、对话富文本捕捉及Host安全边界保持不变。

### 验证边界

- 客户端构建及语法检查通过，74项自动回归全部通过（含格式菜单策略、固定颜色/高亮白名单、RGB canonicalization、列表语义、富文本捕捉/存储/布局/草稿安全）。
- 独立源码UI/UX和安全复审已完成，无剩余阻断项；真实DOM的字号下拉、选区着色、默认颜色恢复、高亮、引用块、IME、焦点和原生undo仍需手动验收，不能以纯策略/源码契约检查替代。
- test.7安装回执为 `application: applied`、无插件警告；包管理器有非阻断peer依赖提示，未执行其升级建议。正式版25文件SHA-256与基线一致。
- 本轮更新Host颜色/高亮白名单，请保存编辑后重启DSH，不仅刷新页面。重启后的真实保存和页面行为尚未验收。

## 2026-11-25 · 1.3.0-test.6

- 测试线：`@local/notefold` 从 `1.3.0-test.5` 更新至 `1.3.0-test.6`，优化对话选文格式保留。
- 正式线：`@local/notefold` 保持 `1.2.1`；不修改、不构建、不安装或同步，尚未建立test.6的正式发布对应关系。
- 原「引用文本」仍使用DSH原有纯文本引用链路，不改DSH核心源码。

### 调整

- 「添加至备忘录」在弹层获得焦点前快照获准选区，优先保留基础列表、段落换行、粗体/斜体，转成现有受控HTML。只克隆选中范围，必要时补所选列表/行内格式祖先，不读取选区外正文。
- 转换结果的归一可见文字必须匹配 `readText()` 权威文本；越界、隐藏/排除内容、复杂不支持内容、容量/深度超限或异常时，整体回退到原选文纯文本并提示。不透传任意HTML属性、脚本、URL或媒体。
- 新增Host `appendFragment` 动作，与agent/HTTP共用串行存储逻辑，读取最新笔记末尾追加并校验安全白名单、单条/总容量、Trash、版本。`appendText`原语义不变，schema仍1。
- 保留草稿先保存、失败选文暂存、未确认写入不盲目重试等安全行为；选文去重将格式纳入比较。
- 不承诺复杂表格/公式、原编号起点或整篇排版，编号片段可能从1重排。实际选区/焦点/marker及原生undo仍需在DSH人工验收。
- 客户端构建及语法检查通过，69项自动回归全部通过；含12项富文本转换/回退策略与实际HTML白名单断言、富文本/纯文本请求分流、并发和容量边界。纯IR和源码契约检查不等同真实DOM选区或浏览器验收。
- 最终源码经独立只读UI/UX与安全审查，无剩余阻断项；安装test.6回执为 `application: applied`，无插件警告（包管理器有非阻断peer依赖提示）。正式版25文件SHA-256与基线一致。
- 本轮涉及Host模块更新，安装后请保存当前编辑并重启DSH，不能仅以刷新页面作为后端更新验证。重启后的实际捕捉/写入与页面行为尚未验收。

## 2026-11-25 · 1.3.0-test.5

- 测试线：`@local/notefold` 从 `1.3.0-test.4` 更新至 `1.3.0-test.5`。
- 正式线：`@local/notefold` 仍为 `1.2.1`，本轮不修改、不构建、不安装或同步；尚未建立test.5的正式发布对应关系。
- 用户截图明确短划线是与圆点/编号并列的列表类型，撤回test.4中误解为纯文本前缀的行为。

### 调整

- 行首 `-` + 空格生成真正的短划线列表，使用独立语义 `ul data-list-style="dash"`，渲染为 `– 内容` 并缩进；续项、空项退出、清洗和重开均保留类型。
- 工具栏新增「短划线列表」，与圆点和编号分开；八项操作仍按头部实际宽度自适应折叠。切换短划线/圆点/待办时元数据互斥。
- Host只额外接受精确的dash属性，不开放任意style、其他data值或多个混合属性；工具body说明与白名单同步。schema保持1，旧笔记无需迁移，不自动改写已有普通短横线文本。
- 旧测试版不认识新dash属性，不建议将产生dash笔记的测试库直接回退到旧代码编辑。正式库与测试库仍隔离。
- 客户端构建与语法检查通过，46项自动回归全部通过（含dash创建/更新/重开、严格属性拒绝、快捷输入/续项策略）。独立只读源码审查未发现阻断项。
- test.5安装回执为 `application: applied`，无插件警告；正式版25文件校验值不变。**本轮改动Host保存白名单，需重启DSH加载全新Host模块，不仅刷新页面；重启后的实际写入尚未验收。**
- 没有真实浏览器验收。短划线marker、八项格式栏、列表往返切换/光标、原生undo限制仍需实际DSH复测。

## 2026-11-25 · 1.3.0-test.4

- 测试线：`@local/notefold` 从 `1.3.0-test.3` 更新至 `1.3.0-test.4`，修复用户反馈的编号连续回车和短横线语义。
- 正式线：`@local/notefold` 保持 `1.2.1`，不修改、不构建或发布正式版；无数据迁移。
- 发布关系：test.4 尚未确认同步至正式版。

### 修复

- `-` + 空格保留字面短横线与空格，不再自动创建圆点列表；工具栏项目符号功能不变，`1.` + 空格仍生成编号，`#`仍用于标签。
- 非空编号/圆点/待办的 Enter 统一由当前列表局部拆分处理，空项 Enter 退出；保留原列表类型，不再依赖原生续项。
- 局部列表替换改为精确 DOM 节点插入，避免原生 insertHTML 对列表类型的再次归一化。临时定位属性不再需要；新待办才赋未勾选状态，普通列表不写入待办属性。
- 此举优先保证内容及列表类型稳定；列表结构变化不保证浏览器原生撤销完整覆盖，未增加第二套撤销栈。此限制及真实浏览器复测范围已写入验收说明。
- 客户端构建、语法检查及42项回归检查通过；新增连续Enter策略与精确结构替换契约检查。独立只读审查无阻断项；纯策略/源码测试不等同真实浏览器复现与验收。
- 插件管理器安装test.4回执为 `application: applied`，无插件警告；正式版25文件SHA-256与基线一致。请刷新现有DSH页面复测，原生撤销与嵌套列表仍需人工验收。

## 2026-11-25 · 1.3.0-test.3

- 测试线：`@local/notefold` 从 `1.3.0-test.2` 更新至 `1.3.0-test.3`，按用户实际使用反馈调整。
- 正式线：`@local/notefold` 保持 `1.2.1`；本次不修改、不构建、不安装正式线，不迁移笔记。
- 发布关系：test.3 未确认同步到正式版；test.2 的格式栏收敛方案被本轮明确反馈替代，不删除旧格式或数据。

### 六项调整

1. 文件夹栏、备忘录列表栏右缘各自可拖动，独立200–300px，并保存本机宽度偏好；可用方向键/Home/End，双击恢复默认。单栏模式隐藏分隔条。
2. 去掉正文编辑时选中笔记的内嵌侧边框；列表焦点内为主题底色，失焦为灰色，只保留必要的键盘焦点提示。
3. 修复待办转换后的光标位置；提供项首退格取消待办/空项退出、键盘删除待办控件和清单续行行为，保留其他项与文字。
4. 加入行首 `1.` + 空格、`-` + 空格自动列表。`#` 不参与标题转换，继续用于标签。IME合成期间不触发快捷规则。
5. 七项既有格式移入编辑器头部导航，宽时全部露出，窄时折叠为一个「格式」入口，展开单层全部操作，不再有「更多格式」。
6. 时间在正文顶部居中，收紧上下留白。

### 验证边界

- 客户端构建及语法检查通过，40项自动规则/回归检查通过（含8项编辑输入策略、4项布局策略与契约检查）；源码独立UI/UX审查。检查了正式版25个文件的更新前后SHA-256一致，未改正式版。不以纯规则测试代替浏览器行为。
- 最终test.3通过插件管理器重新安装，回执为 `application: applied`、无插件警告；包管理器有非阻断的peer依赖提示。正式版未安装或切换。
- 没有已连接的浏览器操作工具。当前DSH地址未认证HTTP请求返回401，未尝试获取认证信息。实际 DSH 中拖宽、折叠与选区、IME、待办光标/删除、原生撤销及主题仍需手动验收。
- 仍使用既有受控富文本和存储域，无 Markdown 源码模式、附件或表格新增。

## 2026-11-25 · 1.3.0-test.2

- 测试线：`@local/notefold`，从 `1.3.0-test.1` 更新至 `1.3.0-test.2`。
- 正式线：`@local/notefold` 仍为 `1.2.1`；本次未修改、构建或发布正式线，也未迁移笔记。
- 发布关系：test.2 尚未获得用户正式同步确认，不与任何新正式版建立发布对应关系。

### 改动

- 格式面板默认只露出粗体、斜体、项目符号、核对清单。小标题、下划线和编号列表保留，移入「更多格式」。补充折叠状态、选区保持、ARIA 和触屏热区。
- 宽屏「新建」显示图标及文字，≤580px 的窄屏仅图标；保留 tooltip 和可访问名称。
- 对话捕捉沿用现有的「先保存草稿，再追加」队列；新增临时草稿失败的原弹层重试入口。冲突单独提示；写入结果不确定时不开放盲目重试，避免重复追加。
- 保存成功后增加「打开备忘录」入口，定位目标笔记；不强制切走当前对话。
- 选文新建使用短首行标题；长首行或句末标点结尾改用「来自对话的备忘录」。正文完整保留。
- 保留全部旧文件夹、标签、搜索、置顶、复制、回收站和安全边界，不改变存储 schema，不新增 Markdown、图片、表格或附件系统。

### 验证范围

- 构建、语法检查、存储/控制器/捕捉/搜索等自动回归测试。
- UI/UX 通过源码独立审查；无法控制已登录 DSH 页面，实际页面的 IME、选区、原生撤销/重做、清单自定义状态、响应式和主题仍需人工验收。
- 文本沿用浏览器原生撤销；清单 data 属性直接变更是否可被原生撤销完整覆盖尚未确认，不宣称已支持完整编辑历史。
