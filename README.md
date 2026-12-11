# Koala Neutral

<img src="docs/showcase/cover.webp" width="1280" alt="Koala Neutral, real light and dark color palettes">

[![Theme: Download CSS](https://img.shields.io/badge/Theme-Download%20CSS-376451?style=flat-square&logo=css&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) [![Release: v1.0.0](https://img.shields.io/badge/Release-v1.0.0-475563?style=flat-square&logo=github&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/tag/v1.0.0) [![Build checks](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml/badge.svg?branch=main)](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml)

A neutral light and dark theme for [Koala Clash](https://github.com/coolcoala/koala-clash). Grayscale surfaces and a quieter map, with green and red still distinct for connection status. Keep the official app and its normal updates.

[**Download CSS**](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) · [View CSS](neutral.css) · [Инструкция на русском](README.ru.md)

## Install once

1. Open Koala Clash **Settings** and click its version number **7 times**. This reveals Koala’s built-in theme controls.
2. In **Appearance → Theme**, select **Default**. If the editor already contains CSS, copy it somewhere before replacing it.
3. Click **Edit Theme** (the pencil), replace the contents with the downloaded CSS, and click **Confirm**. **Auto**, **Light**, and **Dark** still work.

Using **Default** keeps the theme when Koala switches to or refreshes a subscription that does not supply custom CSS. Koala saves the stylesheet in its user data, separate from the app installation. Keep upgrading through the official updater or the package manager you installed it with. The theme does not automatically replace its own CSS.

**Prefer not to replace Default?** Choose **Import Theme**, select `neutral.css`, then pick **Koala Neutral** in the dropdown. Koala may switch back to Default during a subscription refresh or switch.

**Restore:** Open the editor for the same theme and paste the previous CSS back, or clear it if it was empty. If a subscription explicitly supplies a theme, Koala may still apply it: choose Default again if you want Neutral. A reset or a different installation profile may require reinstalling the theme.

## Compatibility

The native theme loader and palette were checked against release source **1.4.1** and **1.6.1**. The workflow checks the current stable release for changes to the theme controls and CSS variables. Future UI changes may still need a theme update. No repackaged app, installer, config or subscription is required.

Unofficial stylesheet. Koala Clash is maintained by its upstream authors.
