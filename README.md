<img align="right" width="96" height="96" src="docs/readme/mascot.png" alt="">

# Koala Neutral

[![Stylesheet: Download CSS](https://img.shields.io/badge/Stylesheet-Download%20CSS-3C7261?style=flat-square&logo=css&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) [![Release: v1.0.0](https://img.shields.io/badge/Release-v1.0.0-584096?style=flat-square&logo=github&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/tag/v1.0.0) [![Build checks](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml/badge.svg?branch=main)](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml)

A grayscale theme for [Koala Clash](https://github.com/coolcoala/koala-clash). Light and dark still switch normally; connection states keep their colors.

[**Download neutral.css**](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) · [View source](neutral.css) · [Русский](README.ru.md)

<img src="docs/readme/palette.png" width="390" alt="Actual Koala Neutral light and dark colors, with the green connected state">

## Install once

These steps apply to the tested Koala Clash **1.4.1 and 1.6.1** theme editor.
**Koala Clash 1.7.1 removed that editor and ignores edits to `default.css`.**
The installation below does not work on 1.7.1; see [Compatibility](#compatibility).

1. Download [neutral.css](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css).
2. In Koala Clash **Settings**, click the version number **seven times** to reveal the native theme controls.
3. Under **Appearance → Theme**, choose **Default**, open **Edit Theme** (the pencil), copy any existing CSS somewhere safe, then paste the downloaded CSS and confirm.

| If you want to… | Do this |
| --- | --- |
| Keep the theme during subscription refresh | Install into **Default**. Auto, Light and Dark still follow the normal Koala controls. |
| Keep Default untouched | Use **Import Theme** and pick **Koala Neutral**. Some subscription changes can send Koala back to Default. |
| Undo the theme | Open the same editor and restore the old CSS, or clear the editor if it was empty. |

The tested versions save the stylesheet in Koala's own user data. The CSS is
not a replacement build and does not update itself. An app upgrade can change
theme support even when the saved CSS file remains on disk.

## Compatibility

The native theme loader and palette were checked against release source
**1.4.1** and **1.6.1**. In **1.7.1**, upstream removed the theme editor/import
controls and explicitly makes `default.css` apply no CSS; only a subscription's
`custom-css` route remains in the loader. See the upstream
[1.7.1 loader](https://github.com/coolcoala/koala-clash/blob/1.7.1/src/main/resolve/theme.ts)
and [interface settings](https://github.com/coolcoala/koala-clash/blob/1.7.1/src/renderer/src/components/settings/sections/interface.tsx).
Koala Neutral has no verified standalone installation path for 1.7.1. A CSS
palette change alone cannot restore the removed controls.

The workflow checks the current stable release and should report this
incompatibility until a supported installation path is verified. To reproduce
the source and native loader checks on a supported upstream checkout, run
`node tests/upstream.mjs /path/to/koala-clash-1.6.1` (Node.js 22.13+).

Unofficial stylesheet. Koala Clash is maintained by its upstream authors.
