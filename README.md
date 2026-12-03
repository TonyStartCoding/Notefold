# Notefold

Notefold 1.0 是 DeepSeek Harness 的本地笔记插件。侧栏选择「Notefold」打开。

支持文件夹、标签、富文本、置顶、搜索、日期与标题排序、深浅主题、八种语言和对话选文保存。

安装：解压发布 ZIP，将 notefold 文件夹保存在固定位置；在 DSH「插件 → 添加插件 → 安装第三方插件」输入该文件夹的完整路径，安装后启用。

包名 @local/notefold，客户端模块、面板和 API 为 Notefold 命名，助手工具名为 notefold，CSS 前缀为 notefold-。标题与打开入口在八种语言下统一使用 Notefold 品牌，笔记、文件夹等普通名词仍本地化。

旧版兼容：存储域 local_os_notes 和组件 ID local-os-notes 保留原值，保证已有正式数据及组件配置继续使用；主题和栏宽优先读取 @local/notefold 键，未设置时读取旧 @local/os-notes 键。测试笔记库不会导入。旧版与新版不应同时启用，以免同一笔记库由两个插件并行写入。

维护：遵循 DESIGN_SYSTEM.txt；运行 node build.mjs、node --check client.js 和 node --test *.test.mjs。原生窗口拖动仍保留之前的自动化验收限制。
