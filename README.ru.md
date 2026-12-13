[English](README.md) | [**Русский**](README.ru.md) | [简体中文](README.zh-CN.md)

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-6B7280?style=flat-square)](LICENSE)

# Koala Neutral



<img src="docs/showcase/cover.webp" width="1280" alt="Палитры светлой и тёмной темы Koala Neutral">

[![Theme: Download CSS](https://img.shields.io/badge/Theme-Download%20CSS-376451?style=flat-square&logo=css&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) [![Release: v1.0.0](https://img.shields.io/badge/Release-v1.0.0-475563?style=flat-square&logo=github&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/tag/v1.0.0) [![Build checks](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml/badge.svg?branch=main)](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml)

Серо-графитовая тема для [Koala Clash](https://github.com/coolcoala/koala-clash). Работает со светлым, тёмным и системным режимами. Карта приглушена, но красный и зелёный статусы подключения остаются различимы.

**Сначала проверьте версию Koala Clash.** Инструкция ниже проверена на **1.4.1 и 1.6.1**. В **1.7.1 и проверенной 1.7.4** нет отдельного редактора/импорта тем, а загрузчик игнорирует CSS из `default.css`. На этих версиях инструкция не установит тему. [Совместимость](#совместимость)

[**Скачать CSS**](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css)

## Установка на Koala Clash 1.4.1 / 1.6.1

1. В **Настройках** Коалы нажмите на номер версии **7 раз**. Появится блок «Тема».
2. В **Внешнем виде → Тема** выберите тему **по умолчанию**. Если в редакторе уже есть CSS, сначала сохраните его копию.
3. Нажмите карандаш **«Редактировать тему»**, вставьте содержимое `neutral.css` и нажмите **«Подтвердить»**.

В проверенных версиях CSS хранится в данных пользователя. Обновление приложения может прекратить применение CSS, даже если файл сохранился. При смене или обновлении подписки без своей темы Коала возвращается к теме по умолчанию, поэтому удобнее записать CSS именно туда.

Если не хотите менять стандартную тему, используйте **«Импортировать тему»** и выберите **Koala Neutral**. После обновления или переключения подписки приложение может вернуться к стандартной теме. Подписка, у которой есть собственная тема, может переключить оформление и при установке через редактор.

Чтобы вернуть старый вид, восстановите сохранённый CSS в редакторе или очистите его, если поле до установки было пустым. Сброс данных приложения удаляет тему. Перекраска не меняет настройки сети, не заменяет приложение и не требует прав администратора.

## Совместимость

Загрузчик и палитра проверены по исходникам Koala Clash **1.4.1 и 1.6.1**.

**1.7.1 и 1.7.4 несовместимы с этой установкой.** [Загрузчик 1.7.4](https://github.com/coolcoala/koala-clash/blob/1.7.4/src/main/resolve/theme.ts) возвращает пустой CSS для `default.css`, а [настройки оформления](https://github.com/coolcoala/koala-clash/blob/1.7.4/src/renderer/src/components/settings/sections/interface.tsx) предлагают только системный, светлый и тёмный режимы без отдельного редактора/импорта. Проверенного способа установить эту тему на них пока нет.

Workflow сообщает об изменениях совместимости upstream; упавшая проверка не означает успешную установку. Понижать версию приложения здесь не предлагается.

## Лицензия

Репозиторий использует [GNU GPL v3.0](LICENSE). Права и авторство upstream сохраняются.
