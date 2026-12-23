# Rootit website

[![Netlify Status](https://api.netlify.com/api/v1/badges/f3d0fa37-0552-47c1-95fb-42d680b54808/deploy-status)](https://app.netlify.com/projects/rootit/deploys)

The marketing site for [Rootit](https://getrootit.com), an iPhone app that locks the apps you choose with Screen Time until you earn minutes.

<p align="center">
  <img src="public/img/hero-en-1536.webp" alt="Rootit's Tomorrow and Today screens on two iPhones" width="720" />
</p>

The app lives in a separate repository, expected next to this one as `../rootit` (Expo / React Native). It opens this site's `/privacy` and `/terms` pages in an in-app Safari view.

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Configuration](#configuration)
- [Project structure](#project-structure)
- [Working on the site](#working-on-the-site)
- [Contributing](#contributing)
- [Deployment](#deployment)
- [License and contact](#license-and-contact)

## Features

- Landing page in English, Russian and Czech
- View only demo of the app's Today and Plan screens, with sample data
- Blog article with an app clip and a QR code to the store
- Privacy Policy and Terms of Service (English only)
- SEO: canonical and hreflang links, Open Graph tags and a sitemap generated at build time
- Google Analytics 4 that loads only after the visitor allows it

## Tech stack

| Area           | Tool                                                                                      |
| -------------- | ----------------------------------------------------------------------------------------- |
| Framework      | [TanStack Start](https://tanstack.com/start) with React 19 and file based routing         |
| Build          | [Vite 8](https://vite.dev), [Nitro](https://nitro.build) server adapter                   |
| Styling        | [Tailwind CSS v4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com), [Phosphor icons](https://phosphoricons.com) |
| Translations   | [Paraglide JS](https://inlang.com/m/gerre34r/library-inlang-paraglideJs)                  |
| Language       | TypeScript                                                                                |
| Code quality   | oxlint, oxfmt, Lefthook, commitlint                                                       |
| Hosting        | Netlify                                                                                   |

## Getting started

### Prerequisites

- [Bun](https://bun.sh), the package manager used here
- [Node.js](https://nodejs.org) 22.12 or newer

### Install and run

```bash
git clone git@github.com:rtkac/rootit-web.git
cd rootit-web
bun install
cp .env.example .env
bun --bun run dev
```

The site runs at [http://localhost:3000](http://localhost:3000). `bun install` also installs the Git hooks.

## Scripts

| Command                  | What it does                                          |
| ------------------------ | ----------------------------------------------------- |
| `bun --bun run dev`      | Start the dev server on port 3000                     |
| `bun --bun run build`    | Production build for Netlify                          |
| `bun --bun run preview`  | Preview the production build                          |
| `bunx tsc --noEmit`      | Type check (the linter is not type aware)             |
| `bun run lint`           | Lint with oxlint                                      |
| `bun run lint:fix`       | Lint and fix                                          |
| `bun run format`         | Format with oxfmt                                     |
| `bun run format:check`   | Check formatting                                      |

There are no automated tests. Before pushing, run the type check, lint, format check and build.

## Configuration

### Environment variables

| Variable                 | Required | Description                                                                                  |
| ------------------------ | -------- | -------------------------------------------------------------------------------------------- |
| `VITE_GA_MEASUREMENT_ID` | No       | Google Analytics 4 ID (`G-XXXXXXXXXX`). Empty turns off both analytics and the cookie banner |

The value is read at build time. Set it in `.env` locally and in Netlify's environment variables for production.

### Site settings

`src/lib/site.ts` holds the site URL, the support email and `appStoreUrl`. While `appStoreUrl` is empty, download buttons show "Coming soon to the App Store" and the blog QR code opens the website. Once it is set, both point to the App Store.

## Project structure

```text
├── docs/                  Internal notes (legal review)
├── messages/              Translations: en.json, ru.json, cs.json
├── project.inlang/        Paraglide settings
├── public/                Static files, images, robots.txt
├── src/
│   ├── components/
│   │   ├── blog/          Article text and app clip
│   │   ├── demo/          Phone demo of the app
│   │   ├── site/          Landing page sections and shared parts
│   │   └── ui/            shadcn components
│   ├── lib/               Site config, SEO, locale, consent, analytics
│   ├── routes/            Pages (file based routing)
│   ├── router.tsx         Router and URL localization
│   ├── server.ts          Server entry with Paraglide middleware
│   └── styles.css         Theme tokens and text styles
├── netlify.toml
└── vite.config.ts         Plugins and sitemap pages
```

`src/routeTree.gen.ts` and `src/paraglide/` are generated by dev and build. Do not edit them. `backup/` holds an archived earlier demo and is not part of the build.

Imports use the `#/*` alias for `./src/*`.

## Working on the site

### Translations

- English is the base language. The URL is the only place the language is stored: `/`, `/ru/`, `/cs/`.
- Add every new message to all three files in `messages/`.
- In components, read the language with `useLocale()` from `src/lib/locale.ts`, so they update when it changes.
- Russian and Czech copy uses informal "ты" / "ty" and gender neutral wording.

### Pages and SEO

- Add a route as a file in `src/routes/` and build its head with `pageHead()` from `src/lib/head.ts`.
- For a page that search engines should index, add its path and last change date to `INDEXED_PAGES` in `vite.config.ts`, and move the date when the page changes.
- For a blog article, add the route in `src/routes/blog/`, its text in `src/components/blog/`, the sitemap path, and a link from its card in the main article (`IDEAS`).

### Styling

- Use the text styles from `src/styles.css` (`heading-*`, `title-*`, `body-*`, `button-*`, `caption-*`) instead of raw size and weight classes.
- Use the color tokens defined in `@theme`. The site has a light theme only; the phone demo follows the app's dark design.
- Copy uses sentence case and no hyphens.
- Add shadcn components with `bunx shadcn@latest add <component>`.

The full design rules are in `.claude/skills/landing-page-design/`.

### Privacy, consent and legal pages

- Google Analytics loads only after the visitor selects Allow. Allow and Decline must stay equally prominent.
- The consent choice is kept in localStorage for 6 months. Raise `VERSION` in `src/lib/consent.ts` to ask everyone again.
- Every statement in the legal pages must match what the app and this site actually do. When behavior changes, update the page, its `updated` date and [`docs/legal-review-notes.md`](docs/legal-review-notes.md) together.
- The notes also list open questions and recommend a review by a qualified attorney before publication.

## Contributing

1. Work on `develop`. `main` is the main branch.
2. Write commit messages as [Conventional Commits](https://www.conventionalcommits.org), with an optional scope and at most 100 characters in the header:

   ```text
   feat(demo): add swipe between tabs
   ```

   Scopes: `home`, `demo`, `shop`, `legal`, `i18n`, `seo`, `ui`, `deps`, `config`, `release`. Types and scopes are defined in `commitlint.config.ts`.

3. Git hooks format and lint staged files before each commit and check the commit message.

Guidance for AI coding assistants is in [`CLAUDE.md`](CLAUDE.md).

## Deployment

The site is hosted on Netlify. `netlify.toml` runs `bun --bun run build` and publishes `dist/`. Server rendering runs as a Netlify function, generated by Nitro with the `netlify` preset.

Before building for production:

- Set `VITE_GA_MEASUREMENT_ID` in Netlify, if you want analytics
- Set `appStoreUrl` in `src/lib/site.ts`, once the app is on the App Store

## License and contact

This is a private project with no open source license. All rights reserved.

Questions: [support@getrootit.com](mailto:support@getrootit.com)
