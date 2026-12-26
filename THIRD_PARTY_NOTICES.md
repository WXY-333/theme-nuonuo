# 第三方组件与素材声明

主题自身代码采用根目录 [LICENSE](LICENSE) 中的 GNU GPL v3（`GPL-3.0-only`）。第三方组件保留各自的版权和许可，不因打包进主题而改为 GPL。分发主题或安装包时，请一并保留本文件及 `licenses/` 中的许可证全文。

## 主题作者与原创素材

- Copyright (c) 2026 Serenity（https://github.com/atangccc）。
- Copyright (c) 2026 Wangxinyang（https://github.com/WXY-333）。
- 模板和主题资源中已有的作者、版权及许可声明应继续保留。
- 据维护者说明，随主题提供的自制图片与设计素材，源码位于 `src/assets/`，构建后位于 `templates/assets/`，包括 `theme-logo.webp`、`theme-logo.svg`、`default-avatar.svg`、`cat-loading.webp` 和 `card_thumb_astrahub.webp`，为主题作者原创，随本项目以 GPL-3.0-only 提供。下列第三方字体、图标与代码不属于这一原创声明的范围。

## Font Awesome Free 7.3.1

四个字体文件的内嵌名称与版本信息均标明来自 Font Awesome 7.3.1：

| 文件（位于 `templates/assets/`） | 内容 | 许可 |
| --- | --- | --- |
| `fa-brands-400.woff2` | Font Awesome 7 Brands | SIL OFL 1.1 |
| `fa-regular-400.woff2` | Font Awesome 7 Free Regular | SIL OFL 1.1 |
| `fa-solid-900.woff2` | Font Awesome 7 Free Solid | SIL OFL 1.1 |
| `fa-v4compatibility.woff2` | Font Awesome v4 Compatibility | SIL OFL 1.1 |

Copyright (c) 2026 Fonticons, Inc.（https://fontawesome.com），保留字体名称为 “Font Awesome”。这些字体可按 OFL 条款随主题使用和再分发；须保留版权与许可证，不得单独出售字体，修改时须遵守保留字体名称等限制。

`src/styles/main.css` 从锁定的 `@fortawesome/fontawesome-free@7.3.1` 引入官方配套样式，构建为 `templates/assets/main-*.css`，其代码采用 MIT。Font Awesome 上游对 SVG / JS 格式图标另采用 CC BY 4.0；本仓库上述 WOFF2 字体适用 OFL 1.1。

- 项目：https://github.com/FortAwesome/Font-Awesome
- 授权说明：https://fontawesome.com/license/free
- 本地许可证全文：[licenses/fontawesome-LICENSE.txt](licenses/fontawesome-LICENSE.txt)
- 许可证来源：https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/LICENSE.txt

品牌图标中的商标权归各自权利人所有，图标许可不代表获得商标授权或品牌背书。

## 随前端资源分发的第三方代码与图标

当前版本的可编辑前端源码位于 `src/`，依赖声明与实际解析版本分别见 `package.json`、`package-lock.json`。安装包由 `npm run build` 生成，`BUILD_INFO.json` 记录源码指纹和构建结果；不再以手工修改的历史压缩脚本作为构建输入。

| 组件 | 本工程的版本 | 用途 | 许可与许可证全文 |
| --- | --- | --- | --- |
| React / React DOM / Scheduler | 19.2.7 / 19.2.7 / 0.27.0 | React 页面、DOM 渲染与调度 | MIT；见 [React](licenses/react-LICENSE.txt)、[React DOM](licenses/react-dom-LICENSE.txt)、[Scheduler](licenses/scheduler-LICENSE.txt) |
| Lucide React | 0.577.0 | 图标组件工厂；`src/components/icons.jsx` 保留现有 SVG 节点数据，节点数据历史版本不作推定 | ISC；源自 Feather 的部分保留 Cole Bemis 的 MIT 声明，见 [lucide-LICENSE.txt](licenses/lucide-LICENSE.txt) |
| Motion / Framer Motion / Motion DOM / Motion Utils | 12.23.24 / 12.43.0 / 12.43.0 / 12.39.0，均由锁文件固定 | 页面动效及按需加载的动画功能 | MIT；见 [Motion](licenses/motion-LICENSE.txt)、[Framer Motion](licenses/framer-motion-LICENSE.txt)、[Motion DOM](licenses/motion-dom-LICENSE.txt)、[Motion Utils](licenses/motion-utils-LICENSE.txt) |
| JSON5 | 2.2.3 | 解析 Halo 页面内联数据 | MIT；见 [json5-LICENSE.txt](licenses/json5-LICENSE.txt) |
| i18n-jsautotranslate / translate.js | 4.0.0 | On-demand browser page translation | MIT; [translate-LICENSE.txt](licenses/translate-LICENSE.txt) |
| Tailwind CSS | 4.1.18 | 从源码中的类名及明确的候选清单生成工具样式 | MIT；见 [tailwind-LICENSE.txt](licenses/tailwind-LICENSE.txt) |
| Vite | 7.3.1 | 前端构建及生成的模块预加载辅助代码 | MIT；见 [vite-LICENSE.txt](licenses/vite-LICENSE.txt) |

Font Awesome 的字体与样式版本为 7.3.1，许可见上一节。构建脚本还会将锁定运行时依赖及其依赖链的许可证复制到安装包的 `licenses/dependencies/`，其中 `inventory.json` 列出实际版本、许可标识和文本路径。构建、测试工具的完整依赖也由锁文件确定，安装后可在各依赖包中查阅相应许可。

已有版权与许可声明继续保留；本次按已安装的锁定依赖复核许可文本，存在差异的旧文本保留于 `licenses/history/`。这里列出的版本是当前源码工程实际构建所用版本，不追溯推定历史压缩制品中无法确认的版本。

许可证原文来源：

- https://github.com/facebook/react/blob/main/LICENSE
- https://github.com/lucide-icons/lucide/blob/main/LICENSE
- https://github.com/motiondivision/motion/blob/main/LICENSE.md
- https://github.com/json5/json5/blob/main/LICENSE.md
- https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE

## 远程图片与站点内容

PC 与手机默认使用主题内置壁纸（源码 `src/assets/default-wallpaper.webp`，构建后为 `templates/assets/default-wallpaper.webp`），自定义壁纸地址默认为空。管理员可选择本站附件或自行填写图片、视频及随机图片接口地址。外部接口返回的图片不属于主题作者的原创声明，也不因主题采用 GPL 而获得 GPL 授权；其使用权应按实际来源确认。发布截图等材料时也应确认所展示内容的授权。数据传输与关闭方式见 [README](README.md) 的「外部服务与隐私说明」。

站点管理员配置的头像、封面、文章图片、视频、字体及插件返回的素材，权利归各自权利人所有，由使用者按实际来源遵守相应授权。
