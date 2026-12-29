# ДНД Лист / DND List

**[Открыть приложение · Launch app](https://shef-grifon.github.io/dnd-list/)**　·　[Русский](#ru)　·　[English](#en)

Лист персонажа D&D 2024 на русском языке для телефона и компьютера.

An unofficial D&D 2024 character sheet for mobile and desktop, with a Russian interface.

<a id="ru"></a>

## Русский

**ДНД Лист** помогает создать персонажа, вести бой и подготовиться к следующей игре. Откройте [лист в браузере](https://shef-grifon.github.io/dnd-list/) или установите его на домашний экран как веб-приложение (PWA).

### Первая игра

1. Выберите **«Создать нового персонажа»** и пройдите шаги создания. Если у вас уже есть персонаж в [Long Story Short][lss] (LSS), экспортируйте его оттуда и нажмите **«Загрузить JSON из LSS»**.
2. Во время игры отмечайте хиты, состояния и потраченные ресурсы. В листе доступны атаки, навыки, спасброски, умения, заклинания и ячейки. В инвентаре можно управлять снаряжением, а в справочнике — уточнять свойства предметов и заклинаний.
3. После боя проведите короткий или продолжительный отдых. Когда персонаж получит уровень, откройте повышение уровня и выберите новые возможности.

### Портрет

Нажмите на портрет и выберите **«Мужской образ»**, **«Женский образ»** или **«Общий»**. Сравните превью стилей **«Реликвия»**, **«Сумеречный образ»** и **«Геральдика»**, затем нажмите на понравившийся рисунок. Для мультиклассового персонажа можно выбрать, какой класс показать на портрете.

Рисунок зависит от вида, наследия и класса. Если точного варианта пока нет, карточка подписана как общий образ. Доступны также классический портрет и загрузка своего фото. Внешность не влияет на характеристики. Проект развивается, коллекция портретов пополняется.

### Установка и офлайн-режим

- **[iPhone и iPad · Safari][apple]** — откройте приложение, нажмите «Поделиться» → «На экран “Домой”». Если доступен переключатель «Открывать как веб-приложение», включите его и нажмите «Добавить».
- **[Android · Chrome][chrome]** — откройте меню ⋮ и выберите установку приложения. В некоторых версиях этот пункт находится в меню добавления ярлыка на главный экран.

В первый раз откройте лист с интернетом и дождитесь загрузки. Перед игрой без связи проверьте, что приложение повторно открывается в авиарежиме.

> **Сохраните резервную копию.** Персонажи хранятся на устройстве в данных браузера. Перед очисткой данных сайта, сменой устройства или браузера выберите **«Сохранить файл для Long Story Short (JSON)»** для каждого персонажа. Храните файлы отдельно. Их можно загрузить обратно в лист или вручную импортировать в LSS. Автоматической синхронизации с LSS нет.

### Локальный запуск

Из корня репозитория запустите статический сервер, например с Python 3. Сборка не требуется.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Откройте [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Обычный просмотр через `file://` не поддерживает сервис-воркер. Для размещения вне локального компьютера используйте HTTPS.

[Структура проекта](#files) · [Источники и авторство](#credits)

---

<a id="en"></a>

## English

**DND List** is an unofficial Dungeons & Dragons character sheet for the 2024 rules. [Open the app](https://shef-grifon.github.io/dnd-list/) in your browser or install it as a progressive web app (PWA). The interface is in Russian.

### Your first session

1. Choose **Создать нового персонажа** (Create a new character). To bring in an existing character, export a JSON file from [Long Story Short][lss] (LSS) and select **Загрузить JSON из LSS** (Load JSON from LSS).
2. During play, track hit points, conditions and resources. Use the sheet for attacks, skills, saving throws, features, spells and spell slots. Manage equipment in the inventory and look up items and spells in the reference catalog.
3. Take a short or long rest after combat. When you gain a level, use the level-up flow to choose new features.

### Portraits

Tap the portrait and choose **Мужской образ** (male), **Женский образ** (female) or **Общий** (general). Compare **Реликвия** (Relic), **Сумеречный образ** (Twilight) and **Геральдика** (Heraldry), then tap a preview to apply it. Multiclass characters can pick which class the portrait represents.

Artwork varies by species, lineage and class. The collection is still growing. A general portrait is labeled as such when an exact match is unavailable. You can also use the classic portrait or upload a photo. Appearance choices have no effect on character stats.

### Installation and offline play

- **[iPhone or iPad · Safari][apple]** — tap Share → Add to Home Screen. Enable Open as Web App if offered, then tap Add.
- **[Android · Chrome][chrome]** — open the ⋮ menu and choose Install. Depending on your browser version, look under Install and create shortcut or Add to Home screen.

Let the app finish loading online the first time. Before an offline session, reopen it in airplane mode to check that the files are cached.

> **Back up your characters.** The browser stores them locally on your device. Before clearing site data or changing browsers or devices, choose **Сохранить файл для Long Story Short (JSON)** (Save file for Long Story Short) for each character. Keep the files separately. You can restore them in DND List or import them into LSS manually. There is no live sync with LSS.

### Run locally

Serve the repository root with a static HTTP server. No build step is required. With Python 3, run

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). The service worker cannot run from a `file://` URL. Use HTTPS for a hosted deployment.

<a id="files"></a>

## Структура проекта / Project layout

```text
.
├── index.html                     Интерфейс и стили / Interface and styles
├── create.js, levelup.js          Создание и уровни / Creation and leveling
├── edit.js, avatar.js             Редактор и портреты / Editor and portraits
├── rules.js, abil.js, summons.js  Правила и умения / Rules and features
├── catalog.js, ref.js, cat/       Справочники / Reference catalogs
├── spells*.json, creatures.json   Заклинания и существа / Spells and creatures
├── portraits/                     Карта и атласы / Portrait map and atlases
├── manifest.webmanifest           Установка PWA / PWA installation
└── sw.js                          Офлайн-кэш / Offline cache
```

<a id="credits"></a>

## Источники и авторство / Sources and attribution

Проект использует материалы [System Reference Document 5.2.1][srd] © Wizards of the Coast LLC по лицензии [CC BY 4.0][cc]. Русские переводы SRD — [Long Story Short][lss] и [OmnisGM][omnis], CC BY 4.0. Перевод заклинаний SRD — Long Story Short. Материалы адаптированы для электронного листа, часть описаний сокращена. Указанная лицензия относится к соответствующим материалам SRD и переводам. Проект неофициальный, не связан с Wizards of the Coast и не одобрен компанией.

This work includes material from the [System Reference Document 5.2.1][srd] (“SRD 5.2.1”) by Wizards of the Coast LLC, available at [dndbeyond.com/srd](https://www.dndbeyond.com/srd). The SRD 5.2.1 is licensed under the [Creative Commons Attribution 4.0 International License][cc].

Russian SRD translations by [Long Story Short][lss] and [OmnisGM][omnis] are credited under CC BY 4.0. Long Story Short provided the Russian SRD spell translations. The material has been adapted for the sheet and some descriptions shortened. These license notices apply to the credited material only. This unofficial project is independent of Wizards of the Coast and is not endorsed by it.

[lss]: https://longstoryshort.app/
[omnis]: https://rules.omnisgm.com/
[srd]: https://media.dndbeyond.com/compendium-images/srd/5.2/SRD_CC_v5.2.1.pdf
[cc]: https://creativecommons.org/licenses/by/4.0/
[apple]: https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios
[chrome]: https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en
