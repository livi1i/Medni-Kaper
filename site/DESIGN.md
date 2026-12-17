# Медный Капер

## Композиция

Шапка с оригинальной эмблемой, первый экран со звонком, знакомство со специалистом, три сценария обслуживания, частые вопросы и контакты. Эмблема появляется в шапке. На узком экране звонок и Telegram предшествуют изображению.

## Цвет и типографика

| Назначение | Значение |
| --- | --- |
| Фон | `#14110f` |
| Карточки | `#1d1714` |
| Основной текст | `#f5e8d8` |
| Текст абзацев | `#d7c3b0` |
| Заголовки и ссылки звонка | `#e7b28d` |
| Заливка основной кнопки | `#d99a70` |

Заголовки набраны Literata, остальной текст — Golos Text. Шрифты хранятся локально. Медный цвет, тонкие границы и гравюры связывают секции. Ширина текстового блока задаётся по длине строки.

## Изображения

Крупный кадр кофемашины растворяется в фактурном фоне через градиент прозрачности. Детальные бесшовные текстуры укладываются в постоянном масштабе. Для услуг используется бумажная фактура, для FAQ — приглушённый графитовый камень, для подвала — тёмный орех. Контраст фактуры за текстом снижают полупрозрачные градиенты. Для всех пяти стыков общий фон секции доходит до рваного края через SVG-маску. Отдельный векторный слой рисует медные волокна кромки. На широком экране пергамент с гравюрой заходит на 35 px в раздел услуг поверх кромки. Основные услуги и отдельные работы используют одну сетку карточек. Цельная сцена со столешницей, зёрнами и канатом находится внутри фонового слоя контактов. Для телефона предусмотрена отдельная композиция. Растровые изображения хранятся в WebP.

## Управление

Telegram на первом экране и в контактах — матовая пергаментная кнопка со скошенными углами. При наведении она немного приподнимается, увеличивается и подсвечивается, сохраняя цвет и рисунок. Ссылки звонка используют тёмную кнопку с медным контуром и видимым номером. Фиксированная шапка при прокрутке становится полупрозрачной. Навигация прокручивает страницу без изменения адреса. Все шесть карточек появляются один раз за 410 мс с задержками по 70 мс. Высота областей касания от 44 px, фокус виден с клавиатуры. При включённом уменьшении движения карточки видны сразу, кнопки не перемещаются, подсветка загрузки статична. Частые вопросы раскрываются нативными элементами `details` с тонким контуром со скошенными углами.


## Иллюстрации оборудования

Шесть обобщённых моделей, созданных встроенным ImageGen. Файлы для сайта находятся в `assets/equipment/`.

Общий промпт

> Generate a single website card landscape image, 3:2. Copperplate engraving on textured dark tobacco-brown paper, warm aged copper and cream engraved lines, subdued vintage maritime workshop catalog aesthetic for Medny Kaper coffee equipment service. Precise realistic mechanical silhouette, three-quarter angle, one complete centered piece of equipment only, 15% breathing room above and below, muted almost-black edges, softly lit center, no border, no legends, no letters, no branding, no graphic overlays. Same collection style across matching cards.

Сюжеты по порядку карточек

- professional two-group portafilter espresso machine, two portafilter handles, drip tray and steam wand
- professional espresso grinder with a bean hopper, one dispensing chute and a portafilter fork
- professional bean-to-cup automatic coffee machine with integrated display, a single cup bay and no portafilter
- commercial batch brew filter coffee machine with an unmistakable large stainless insulated coffee urn with dispensing spigot under the upper brew basket
- commercial cafe inline water filter assembly, one tall slim cartridge vertically mounted under a compact head with short exposed inlet and outlet tubing
- commercial undercounter ice maker, compact cuboid steel machine with an open front bin showing a few individual clear ice cubes

Вместо льдогенератора опубликована карточка вендингового кофейного автомата. [Иллюстрация](assets/equipment/coffee-vending.webp) создана встроенным ImageGen.

> Website card illustration for Medny Kaper, dark copperplate engraving on textured tobacco brown paper, warm aged copper and cream engraved crosshatching, vintage maritime workshop catalog mood. 3:2 landscape. One clearly recognizable tall freestanding self-service coffee vending cabinet, like the ones in shopping centres, full height, a compact selection display and payment reader at chest level and a recessed takeaway paper cup dispensing bay at waist level, pedestal base. No other objects except one cup in the bay. Centered three-quarter view, machine occupies 83% of image height, no text, no logo, no labels, no borders, almost-black edges, warm gently lit centre.

## Обложка ссылки

[Обложка Open Graph 1200 × 630](assets/share-medny-kaper-card.jpg) подготовлена встроенным ImageGen по визитке Даниила.

> Use attached Daniil business card as exact brand style reference, not a layout to merely copy. Create ONE finished wide social sharing card 1200x630 (~1.905:1). True near-black weathered leather, antiqued muted copper engraved strokes, distressed thin rounded frame with subtle worn corners like the reference, vintage nautical service insignia. LEFT half prominently adapt the original pirate skull with bandana, coffee bean emblem and two unmistakable crossed espresso portafilters, etched flat in copper. RIGHT half provide exactly this high legibility Cyrillic typography, aligned left and in restrained warm aged copper: large stacked brand 'МЕДНЫЙ' then 'КАПЕР'; below a thin separator with simple coffee bean, clear large serif/sans subtitle in two or three short lines 'Ремонт и обслуживание' then 'кофемашин и кофемолок'. Use no other text whatsoever, no QR, phone, badges, watermark; all text reads perfectly as spelled. Title and service easy to read in a small messenger thumbnail. Single horizontal card, balanced two-column design, leave clean margins, no superfluous objects, dark low-gloss authentic copperplate print matching the supplied business card.
