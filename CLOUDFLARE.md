# Publikacja Lubsza Lokalnie na Cloudflare Pages

Repozytorium może być przechowywane na GitHubie, a strona hostowana przez Cloudflare Pages.

## Zalecana konfiguracja Cloudflare Pages

1. Utwórz repozytorium na GitHubie i wypchnij do niego pliki strony.
2. W Cloudflare wybierz **Workers & Pages**.
3. Wybierz **Create application**.
4. Wybierz **Pages**.
5. Połącz konto GitHub i wskaż repozytorium z portalem.
6. Ustaw:

| Pole | Wartość |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node.js version | `22` |

## Adres strony

Jeśli strona będzie działać pod domeną Cloudflare Pages albo własną domeną, konfiguracja Astro powinna mieć:

```js
base: '/'
```

Tak jest ustawione w tym repozytorium. Jeśli kiedyś opublikujesz stronę w podkatalogu, wtedy trzeba zmienić `base` w `astro.config.mjs`.

## Dodawanie artykułów

Nowe artykuły dodawaj jako pliki Markdown w katalogu:

```text
src/content/blog/
```

Każdy wpis powinien mieć front matter podobny do:

```md
---
title: "Tytuł artykułu"
date: 2026-08-26
authors: ["redakcja"]
description: "Krótki opis artykułu."
image: "/images/lubsza-hero.svg"
tags: ["lubsza", "społeczność"]
---

Treść artykułu.
```

## Panel CMS

Cloudflare Pages będzie dobrze działać z repozytorium GitHub. Jeśli chcesz dodawać artykuły przez przeglądarkę, kolejnym krokiem może być konfiguracja Keystatic albo Decap CMS.
