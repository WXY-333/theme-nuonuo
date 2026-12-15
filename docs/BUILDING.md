# 源码、构建与安装包

页面与交互源码位于 `src/`，依赖版本由 `package.json` 和 `package-lock.json` 管理。运行 `npm run build` 编译前端资源并生成 Halo 安装包。

## 环境与命令

推荐 Node.js **22.18.0**、npm **10.9.3**；Node 要求见 `package.json`，版本文件为 `.nvmrc`。

```sh
npm ci
npm run check
npm test
npm run build
npm run verify:release
```

Windows PowerShell 若拦截 `npm.ps1`，可将命令中的 `npm` 写为 `npm.cmd`，无需调整全局执行策略。

首次安装依赖需要访问 npm 注册表。请使用锁文件对应的 `npm ci`；依赖版本更新应同时更新 `package.json` 和 `package-lock.json` 并重新验证。

`npm run dev` 提供前端开发预览，使用项目已有的演示数据；它不模拟真实 Halo 的服务端 Finder、账号或插件行为。实际联调应安装构建包到测试 Halo。

## 输入和输出

- `src/main.jsx`：React 挂载入口。
- `src/app/ThemeApp.jsx`：页面组件、导航与交互，采用可编辑 JSX。
- `src/components/icons.jsx`：图标节点数据及具名组件。
- `src/runtime/`：文章归一化、插件数据与 Halo 页面导航。
- `src/features/`：分页、文章弹层、评论、天气、一言、图库等独立功能模块。
- `src/styles/`：自定义样式、设计变量 `tokens.css`、Tailwind 入口及明确的工具类候选清单。
- `src/assets/`：主题自带图片等静态素材。
- `templates/`：Halo / Thymeleaf 模板；其中逻辑资源名在构建时替换为带内容哈希的文件名。
- `vite.config.js`、`scripts/`：编译、资源关联、许可收集与打包过程。

`npm run build` 会实际编译 JSX、打包 npm 依赖、生成 Tailwind 样式、关联模板中的资源路径，并创建：

```text
dist/theme-nuonuo/                 Halo 安装目录
  templates/assets/               编译后的 JS、CSS、字体和图片
  BUILD_INFO.json                 源码指纹、依赖与输出文件校验值
  LICENSE、THIRD_PARTY_NOTICES.md
  licenses/
theme-nuonuo-1.0.0.zip             项目根目录，覆盖原名安装包
```

构建输入为 `src/`、`templates/`、配置文件和锁定依赖。修改源码后重新构建，`dist/` 中的文件会被覆盖。`node_modules/`、构建缓存与 `dist/` 已被 Git 忽略，无需提交；安装包由 `dist/theme-nuonuo/` 的内容生成。

## 验证构建对应关系

```sh
npm run verify:reproducible
```

该命令分别清空构建目录并构建两次，比较 ZIP 的 SHA-256。ZIP 的元数据时间固定以便重复构建比较；`BUILD_INFO.json` 中的 `sourceSha256` 覆盖源码、模板、配置、锁文件、脚本、文档和测试，不依赖 Git 是否已提交。建议使用上述固定 Node/npm 版本复核。

发布前应把完整源码、锁文件、脚本、模板与许可提交到公开仓库，固定相应提交或版本标签，再由该提交生成并上传安装包。GitHub 的源码下载包用于开发；在 Halo 中安装请使用构建生成的主题 ZIP。不要只公开 `templates/` 和编译后的资源。

## 测试

`npm test` 直接测试源码模块。`npm run test:browser` 使用本机 Chrome/Chromium 对构建后的资源执行隔离的浏览器检查；可用 `CHROME_BIN` 指定浏览器路径。浏览器测试使用公开的合成数据，不代替真实插件联调。

发布前，请在实际 Halo 环境中检查主要页面、账号功能、分页和文章弹层，并验证已启用插件及外部服务。
