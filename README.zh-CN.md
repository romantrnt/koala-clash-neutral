[English](README.md) · [Русский](README.ru.md) · [**简体中文**](README.zh-CN.md)

[![Stylesheet: Download CSS](https://img.shields.io/badge/Stylesheet-Download%20CSS-3C7261?style=flat-square&logo=css&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) [![Release: v1.0.0](https://img.shields.io/badge/Release-v1.0.0-584096?style=flat-square&logo=github&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/tag/v1.0.0) [![Build checks](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml/badge.svg?branch=main)](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml)

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-6B7280?style=flat-square)](LICENSE)

<img align="right" width="96" height="96" src="docs/readme/mascot.png" alt="">

# Koala Neutral

灰度主题，适用于 [Koala Clash](https://github.com/coolcoala/koala-clash)。浅色、深色和跟随系统的切换仍然有效；地图颜色更柔和，红色与绿色连接状态保持可辨。

**请先检查 Koala Clash 版本。** 下方安装方法已对照 **1.4.1 和 1.6.1** 的源码检查。已检查的 **1.7.1 和 1.7.4** 移除了独立主题编辑器及导入控件，加载器也忽略 `default.css` 内的自定义 CSS。此方法不能在这些版本安装主题。[兼容性](#兼容性)

[**下载 neutral.css**](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) · [查看源码](neutral.css)

<img src="docs/readme/palette.png" width="390" alt="Koala Neutral 实际浅色和深色调色板，以及绿色的已连接状态">
<img src="docs/showcase/cover.webp" width="1280" alt="Koala Neutral 浅色与深色调色板">

## 在 Koala Clash 1.4.1 / 1.6.1 中安装

1. 下载 [neutral.css](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css)。
2. 在 Koala Clash 的 **Settings（设置）** 中点击版本号 **七次**，显示原生主题控件。
3. 在 **Appearance → Theme（外观 → 主题）** 中选择 **Default（默认）**，点击铅笔打开 **Edit Theme（编辑主题）**。先将已有 CSS 备份到安全位置，再粘贴下载的 CSS 并确认。

| 目的 | 操作 |
| --- | --- |
| 刷新订阅时保留主题 | 安装到 **Default**。Auto、Light、Dark 仍由 Koala 原有控件管理。 |
| 不修改默认主题 | 使用 **Import Theme（导入主题）** 并选择 **Koala Neutral**。某些订阅变更可能使 Koala 切回默认主题。 |
| 撤销主题 | 打开同一个编辑器，恢复旧 CSS；如果原来为空，清空编辑器即可。 |

已检查的版本将样式表保存在 Koala 自己的用户数据目录。CSS 是独立样式文件，不是替代应用构建，也不会自行更新。升级应用后，即使 CSS 仍在磁盘上，主题支持也可能改变。

## 兼容性

原生主题加载器和调色板已对照发行源码 **1.4.1** 与 **1.6.1** 检查。样式表仍然是独立 CSS 文件。

**1.7.1 和 1.7.4 不兼容上述安装方法。** [1.7.4 的加载器](https://github.com/coolcoala/koala-clash/blob/1.7.4/src/main/resolve/theme.ts) 对 `default.css` 返回空的自定义 CSS。[外观设置](https://github.com/coolcoala/koala-clash/blob/1.7.4/src/renderer/src/components/settings/sections/interface.tsx) 提供 System、Light、Dark，没有独立编辑或导入主题的控件。这些版本尚无经过验证的替代安装方法。

工作流用于报告上游兼容性变化；检查失败不代表主题安装成功。不需要重新打包的应用、安装器、配置或订阅。本文不建议降级应用。

非官方样式表。Koala Clash 由上游作者维护。

## 许可证

仓库采用 [GNU GPL v3.0](LICENSE)。这不改变上游项目及其作者的权利。
