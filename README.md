# Медный Капер

Статический сайт о ремонте и обслуживании профессиональных кофемашин и кофемолок. Актуальная версия соответствует десятой итерации.

## Запуск

Для быстрого просмотра откройте [site/index.html](site/index.html). Для проверки якорей, загрузки ресурсов и страницы 404 запустите HTTP-сервер из корня репозитория.

```sh
npx --yes http-server@14.1.1 ./site -a 127.0.0.1 -p 8173 -c-1
```

[Главная](http://127.0.0.1:8173/) · [Тест вложенного адреса 404](http://127.0.0.1:8173/test/missing/deep)

Для HTTP-просмотра нужен Node.js. Сборка не требуется. Для GitHub Pages используется ветка `main` и папка `/docs` в режиме **Deploy from a branch**. [Сайт на GitHub Pages](https://livi1i.github.io/Medni-Kaper/)

Редактируйте `site/` и переносите изменения HTML, CSS, JS и изображений в `docs/`. На странице `docs/404.html` сохраняйте префикс `/Medni-Kaper/` у ссылок на главную и локальные ресурсы.

## Продолжить работу

| Где | Что находится |
| --- | --- |
| [site/](site/) | HTML, CSS, JS, локальные шрифты и готовые WebP/SVG |
| [site/DESIGN.md](site/DESIGN.md) | Правила текущего оформления |
| [handoff/briefs/](handoff/briefs/) | Исходное ТЗ и уточнения по итерациям |
| [handoff/references/](handoff/references/) | Оригинальный логотип и все изображения, прикреплённые к заданиям |
| [handoff/generated/](handoff/generated/) | Исходные PNG, использованных при подготовке графики |
| [handoff/screenshots/](handoff/screenshots/) | Полные скриншоты, детали и история правок |
| [handoff/WORKFLOW.md](handoff/WORKFLOW.md) | Карта файлов, история решений, скиллы, Playwright и 404 |

[Актуальный скриншот 1440 px](handoff/screenshots/iteration-10/site-1440.png) · [Актуальный скриншот 390 px](handoff/screenshots/iteration-10/site-390.png)

## Проверки

Оставьте локальный сервер запущенным. Во втором терминале:

```sh
npm ci --prefix tools
npx --prefix tools playwright install chromium
npm test --prefix tools
```

На Windows можно использовать установленный Edge без загрузки Chromium. Задайте `PLAYWRIGHT_CHANNEL=msedge` перед командой теста. По умолчанию тест обращается к `http://127.0.0.1:8173`. Другой локальный адрес можно передать в `MEDNY_BASE_URL`.
