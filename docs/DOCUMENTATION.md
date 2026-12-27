# Web documentation

Technical documentation for the ROST1KAA portfolio website.
For the short overview and setup steps, see the [README](../README.md).

## Contents

1. [Routes and pages](#1-routes-and-pages)
2. [Architecture](#2-architecture)
3. [Site settings](#3-site-settings)
4. [Projects data](#4-projects-data)
5. [Working with projects](#5-working-with-projects)
6. [Translations (i18n)](#6-translations-i18n)
7. [Styling](#7-styling)
8. [Motion and accessibility](#8-motion-and-accessibility)
9. [SEO](#9-seo)
10. [Localization checklist](#10-localization-checklist)
11. [Troubleshooting](#11-troubleshooting)

## 1. Routes and pages

| URL | Page | Source |
| --- | --- | --- |
| `/` | Redirects to `/{saved locale}`, default `/en` | `proxy.ts` |
| `/en`, `/ka`, `/ru` | Home (Hero, Work, About, Stack, Contact) | `app/[locale]/page.tsx` |
| `/{locale}/work/{slug}` | Project details page | `app/[locale]/work/[slug]/page.tsx` |
| Unknown path | Localized 404 page | `proxy.ts` rewrite to `/en/...` + `app/[locale]/not-found.tsx` |
| `/sitemap.xml` | Sitemap: 3 home pages + 12 project pages | `app/sitemap.ts` |
| `/robots.txt` | Robots rules and sitemap link | `app/robots.ts` |

Project slugs, in display order: `bta-lab`, `qey`, `kotejebi`, `aurora-hotel`.

All pages are statically generated at build time (`generateStaticParams` with `dynamicParams = false`).

### Home sections

| Section | Anchor | Component | Content key |
| --- | --- | --- | --- |
| Hero | `#home` | `components/Hero.tsx` | `hero` |
| Selected Work | `#work` | `components/Work.tsx`, `ProjectCard.tsx` | `work` |
| About + Education | `#about` | `components/About.tsx` | `about` |
| Tech Stack | `#stack` | `components/Stack.tsx` | `stack` |
| Contact | `#contact` | `components/Contact.tsx` | `contact` |

The section order and anchor list are in `data/site.ts` (`sectionIds`).
The navbar uses this list to highlight the section in view.

### Project details page

`components/ProjectDetail.tsx` renders, in order:

1. Back link, index/category, title, description, action buttons (live site, source if present)
2. Cover screenshot
3. Rows: Purpose & functionality, Technical scope (only when the copy has `technical`), Main features, Technologies used, My contribution
4. Screenshot gallery (`#screenshots`)
5. Next project link and back/live buttons

The next project is the next slug in `data/projects.ts`, wrapping around to the first one.

## 2. Architecture

- **Next.js App Router** with the `[locale]` segment as the root layout (`app/[locale]/layout.tsx`).
- **Server components by default.** Client components (`"use client"`) are used only where needed: Navbar, Hero, LanguageSwitcher, SiteLoader, PageTransition, MotionProvider, Reveal, Stagger, ProjectScreenshot, not-found.
- **No backend, database or API routes.** Content is typed TypeScript data compiled into the build.
- **`proxy.ts`** (Next.js 16 replacement for `middleware.ts`):
  - `/` → redirect to `/{locale}` using the `locale` cookie, or `defaultLocale`.
  - Paths that already start with a locale pass through.
  - Other paths are rewritten to `/en{path}`, so the English 404 page shows.
  - The matcher skips `_next/`, `work/` and files with an extension.

Path alias: `@/*` → project root (set in `tsconfig.json`).

## 3. Site settings

`data/site.ts` holds all site-wide values:

| Field | Used for |
| --- | --- |
| `name` | Footer copyright, metadata author, Open Graph site name |
| `wordmark` | Navbar and footer logo text (`ROST1KAA.`) |
| `url` | `metadataBase`, canonical URLs, sitemap, robots host |
| `email` | Contact button (`mailto:`) and mobile menu (`hello.rost1kaa@gmail.com`) |
| `github` | Contact section, footer |
| `linkedin` | Contact section; hidden when empty |

`url` is still a placeholder. Set the real URL before launch.

## 4. Projects data

`data/projects.ts` defines the `Project` type and the project list.

```ts
export type Project = {
  id: ProjectId;                 // "bta-lab" | "qey" | "kotejebi" | "aurora-hotel"
  links: { live?: string; source?: string }; // missing links are not rendered
  image?: ProjectImage;          // cover screenshot in public/work/
  gallery?: ProjectImage[];      // extra screenshots on the details page
  tech?: string[];               // verified technologies only
  featured?: boolean;            // first project on the Work section
};
```

Helpers:

- `projectIds` — display order, also used for the sitemap and "Next project".
- `getProject(id)` — returns one project.
- `featuredProject` / `otherProjects` — split for the Work section layout.
- `isProjectId(value)` — type guard used by the route.

Images are described with `shot(src)`, which sets 1440×900. Alt texts are not stored here; they live in the dictionaries (`coverAlt`, `galleryAlts`) so they can be translated.

`tech` lists only technologies that can be verified on the live website. Do not add a technology that is not in use.

## 5. Working with projects

### Add a project

1. Add the slug to `projectIds` in `data/projects.ts` (order = display order).
2. Add a `Project` entry to `projects` (links, image, gallery, tech, optional `featured`).
3. Put the screenshots in `public/work/` (JPG, 1440×900 recommended).
4. Add the copy under `work.projects` in **all three** dictionaries: `i18n/en.ts`, `i18n/ka.ts`, `i18n/ru.ts`.
   Required fields: `title`, `category`, `description`, `purpose`, `contribution`, `highlights`, `coverAlt`, `galleryAlts`.
   Optional: `technical` (shows an extra "Technical scope" row; Qey.ge uses it).
5. Run `npm run typecheck` and `npm run build`.

`galleryAlts` must have one entry per gallery image, in the same order. A missing alt falls back to the project title.

### Change a project link

Edit `links` in `data/projects.ts`. Omit a link instead of pointing it to a page that does not exist — the button is hidden when the link is missing. The comments in the file list the currently inactive source links.

### Update project text

Edit the same key in `en.ts`, `ka.ts` and `ru.ts`. Keep the meaning the same in each language.

## 6. Translations (i18n)

### Files

| File | Role |
| --- | --- |
| `i18n/config.ts` | `locales` (`en`, `ka`, `ru`), `defaultLocale`, labels, `LOCALE_COOKIE`, `isLocale`, `getOgLocale` |
| `i18n/en.ts` | English text; exports `Dictionary = typeof en` |
| `i18n/ka.ts` | Georgian text, typed as `Dictionary` |
| `i18n/ru.ts` | Russian text, typed as `Dictionary` |
| `i18n/index.ts` | `getDictionary(locale)` |

Because `ka.ts` and `ru.ts` use the `Dictionary` type, TypeScript fails when a key is missing or has the wrong type. This is the main guard against untranslated text.

### Dictionary sections

`meta`, `nav`, `hero`, `work` (including `work.projects`), `project` (labels on the details page), `about`, `stack`, `contact`, `footer`, `notFound`.

Special types:

- `EducationStatus = "completed" | "current"` — controls the status badge in Education.
- `EducationItem` — one Education entry (`institution`, `title`, optional `note`, optional `tech`).
- `stack.categories` — each category has a `title` and an `items` list. Items are numbered continuously across categories.

### Root redirect and cookie

When the visitor picks a language, `LanguageSwitcher` writes:

- cookie `locale` (1 year, `path=/`, `samesite=lax`)
- `localStorage.locale` (best effort)

`proxy.ts` reads the cookie to choose the redirect target for `/`.
First-time visitors go to `/en`.

The switcher swaps only the locale segment in the current URL. It keeps the path, the hash and the page height, and scrolls back to the same section after the change.

### Add a language

1. Add the locale code to `locales` in `i18n/config.ts`.
2. Add an entry to `localeOptions` with `code`, `label`, `name`, `ogLocale`.
3. Create `i18n/{code}.ts` with the `Dictionary` type and register it in `i18n/index.ts`.
4. Run `npm run typecheck` and `npm run build`. Static pages and sitemap entries are generated from `locales`.

## 7. Styling

Tailwind CSS 4 with theme tokens in `app/globals.css` (`@theme inline`):

| Token | Value | Use |
| --- | --- | --- |
| `--color-ink` | `#0a0a0a` | Page background |
| `--color-paper` | `#f5f5f5` | Main text |
| `--color-muted` | `#888888` | Secondary text, labels |
| `--color-line` | `#262626` | Borders, grid lines |
| `--color-elevated` | `#101010` | Hover cards, image background |
| `--font-sans` | Geist Sans | Body text |
| `--font-mono` | Geist Mono | Labels, indexes, tags |

Shared component classes:

- `.shell` — centered container, max width 82rem, responsive side padding.
- `.link-underline` — sliding underline on hover, focus and `aria-current`.
- `.status-dot` — pulsing dot (Hero availability, current education item).
- `.scroll-line`, `.loader-dot` — Hero scroll hint and loader animation.

Conventions used across sections:

- Section headings: mono index (`01 / 04`), large tight title, short description (`SectionHeader`).
- Rows and cards use 1px `border-line` borders and the 12-column grid.
- Base font sizes use `clamp()` for the large headings.

## 8. Motion and accessibility

- Motion is configured once in `MotionProvider` with `reducedMotion="user"` and the shared easing `EASE = [0.22, 1, 0.36, 1]` (`lib/motion.ts`).
- `SiteLoader` plays once per full page load (not on client navigation), with a maximum wait of 2.6 s. It is skipped when reduced motion is requested.
- `Reveal` and `Stagger` animate on first scroll into view.
- `PageTransition` fades and lifts content on each route change.
- `ProjectScreenshot` fades and un-scales each screenshot when it enters view.

Accessibility details:

- Skip link to `#main` in the layout.
- Sections use `aria-labelledby` and headings in order.
- Desktop nav marks the active section with `aria-current="location"` via `IntersectionObserver`.
- Mobile menu: `aria-expanded`, closes on route change and on `Escape`.
- External links open in a new tab with `rel="noopener noreferrer"` and a screen-reader note.
- Focus outlines are visible (`:focus-visible` global rule).

## 9. SEO

- **Metadata per locale** (`app/[locale]/layout.tsx`): title template, description, keywords, authors, robots, theme color, Open Graph (`locale`, `alternateLocale`), Twitter card.
- **Project metadata** (`work/[slug]/page.tsx`): project title and description, canonical URL, `hreflang` alternates, cover image in Open Graph and Twitter.
- **Canonical and alternates** use `site.url` as the base. Change `site.url` before the production deploy.
- **Sitemap** — generated from `locales` and `projectIds`, with alternates for every page.
- **Robots** — allows `/` and points to the sitemap.
- **`hreflang`** — `x-default` points to `/en`.
- **`lang`** — the `<html lang>` value matches the active locale.

When you add a project or a language, the sitemap updates automatically on the next build.

## 10. Localization checklist

Before you commit a content change:

- [ ] `npm run typecheck` passes (catches missing translation keys).
- [ ] `npm run build` passes (generates all home and project pages).
- [ ] New text exists in `en.ts`, `ka.ts` and `ru.ts`.
- [ ] Gallery has one alt text per image in each language.
- [ ] New technologies are actually used by the project.
- [ ] New links return a working page.

## 11. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Dev server starts on a random port | `PORT=0` in the shell environment | Run `npx next dev -p 3000` |
| Build fails after editing a dictionary | Missing or mistyped key in `ka.ts` or `ru.ts` | Run `npm run typecheck` and fix the reported key |
| `/` opens the wrong language | `locale` cookie from an earlier visit | Switch language, or clear the cookie |
| Project button is missing | `links.live` or `links.source` is not set | Add a working URL in `data/projects.ts` |
| Screenshot looks stretched or cropped | Image is not 16:10 | Capture at 1440×900 |
| Sitemap shows the wrong domain | Placeholder `site.url` | Set the real URL in `data/site.ts` |
