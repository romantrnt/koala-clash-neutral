# Koala Neutral

[English](README.md)

<img src="docs/showcase/cover.webp" width="1280" alt="Палитры светлой и тёмной темы Koala Neutral">

[![Theme: Download CSS](https://img.shields.io/badge/Theme-Download%20CSS-376451?style=flat-square&logo=css&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css) [![Release: v1.0.0](https://img.shields.io/badge/Release-v1.0.0-475563?style=flat-square&logo=github&logoColor=white)](https://github.com/romantrnt/koala-clash-neutral/releases/tag/v1.0.0) [![Build checks](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml/badge.svg?branch=main)](https://github.com/romantrnt/koala-clash-neutral/actions/workflows/upstream.yml)

Серо-графитовая тема для [Koala Clash](https://github.com/coolcoala/koala-clash). Работает со светлым, тёмным и системным режимами. Карта приглушена, но красный и зелёный статусы подключения остаются различимы.

[**Скачать CSS**](https://github.com/romantrnt/koala-clash-neutral/releases/latest/download/neutral.css)

Инструкция ниже проверена для **Koala Clash 1.4.1 и 1.6.1**.
**В 1.7.1 редактор и импорт тем удалены, а `default.css` больше не применяется.**
Для этой версии подтверждённого отдельного способа установки Koala Neutral нет.

1. В **Настройках** Коалы нажмите на номер версии **7 раз**. Появится блок «Тема».
2. В **Внешнем виде → Тема** выберите тему **по умолчанию**. Если в редакторе уже есть CSS, сначала сохраните его копию.
3. Нажмите карандаш **«Редактировать тему»**, вставьте содержимое `neutral.css` и нажмите **«Подтвердить»**.

В проверенных версиях CSS хранится в данных пользователя. При смене или обновлении подписки без своей темы Коала возвращается к теме по умолчанию, поэтому инструкция использует её редактор. Обновление приложения может прекратить применение CSS, даже если файл сохранился: так произошло в 1.7.1.

Если не хотите менять стандартную тему, используйте **«Импортировать тему»** и выберите **Koala Neutral**. После обновления или переключения подписки приложение может вернуться к стандартной теме. Подписка, у которой есть собственная тема, может переключить оформление и при установке через редактор.

Чтобы вернуть старый вид, восстановите сохранённый CSS в редакторе или очистите его, если поле до установки было пустым. Сброс данных приложения удаляет тему. Перекраска не меняет настройки сети, не заменяет приложение и не требует прав администратора.

Проверка исходников загрузчика и CSS: Koala Clash 1.4.1 и 1.6.1.
В [загрузчике 1.7.1](https://github.com/coolcoala/koala-clash/blob/1.7.1/src/main/resolve/theme.ts)
остался путь `custom-css` от подписки, а пользовательский `default.css` явно игнорируется.
Изменение палитры в CSS не вернёт удалённый редактор. Автоматическая проверка
текущего stable должна сообщать о несовместимости, пока не проверен новый путь установки.
Для проверки поддерживаемой версии: `node tests/upstream.mjs /path/to/koala-clash-1.6.1`
(Node.js 22.13+).
