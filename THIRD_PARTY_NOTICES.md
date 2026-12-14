# 第三方组件与素材声明

主题自身代码采用根目录 [LICENSE](LICENSE) 中的 GNU GPL v3（`GPL-3.0-only`）。第三方组件保留各自的版权和许可，不因打包进主题而改为 GPL。分发主题或安装包时，请一并保留本文件及 `licenses/` 中的许可证全文。

## 主题作者与原创素材

- Copyright (c) 2026 Serenity（https://github.com/atangccc）。
- Copyright (c) 2026 Wangxinyang（https://github.com/WXY-333）。
- 模板和主题资源中已有的作者、版权及许可声明应继续保留。
- 据维护者说明，随主题提供的自制图片与设计素材，包括 `templates/assets/` 中的 `theme-logo.png`、`theme-logo.svg`、`default-avatar.svg`、`cat-loading.gif` 和 `card_thumb_astrahub_1784731991120-DyOpxOuR.jpg`，为主题作者原创，随本项目以 GPL-3.0-only 提供。下列第三方字体、图标与代码不属于这一原创声明的范围。

## Font Awesome Free 7.3.1

四个字体文件的内嵌名称与版本信息均标明来自 Font Awesome 7.3.1：

| 文件（位于 `templates/assets/`） | 内容 | 许可 |
| --- | --- | --- |
| `fa-brands-400-Bs6tcqqs.woff2` | Font Awesome 7 Brands | SIL OFL 1.1 |
| `fa-regular-400-DRN8N0d1.woff2` | Font Awesome 7 Free Regular | SIL OFL 1.1 |
| `fa-solid-900-IAB4Droh.woff2` | Font Awesome 7 Free Solid | SIL OFL 1.1 |
| `fa-v4compatibility-CErXDOsT.woff2` | Font Awesome v4 Compatibility | SIL OFL 1.1 |

Copyright (c) 2026 Fonticons, Inc.（https://fontawesome.com），保留字体名称为 “Font Awesome”。这些字体可按 OFL 条款随主题使用和再分发；须保留版权与许可证，不得单独出售字体，修改时须遵守保留字体名称等限制。

`templates/assets/index-06ca81a8.css` 中包含 Font Awesome 配套样式，其代码采用 MIT。Font Awesome 上游对 SVG / JS 格式图标另采用 CC BY 4.0；本仓库上述 WOFF2 字体适用 OFL 1.1。

- 项目：https://github.com/FortAwesome/Font-Awesome
- 授权说明：https://fontawesome.com/license/free
- 本地许可证全文：[licenses/fontawesome-LICENSE.txt](licenses/fontawesome-LICENSE.txt)
- 许可证来源：https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/LICENSE.txt

品牌图标中的商标权归各自权利人所有，图标许可不代表获得商标授权或品牌背书。

## 随前端资源分发的第三方代码与图标

以下组件可从当前资源的代码特征识别。除 React 和上述字体外，当前仓库没有依赖清单可用于确认准确版本，因此不推定其版本号。

| 组件 | 当前资源中的用途 / 位置 | 许可与版权 | 本地许可证全文 |
| --- | --- | --- | --- |
| [React / React DOM / Scheduler](https://github.com/facebook/react) | 主 JS 中的 React 19.2.7 运行时、DOM 渲染及调度代码 | MIT；Meta Platforms, Inc. and affiliates | [react-LICENSE.txt](licenses/react-LICENSE.txt) |
| [Lucide](https://github.com/lucide-icons/lucide) | 主 JS 中的 Lucide SVG 图标组件 | ISC；Lucide Icons and Contributors；源自 Feather 的图标另保留 Cole Bemis 的 MIT 声明 | [lucide-LICENSE.txt](licenses/lucide-LICENSE.txt) |
| [Motion / Framer Motion](https://github.com/motiondivision/motion) | 主 JS 与 `motion-features-Dzwfh3a0-provider-icons.js` 中的动画代码 | MIT；Motion B.V. | [motion-LICENSE.txt](licenses/motion-LICENSE.txt) |
| [JSON5](https://github.com/json5/json5) | 主 JS 中的 JSON5 解析代码 | MIT；Aseem Kishore and others | [json5-LICENSE.txt](licenses/json5-LICENSE.txt) |
| [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) | 主 CSS 中的工具样式与 `--tw-*` 属性 | MIT；Tailwind Labs, Inc. | [tailwind-LICENSE.txt](licenses/tailwind-LICENSE.txt) |

主 JS 当前为 `templates/assets/index-fa7b38c4-provider-icons.js`，主 CSS 当前为 `templates/assets/index-06ca81a8.css`。文件名可能随后续打包变化。上述许可证文件保留了上游版权、许可正文及免责声明；版本未明的组件使用上游默认分支公开的许可证文本，后续取得依赖清单时应与实际版本复核。

许可证原文来源：

- https://github.com/facebook/react/blob/main/LICENSE
- https://github.com/lucide-icons/lucide/blob/main/LICENSE
- https://github.com/motiondivision/motion/blob/main/LICENSE.md
- https://github.com/json5/json5/blob/main/LICENSE.md
- https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE

## 远程图片与站点内容

PC 与手机默认使用主题内置的 `templates/assets/default-wallpaper.png` 壁纸，自定义壁纸地址默认为空。管理员可选择本站附件或自行填写图片、视频及随机图片接口地址。外部接口返回的图片不属于主题作者的原创声明，也不因主题采用 GPL 而获得 GPL 授权；其使用权应按实际来源确认。发布截图等材料时也应确认所展示内容的授权。数据传输与关闭方式见 [README](README.md) 的「外部服务与隐私说明」。

站点管理员配置的头像、封面、文章图片、视频、字体及插件返回的素材，权利归各自权利人所有，由使用者按实际来源遵守相应授权。
