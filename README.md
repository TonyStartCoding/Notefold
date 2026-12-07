# Notefold

Notefold 1.0 是 DeepSeek Harness 的本地笔记插件。侧栏选择「Notefold」打开。

支持文件夹、标签、富文本、置顶、搜索、日期与标题排序、深浅主题、八种语言和对话选文保存。

安装：在 DSH「插件 → 添加插件 → 安装第三方插件」中输入预构建包地址：

```text
https://github.com/TonyStartCoding/Notefold/releases/download/v1.0/notefold-1.0.tgz
```

也可输入源码仓库地址 `https://github.com/TonyStartCoding/Notefold`。客户端已预构建，无需安装时执行构建脚本。ZIP 方式仍可用：解压后将 notefold 文件夹放在固定位置，填写其完整路径并启用。

市场图标见 `assets/icon-180.png`。官方 Schemastery 由兼容的宿主提供；开发环境通过 devDependencies 安装同一版本。

包名 @local/notefold，客户端模块、面板和 API 为 Notefold 命名，助手工具名为 notefold，CSS 前缀为 notefold-。标题与打开入口在八种语言下统一使用 Notefold 品牌，笔记、文件夹等普通名词仍本地化。

旧版兼容：存储域 local_os_notes 和组件 ID local-os-notes 保留原值，保证已有正式数据及组件配置继续使用；主题和栏宽优先读取 @local/notefold 键，未设置时读取旧 @local/os-notes 键。测试笔记库不会导入。旧版与新版不应同时启用，以免同一笔记库由两个插件并行写入。

维护：遵循 DESIGN_SYSTEM.txt；运行 node build.mjs、node --check client.js 和 node --test *.test.mjs。原生窗口拖动仍保留之前的自动化验收限制。
