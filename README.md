<div align="center">

<!-- ═══════════════════════ BANNER ═══════════════════════ -->

<img src="site/public/logo.svg" alt="PlayCinemaRu" width="96" height="96" />

# 🎬 PlayCinemaRu.com

### Каталог фильмов и сериалов с рейтингами КиноПоиска и IMDb

**Статический сайт на Astro 5 · Tailwind CSS 4 · 6 363 тайтла · 266 страниц каталога**

<br />

<!-- ═══════════════════════ BADGES ═══════════════════════ -->

[![Astro](https://img.shields.io/badge/Astro-5.12-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node](https://img.shields.io/badge/Node-%3E%3D18.17-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)

[![Build](https://img.shields.io/badge/build-static-brightgreen?style=for-the-badge&logo=githubactions&logoColor=white)](#)
[![Pages](https://img.shields.io/badge/SSG-1%2B266-blue?style=for-the-badge)](#)
[![Catalog](https://img.shields.io/badge/catalog-6_363_titles-orange?style=for-the-badge)](#)
[![Zero JS](https://img.shields.io/badge/client_JS-%3C_2_KB-lightgrey?style=for-the-badge)](#)

<br />

<sub>Каталог · Пагинация · Страницы тайтлов · JSON-LD · Sitemap · Open Graph · Тёмная тема</sub>

</div>

<br />

---

<div align="center">

## 🧭 Содержание

| # | Раздел | # | Раздел |
|:-:|--------|:-:|--------|
| 1 | [О проекте](#-о-проекте) | 8 | [Модель данных](#-модель-данных) |
| 2 | [Технологический стек](#-технологический-стек) | 9 | [Дизайн-система](#-дизайн-система) |
| 3 | [Архитектура](#-архитектура) | 10 | [SEO и производительность](#-seo-и-производительность) |
| 4 | [Поток данных](#-поток-данных) | 11 | [Быстрый старт](#-быстрый-старт) |
| 5 | [Структура проекта](#-структура-проекта) | 12 | [Деплой](#-деплой) |
| 6 | [Маршруты](#-маршруты) | 13 | [Переменные окружения](#-переменные-окружения) |
| 7 | [Компоненты](#-компоненты) | 14 | [Безопасность](#-безопасность) |

</div>

---

## 📽 О проекте

**PlayCinemaRu.com** — полностью статический каталог фильмов и сериалов. Сайт не хранит и не раздаёт видеоконтент: он агрегирует метаданные тайтлов и ведёт пользователя на внешние платформы просмотра.

Проект вырос как переосмысление старого `playcinema.ru`: сохранены визуальный язык, палитра и структура каталога, но сборка переведена на Astro с нулевым клиентским JS и агрессивной оптимизацией под Core Web Vitals.

<div align="center">

| 🎞 Тайтлов в базе | 📄 Страниц пагинации | 🧩 Записей на страницу | ⚡ Клиентский JS | 🌍 Язык |
|:---:|:---:|:---:|:---:|:---:|
| **6 363** | **266** | **24** | **≈ 0 КБ** | **ru** |

</div>

### ✨ Что умеет

- 🗂 **Каталог с пагинацией** — 266 страниц, по 24 карточки, сохранённый порядок оригинального каталога.
- 🎲 **«Случайный сериал»** — кнопка в хедере, тянет предгенерированный `shows.json` и редиректит на случайный тайтл.
- 🖼 **Страницы тайтлов** — постер, бэкдроп (LCP-картинка), рейтинги КП/IMDb, описание, кнопки платформ.
- 🏷 **Рейтинги в двух форматах** — `8.791 → 8,791` (десятичная запятая, как на старом сайте).
- 🔗 **8 зеркал просмотра** — цветовые кнопки с иконками, у каждого зеркала свой домен и цвет.
- 📋 **Пошаговая инструкция** — 3 шага с превью-скриншотами прямо на странице.
- 🔍 **SEO из коробки** — canonical, Open Graph, Twitter Card, JSON-LD (`WebSite` + `TVSeries`), sitemap, robots.
- 🌑 **Тёмная тема по умолчанию** — `class="dark"` на `<html>`, палитра blue → fuchsia.

---

## 🧱 Технологический стек

<div align="center">

| Слой | Технология | Версия | Роль в проекте |
|:-----|:-----------|:------:|:---------------|
| ⚙️ **SSG** | [Astro](https://astro.build) | `^5.12` | Статическая генерация, `getStaticPaths`, zero-JS |
| 🎨 **CSS** | [Tailwind CSS](https://tailwindcss.com) | `^4.0` | Утилиты + `@theme`-токены, JIT |
| 🔤 **Шрифт** | [@fontsource-variable/inter](https://fontsource.org) | `^5.1` | Self-hosted Inter Variable (без Google Fonts) |
| 🗺 **Sitemap** | [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) | `^3.2` | `sitemap-index.xml` + `sitemap-0.xml` |
| 🧪 **Сборка CSS** | lightningcss | — | Минификация CSS на этапе Vite-билда |
| 🖼 **Медиа** | Внешний CDN | — | Постеры и бэкдропы (`dns-prefetch` + `preconnect`) |
| 🚀 **Деплой** | rsync + SSH | — | Выгрузка `dist/` на хостинг |
| 📊 **Аналитика** | Яндекс.Метрика | — | Опционально, ID из переменной окружения |

</div>

---

## 🏗 Архитектура

Сайт собирается **целиком на этапе билда**. В рантайме работает только статика: HTML + инлайн-CSS + один крошечный скрипт для кнопки «Случайный сериал».

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#2563eb","primaryTextColor":"#ffffff","lineColor":"#64748b","fontFamily":"Inter"}}}%%
flowchart TB
    subgraph DEV["💻 Локальная среда"]
        direction TB
        SRC["src/<br/>.astro · .ts · .css"]
        DATA["data.json<br/>6 363 записи"]
        BUILD["astro build"]
        DIST["dist/<br/>статический сайт"]
        SRC --> BUILD
        DATA --> BUILD
        BUILD --> DIST
    end

    subgraph CI["📦 Артефакт"]
        DIST --> HTML["index.html + /2 … /266"]
        DIST --> SHOW["/show/&lt;slug&gt;/ — 6 363 стр."]
        DIST --> SEO["sitemap · robots · .htaccess"]
    end

    subgraph EDGE["🌐 Прод"]
        EDGE_NODE["Статический хостинг<br/>nginx / Apache"]
        CDN["CDN изображений"]
        VISITOR["👤 Браузер"]
        VISITOR -->|HTML + inline CSS| EDGE_NODE
        VISITOR -->|постеры, бэкдропы| CDN
        EDGE_NODE --> VISITOR
    end

    DIST ==>|rsync over SSH| EDGE_NODE

    style DEV fill:#f8fafc,stroke:#cbd5e1
    style CI fill:#eff6ff,stroke:#93c5fd
    style EDGE fill:#fef3f2,stroke:#fca5a5
```

### 🧩 Слои приложения

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#7c3aed","lineColor":"#94a3b8"}}}%%
flowchart LR
    A["pages/<br/>маршрутизация"] --> B["layouts/<br/>Layout.astro"]
    B --> C["components/<br/>Header · Catalog · Card · Pagination · Footer"]
    B --> D["data.ts<br/>типы + хелперы"]
    D --> E["data.json<br/>источник истины"]
    C -->|классы| F["styles/global.css<br/>@theme токены"]
    F --> G["Tailwind 4<br/>утилиты"]
    D -->|env| H[".env<br/>PUBLIC_*"]
```

---

## 🔄 Поток данных

Данные отделены от кода. Каталог извлекается из старого билда, нормализуется в `data.json` и превращается в страницы на этапе сборки.

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#0ea5e9","lineColor":"#94a3b8"}}}%%
flowchart TD
    OLD["🗂 Старый билд playcinema.ru<br/>пагинация + /show/&lt;slug&gt;/"]
    EX["🐍 scripts/extract_data.py<br/>парсинг карточек и JSON-LD"]
    JSON["📦 site/data.json<br/>count · perPage · items[]"]
    GEN["🟨 scripts/generate-shows.mjs<br/>prebuild"]
    SHOWS["📄 public/shows.json<br/>массив слагов"]
    TS["🧠 src/data.ts<br/>shows · TOTAL · TOTAL_PAGES"]
    PAGES["🧾 src/pages<br/>index · [page] · show/[slug] · 404"]
    RAND["🎲 Кнопка «Случайный сериал»"]

    OLD -->|regex + JSON-LD| EX
    EX -->|11 полей на запись| JSON
    JSON -->|JSON.parse| GEN
    GEN --> SHOWS
    JSON -->|import| TS
    TS --> PAGES
    SHOWS -->|fetch на клиенте| RAND
    PAGES -->|astro build| OUT["📁 dist/"]
    OUT -->|rsync| SERVER["🖥 Прод"]

    style OLD fill:#f1f5f9,stroke:#cbd5e1
    style JSON fill:#ecfdf5,stroke:#6ee7b7
    style OUT fill:#eff6ff,stroke:#93c5fd
    style SERVER fill:#fef2f2,stroke:#fca5a5
```

> ⚠️ `data.json` и `shows.json` связаны: `shows.json` всегда генерируется из `data.json` в `prebuild`, поэтому списки слагов на клиенте и на сервере не расходятся.

### 🎲 Как работает «Случайный сериал»

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#f59e0b","lineColor":"#94a3b8"}}}%%
sequenceDiagram
    autonumber
    participant U as 👤 Пользователь
    participant H as 🧭 Header
    participant S as 📄 /shows.json
    participant R as 🌐 /show/&lt;slug&gt;/

    U->>H: Клик «Смотреть случайный сериал»
    H->>H: btn disabled
    H->>S: fetch('/shows.json')
    S-->>H: [ "house", "dexter", … ]
    H->>H: slug = random(slugs)
    H->>R: window.location.href
    Note over H,S: При ошибке кнопка снова активна
```

---

## 🗂 Структура проекта

```text
playcinemaru.com/
│
├── 📁 site/                        ← исходники сайта (Astro)
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 🧩 Card.astro          карточка тайтла (постер, рейтинги, hover)
│   │   │   ├── 🧩 Catalog.astro       hero + сетка + пагинация
│   │   │   ├── 🧩 Header.astro        sticky-хедер + «Случайный сериал»
│   │   │   ├── 🧩 Footer.astro        подвал + копирайт
│   │   │   └── 🧩 Pagination.astro    1 … n-1 · n · n+1 … last
│   │   ├── 📁 layouts/
│   │   │   └── 🧱 Layout.astro        <head>, OG, JSON-LD, Метрика
│   │   ├── 📁 pages/
│   │   │   ├── 📄 index.astro         страница 1 каталога
│   │   │   ├── 📄 [page].astro        /2/ … /266/
│   │   │   ├── 📄 404.astro           страница ошибки
│   │   │   └── 📁 show/
│   │   │       └── 📄 [slug].astro    6 363 страниц тайтлов
│   │   ├── 📁 styles/
│   │   │   └── 🎨 global.css          Tailwind 4 + @theme + keyframes
│   │   └── 🧠 data.ts                 типы, хелперы, watchLinks
│   ├── 📁 public/                     статика как есть
│   │   ├── .htaccess                  HTTPS, кэш, gzip
│   │   ├── robots.txt                 индексация + sitemap
│   │   ├── site.webmanifest           PWA-манифест
│   │   ├── favicon.*, logo.svg        иконки и логотип
│   │   ├── og-image.png               социальное превью
│   │   ├── pic1/pic2/pic4.png         шаги инструкции
│   │   └── shows.json                  слаги для «Случайного»
│   ├── 📁 scripts/
│   │   └── 🟨 generate-shows.mjs      prebuild-генератор
│   ├── 🧾 data.json                   6 363 записи (источник истины)
│   ├── ⚙️ astro.config.mjs            site, sitemap, inline CSS, prefetch
│   ├── 🎨 postcss.config.mjs          @tailwindcss/postcss
│   ├── 📦 package.json                скрипты и зависимости
│   ├── 🔐 .env                        PUBLIC_* переменные
│   └── 🚀 deploy.sh                   rsync-деплой (в .gitignore)
│
├── 📁 scripts/
│   └── 🐍 extract_data.py             извлечение каталога (в .gitignore)
│
├── 📁 playcinema.ru/                  зеркало старого сервера
│   ├── public_html/                   6 363 страницы + ассеты
│   ├── logs/ · private/ · stats/      скрыто .gitignore
│   └── document_errors/ · cgi-bin/    скрыто .gitignore
│
├── 🔐 .gitignore                      защита секретов и серверных данных
└── 📖 README.md                       этот файл
```

---

## 🧭 Маршруты

<div align="center">

| Путь | Файл | Тип | Кол-во | Назначение |
|:-----|:-----|:----|:------:|:-----------|
| `/` | `pages/index.astro` | SSG | 1 | Каталог, страница 1 |
| `/{n}/` | `pages/[page].astro` | SSG | 265 | Каталог, страницы 2–266 |
| `/show/{slug}/` | `pages/show/[slug].astro` | SSG | 6 363 | Страница тайтла |
| `/404` | `pages/404.astro` | SSG | 1 | Ошибка 404 |
| `/shows.json` | `public/shows.json` | Static | 1 | Слаги для рандомайзера |
| `/sitemap-index.xml` | `@astrojs/sitemap` | Static | 1 | Индекс карты сайта |

</div>

**Итого:** `1 + 265 + 6 363 + 1 = 6 630` HTML-страниц в артефакте.

> 🔢 `TOTAL_PAGES = ceil(6363 / 24) = 266`. `getStaticPaths` в `[page].astro` создаёт страницы со второй по последнюю, первая живёт в `index.astro` — так адрес каталога остаётся «чистым» `/`.

---

## 🧩 Компоненты

<div align="center">

| Компонент | Пропсы | Что делает | Ключевые детали |
|:----------|:-------|:-----------|:----------------|
| 🧭 `Header` | `isHome?` | Sticky-хедер, логотип, кнопка «Случайный сериал» | `backdrop-blur`, h1 только на главной, fetch `shows.json` |
| 🎞 `Catalog` | `page: number` | Hero-блок + сетка карточек + пагинация | Считает `from`/`to`, сетка 2 → 6 колонок |
| 🃏 `Card` | `show`, `delay?` | Карточка тайтла | `aspect-[2/3]`, рейтинги КП/IMDb, play-оверлей, stagger |
| 🔢 `Pagination` | `page: number` | Навигация по 266 страницам | Схема `1 … n-1 n n+1 … last`, `aria-current` |
| 🦶 `Footer` | — | Подвал с копирайтом | Дисклеймер: сайт — каталог, видео не содержит |
| 🧱 `Layout` | `title`, `description`, `canonicalPath?`, `isHome?`, `jsonLd?`, `ogType?`, `ogImage?` | Каркас документа | OG, Twitter, canonical, JSON-LD, Метрика, skip-link |

</div>

---

## 🧬 Модель данных

Единица данных — **`Show`**. 11 полей, все строки или `null`, кроме `slug`.

<div align="center">

| Поле | Тип | Обяз. | Описание | Источник |
|:-----|:----|:-----:|:---------|:---------|
| `slug` | `string` | ✅ | URL-идентификатор: `/show/{slug}/` | каталог |
| `title` | `string` | ✅ | Русское название | карточка / `<h1>` |
| `titleOriginal` | `string \| null` | — | Оригинальное название | карточка |
| `description` | `string \| null` | — | Синопсис | JSON-LD `TVSeries` |
| `poster` | `string` | ✅ | URL постера 2:3 | карточка / JSON-LD |
| `backdrop` | `string \| null` | — | URL фона 16:9 (LCP) | hero-секция |
| `kpRating` | `string \| null` | — | Рейтинг КиноПоиска (`8.791`) | JSON-LD `aggregateRating` |
| `kpVotes` | `string \| null` | — | Число оценок | `ratingCount` |
| `imdbRating` | `string \| null` | — | Рейтинг IMDb | карточка / страница |
| `kinopoiskId` | `string` | ✅* | ID Кинопоиска для ссылок | `kg` из `sameAs` |
| `imdbId` | `string \| null` | — | IMDb ID (`tt…`) | `sameAs` |

</div>

<sub>* `kinopoiskId` присутствует у подавляющего большинства записей; при `null` кнопки зеркал Кинопоиска не рендерятся.</sub>

```json
{
  "source": "playcinema.ru build 2025-10",
  "count": 6363,
  "perPage": 24,
  "items": [
    {
      "slug": "house",
      "title": "Доктор Хаус",
      "titleOriginal": "House M.D.",
      "description": "Сериал о гениальном диагносте…",
      "poster": "https://…/poster.png",
      "backdrop": "https://…/backdrop-960x540.png",
      "kpRating": "8.791",
      "kpVotes": "215000",
      "imdbRating": "8.8",
      "kinopoiskId": "178708",
      "imdbId": "tt0411008"
    }
  ]
}
```

### 🔗 Логика кнопок просмотра (`watchLinks`)

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#ef4444","lineColor":"#94a3b8"}}}%%
flowchart LR
    S["Show"] --> Q{"kinopoiskId<br/>есть?"}
    Q -->|нет| ONE["Только SerialMood<br/>serialmood.cc/show/slug"]
    Q -->|да| SM["SerialMood"]
    Q -->|да| MIR["8 зеркал Кинопоиска<br/>/series/{kinopoiskId}/"]
    MIR --> C1["🍊 orange"]
    MIR --> C2["🟡 yellow"]
    MIR --> C3["🔴 red"]
    MIR --> C4["🟢 green"]
    MIR --> C5["🔵 blue"]
    MIR --> C6["🟣 purple"]
    MIR --> C7["🟤 pink"]
    MIR --> C8["⚫ indigo"]
    style ONE fill:#f1f5f9,stroke:#cbd5e1
    style SM fill:#dbeafe,stroke:#93c5fd
```

---

## 🎨 Дизайн-система

Палитра перенесена со старого `playcinema.ru`: `primary = blue`, `accent = fuchsia`. Токены объявлены в `src/styles/global.css` через `@theme` (Tailwind 4).

<div align="center">

| Токен | Значение | Пример |
|:------|:---------|:-------|
| `--color-primary-500` | `blue-500` | ![blue](https://img.shields.io/badge/%23555-2563eb?style=flat-square) |
| `--color-primary-600` | `blue-600` | ![blue](https://img.shields.io/badge/%23555-1d4ed8?style=flat-square) |
| `--color-accent-500` | `fuchsia-500` | ![fuchsia](https://img.shields.io/badge/%23555-d946ef?style=flat-square) |
| `--color-accent-400` | `fuchsia-400` | ![fuchsia](https://img.shields.io/badge/%23555-e879f9?style=flat-square) |
| Фон | `gray-900` | ![gray](https://img.shields.io/badge/%23555-111827?style=flat-square) |

</div>

**Шрифт:** `Inter Variable` (локальный, через `@fontsource-variable/inter`).

**Анимации** (все на GPU-свойствах `opacity`/`transform`):

| Класс | Keyframes | Где используется |
|:------|:----------|:-----------------|
| `animate-fade-in` | `opacity: 0 → 1` | карточки, заголовки |
| `animate-slide-up` | `translateY(24px) → 0` | hero, кнопки, постер |
| `animate-glow` | пульсация тени | play-оверлей на карточке |
| `animate-pulse` | стандартный Tailwind | точки в hero-бейджах |

```css
@theme {
  --font-sans: 'Inter Variable', ui-sans-serif, system-ui, sans-serif;
  --color-primary-500: var(--color-blue-500);
  --color-accent-500:  var(--color-fuchsia-500);
  --animate-fade-in:   fade-in 0.6s ease-out both;
  --animate-slide-up:  slide-up 0.6s ease-out both;
  --animate-glow:      glow 2s ease-in-out infinite;
}
```

**Адаптивная сетка каталога** (`Catalog.astro`):

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#6366f1","lineColor":"#94a3b8"}}}%%
flowchart LR
    XS["📱 base<br/>2 колонки"] --> SM["📱 sm<br/>3"]
    SM --> MD["📱 md<br/>4"]
    MD --> LG["💻 lg<br/>5"]
    LG --> XL["🖥 xl<br/>6"]
    style XS fill:#eef2ff,stroke:#a5b4fc
    style XL fill:#eef2ff,stroke:#a5b4fc
```

---

## 🚀 SEO и производительность

Проект оптимизирован под Core Web Vitals и индексацию с первого коммита.

<div align="center">

| Приём | Реализация | Файл |
|:------|:-----------|:-----|
| 🪶 **Zero render-blocking CSS** | `inlineStylesheets: 'always'` | `astro.config.mjs` |
| 🗜 **Сжатие HTML** | `compressHTML: true` | `astro.config.mjs` |
| ⚡ **Prefetch** | `prefetchAll`, стратегия `viewport` | `astro.config.mjs` |
| 🧹 **Минификация CSS** | `cssMinify: 'lightningcss'` | `astro.config.mjs` |
| 🖼 **LCP-картинка** | `loading="eager"` + `fetchpriority="high"` на бэкдропе | `show/[slug].astro` |
| 🖼 **Остальные картинки** | `loading="lazy"`, `decoding="async"`, явные `width`/`height` | `Card.astro` |
| 🔌 **CDN-предзагрузка** | `dns-prefetch` + `preconnect` к CDN картинок | `Layout.astro` |
| 🏷 **Canonical** | Абсолютный URL для каждой страницы | `Layout.astro` |
| 🗺 **Sitemap** | `@astrojs/sitemap` с фильтром `/404` | `astro.config.mjs` |
| 🤖 **robots.txt** | Allow `/`, `/show/`, Disallow `/_astro/`, `sitemap-index.xml` | `public/robots.txt` |
| 📰 **Open Graph** | `og:type` (`video.tv_show` на тайтлах), постер как `og:image` | `Layout.astro` |
| 🐦 **Twitter Card** | `summary_large_image` | `Layout.astro` |
| 🧾 **JSON-LD** | `WebSite` + `Organization` глобально, `TVSeries` на тайтле | `Layout.astro`, `show/[slug].astro` |
| ♿ **A11y** |skip-link, `aria-label`, `aria-current`, `alt` | все компоненты |

</div>

### 🧾 Структурированные данные

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#22c55e","lineColor":"#94a3b8"}}}%%
flowchart TD
    L["Layout.astro"] --> W["WebSite<br/>name · url · inLanguage"]
    W --> O["Organization<br/>logo · url"]
    P["show/[slug].astro"] --> TV["TVSeries"]
    TV --> A["AggregateRating<br/>ratingValue · ratingCount · best 10"]
    TV --> SA["sameAs<br/>kinopoisk.ru · imdb.com"]
    TV --> RV["Review<br/>Rating"]
```

> 🧠 Логика `trailingSlash: 'always'` согласована с `.htaccess` (301 без лишних слэшей) — canonical и фактические URL не конфликтуют.

---

## ⚡ Быстрый старт

```bash
# 1. Клонировать
git clone <repo-url> playcinemaru.com
cd playcinemaru.com/site

# 2. Установить зависимости
npm install

# 3. Настроить окружение (см. раздел ниже)
cp .env.example .env   # если есть; иначе создать вручную

# 4. Запустить dev-сервер
npm run dev            # → http://localhost:4321

# 5. Собрать прод-билд
npm run build          # prebuild → shows.json, затем astro build

# 6. Локально проверить артефакт
npm run preview
```

<div align="center">

| Команда | Что делает | Когда использовать |
|:--------|:-----------|:-------------------|
| `npm run dev` | Dev-сервер с HMR и dev-toolbar | Разработка |
| `npm run prebuild` | Генерирует `public/shows.json` из `data.json` | Автоматически перед build |
| `npm run build` | Полная статическая сборка в `dist/` | Прод |
| `npm run preview` | Обслуживает собранный `dist/` | Проверка прод-билда |

</div>

**Требования:** Node.js **≥ 18.17** (рекомендуется 20 LTS), npm **≥ 9**.

---

## 🚢 Деплой

Деплой — `rsync` поверх SSH, без паролей в репозитории. Скрипт `site/deploy.sh` **не хранится в гите** (см. `.gitignore`) — он содержит адрес сервера, пользователя и путь.

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#0891b2","lineColor":"#94a3b8"}}}%%
flowchart LR
    A["🧑‍💻 Локально<br/>./deploy.sh"] --> B{"SSH доступ<br/>по ключу?"}
    B -->|нет| X["❌ стоп<br/>ssh-copy-id"]
    B -->|да| C["npm run build<br/>→ dist/"]
    C --> D["🖥 проверить целевую папку"]
    D --> E["rsync -rlptz --delete<br/>dist/ → public_html/"]
    E --> F["✅ https://playcinemaru.com"]

    style X fill:#fef2f2,stroke:#fca5a5
    style F fill:#ecfdf5,stroke:#6ee7b7
```

<div align="center">

| Флаг | Действие | Риск |
|:-----|:---------|:-----|
| `./deploy.sh` | Сборка + выгрузка | Перезапишет прод |
| `./deploy.sh --dry-run` | Показать дифф без записи | Безопасно |
| `./deploy.sh --no-build` | Выгрузить готовый `dist/` | Использует старый артефакт |
| `./deploy.sh --no-delete` | Не удалять файлы на сервере | Останутся «сироты» |
| `./deploy.sh --check` | Только проверка SSH и папки | Только чтение |
| `SSH_PORT=2222 ./deploy.sh` | Нестандартный порт | — |

</div>

### 🔑 Рекомендуемая схема секретов

Вместо хардкода адреса и учётки в `deploy.sh`:

```bash
# .env (не попадает в гит)
DEPLOY_HOST=<адрес сервера>
DEPLOY_USER=<пользователь>
DEPLOY_PATH=<путь на сервере>
```

```bash
# deploy.sh
set -a; source .env; set +a
REMOTE_HOST="${DEPLOY_HOST:?не задан DEPLOY_HOST}"
```

---

## 🔐 Переменные окружения

Все переменные имеют префикс `PUBLIC_` — Astro встраивает их в клиентский бандл, поэтому **никаких секретов здесь быть не должно**. Значения читаются в `src/data.ts` с fallback по умолчанию.

<div align="center">

| Переменная | Обяз. | Значение по умолчанию | Назначение |
|:-----------|:-----:|:----------------------|:-----------|
| `PUBLIC_SITE_URL` | — | `https://playcinemaru.com` | База для canonical/OG/sitemap |
| `PUBLIC_SITE_NAME` | — | `PlayCinemaRu.com` | Название в title/хедере/футере |
| `PUBLIC_YANDEX_METRIKA` | — | `''` (выключено) | ID счётчика Метрики; пусто → скрипт не рендерится |

</div>

```bash
# site/.env
PUBLIC_SITE_URL=https://playcinemaru.com
PUBLIC_SITE_NAME=PlayCinemaRu.com
PUBLIC_YANDEX_METRIKA=<id-счётчика>
```

> ⚠️ Файл `.env` **игнорируется гитом**. Если менял переменные — пересобери проект: они встраиваются на этапе билда, а не читаются в рантайме.

---

## 🛡 Безопасность

`.gitignore` закрывает три категории риска.

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#dc2626","lineColor":"#94a3b8"}}}%%
flowchart TD
    G["🔐 .gitignore"]
    G --> S1["Секреты<br/>.env · *.env · *.key · *.pem<br/>.ssh/ · id_rsa · id_ed25519"]
    G --> S2["Данные сервера<br/>logs/ · private/ · stats/<br/>cgi-bin/ · document_errors/ · *.log"]
    G --> S3["Серверный доступ<br/>site/deploy.sh · scripts/extract_data.py<br/>.claude/settings.local.json"]
    G --> S4["Мусор сборки<br/>node_modules/ · dist/ · .astro/<br/>.DS_Store · .well-known/"]

    style G fill:#fef2f2,stroke:#f87171
    style S1 fill:#fff7ed,stroke:#fdba74
    style S2 fill:#fff7ed,stroke:#fdba74
    style S3 fill:#fff7ed,stroke:#fdba74
    style S4 fill:#f8fafc,stroke:#cbd5e1
```

<div align="center">

| Категория | Что именно скрыто | Почему |
|:----------|:------------------|:-------|
| 🔑 Секреты | `.env`, `*.env`, `*.pem`, `*.key`, `*.ppk`, `*.ovpn`, `.ssh/`, `id_rsa*`, `id_ed25519*` | Ключи и токены |
| 🖥 Сервер | `playcinema.ru/logs/`, `private/`, `stats/`, `cgi-bin/`, `document_errors/`, `*.log` | Внутренняя структура, логи, персональные данные |
| 🚀 Доступ | `site/deploy.sh`, `scripts/extract_data.py` | Хост, пользователь, пути, локальные маршруты |
| 🧰 Локальное | `.claude/settings.local.json`, `.idea/`, `.vscode/` | Личные пути к другим проектам |
| 🧱 Артефакты | `node_modules/`, `dist/`, `.astro/`, `build/`, `.well-known/` | Не нужны в репозитории |

</div>

**Важно проверить перед первым пушем:**

```bash
# не попали ли чувствительные файлы в индекс
git check-ignore -v site/deploy.sh site/.env

# не были ли они закоммичены раньше (тогда они остаются в истории!)
git log --all -- site/deploy.sh site/.env
```

> 🧯 Если секрет уже в истории — `.gitignore` не поможет. Нужен `git rm --cached` + переписывание истории (`git filter-repo` / BFG) и **ротация ключей**.

---

<div align="center">

### 📜 Дисклеймер

Сайт является **каталогом метаданных** и не содержит, не хранит и не раздаёт видеоконтент.
Все ссылки ведут на сторонние платформы. Рейтинги принадлежат КиноПоиску и IMDb.

<br />

**Собрано с ❤️ на Astro + Tailwind**

<sub>© PlayCinemaRu.com · Каталог фильмов и сериалов</sub>

</div>
