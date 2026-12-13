[**English**](README.md) | [Русский](README.ru.md) | [简体中文](README.zh-CN.md)

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-6B7280?style=flat-square)](LICENSE)

<img align="right" width="96" height="96" src="docs/readme/mascot.png" alt="">

# Koala Neutral

[![Stylesheet: Download CSS](https://img.shields.io/badge/Stylesheet-Download%20CSS-3C7261?style=flat-square&logo=css&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) [![Release: v1.0.0](https://img.shields.io/badge/Release-v1.0.0-584096?style=flat-square&logo=github&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/tag/v1.0.0) [![Build checks](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml/badge.svg?branch=main)](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml)

A grayscale theme for [Koala Clash](https://github.com/coolcoala/koala-clash). Light and dark still switch normally; connection states keep their colors.

**Check your Koala Clash version first.** The installation below was checked against **1.4.1 and 1.6.1**. In **1.7.1 and the checked 1.7.4**, upstream removed the standalone theme editor/import controls, and the loader ignores custom CSS stored as `default.css`. These instructions do not install the theme on those releases. [Compatibility](#compatibility)

[**Download neutral.css**](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) · [View source](neutral.css)

<img src="docs/readme/palette.png" width="390" alt="Actual Koala Neutral light and dark colors, with the green connected state">

## Install on Koala Clash 1.4.1 / 1.6.1

1. Download [neutral.css](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css).
2. In Koala Clash **Settings**, click the version number **seven times** to reveal the native theme controls.
3. Under **Appearance → Theme**, choose **Default**, open **Edit Theme** (the pencil), copy any existing CSS somewhere safe, then paste the downloaded CSS and confirm.

| If you want to… | Do this |
| --- | --- |
| Keep the theme during subscription refresh | Install into **Default**. Auto, Light and Dark still follow the normal Koala controls. |
| Keep Default untouched | Use **Import Theme** and pick **Koala Neutral**. Some subscription changes can send Koala back to Default. |
| Undo the theme | Open the same editor and restore the old CSS, or clear the editor if it was empty. |

The tested versions save the stylesheet in Koala’s own user data. The CSS is not a replacement build and does not update itself. An app upgrade can change theme support even when the saved CSS remains on disk.

## Compatibility

The native theme loader and palette were checked against release source **1.4.1** and **1.6.1**. The stylesheet remains a standalone CSS file.

**1.7.1 and 1.7.4 are incompatible with the installation above.** In [1.7.4’s loader](https://github.com/coolcoala/koala-clash/blob/1.7.4/src/main/resolve/theme.ts), `default.css` produces empty custom CSS. Its [Appearance settings](https://github.com/coolcoala/koala-clash/blob/1.7.4/src/renderer/src/components/settings/sections/interface.tsx) expose System, Light and Dark, without the standalone theme editor/import controls. There is no verified replacement installation path for this stylesheet on those releases.

The workflow reports upstream compatibility changes; a failed check is not a successful theme installation. No repackaged app, installer, config or subscription is required. No app downgrade is recommended here.

Unofficial stylesheet. Koala Clash is maintained by its upstream authors.

## License

This repository uses [GNU GPL v3.0](LICENSE). Upstream rights and authorship remain unchanged.
