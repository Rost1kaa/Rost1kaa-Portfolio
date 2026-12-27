# ROST1KAA — Portfolio

Personal portfolio of Rost1kaa, a developer and digital creator.
Dark, minimalist single-page site with project details pages, in English, Georgian and Russian.

Live site: [rost1kaa.dev](https://rost1kaa.dev) (placeholder URL in `data/site.ts`)

## Highlights

- **Three languages** — English (`/en`), Georgian (`/ka`), Russian (`/ru`), with a switcher that keeps the current page and section.
- **Home sections** — Hero, Selected Work, About + Education, Tech Stack, Contact.
- **Project pages** — one page per project and language with purpose, technical scope, features, verified technologies, contribution, screenshot gallery and a "Next project" link.
- **Real screenshots** — covers and galleries captured from the live project sites.
- **Motion** — loading screen, masked headline reveal, staggered sections, scroll reveals and page transitions with Motion. All motion respects `prefers-reduced-motion`.
- **SEO** — per-language metadata, canonical URLs, `hreflang` alternates, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`.
- **Accessibility** — skip link, semantic landmarks, focus-visible outlines, keyboard-friendly mobile menu, descriptive alt text.

## Projects shown

| Project | Category | Live |
| --- | --- | --- |
| BTA LAB | Digital Agency / EdTech | [bta-lab.vercel.app](https://bta-lab.vercel.app/) |
| Qey.ge | E-commerce / Full-stack Web Application | [qey.ge](https://qey.ge/) |
| Kotejebi | Marketplace / Accommodation | [kotejebi.vercel.app](https://kotejebi.vercel.app/) |
| Hotel Aurora | Hospitality / Hotel Website | [aurora-hotel-sigma.vercel.app](https://aurora-hotel-sigma.vercel.app/) |

![Qey.ge homepage](public/work/qey.jpg)

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, `proxy.ts`)
- [React 19](https://react.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion 15](https://motion.dev/) (`motion/react`)
- [Geist](https://vercel.com/font) fonts (Sans + Mono)
- [lucide-react](https://lucide.dev/) icons

## Getting started

Needs Node.js 20.9 or newer (required by Next.js 16).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root URL redirects to `/en` (or to the last language saved in the `locale` cookie).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build (all pages are static) |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run TypeScript with no output files |

If your shell has `PORT=0` set, pass the port explicitly: `npx next dev -p 3000`.

## Project structure

```text
app/
  [locale]/
    layout.tsx           Root layout: fonts, metadata, loader, navbar, footer
    page.tsx             Home page (Hero, Work, About, Stack, Contact)
    work/[slug]/page.tsx Project details page + metadata
    not-found.tsx        404 page
    [...rest]/page.tsx   Catch-all route for unknown paths
  globals.css            Tailwind import, theme tokens, base styles, keyframes
  sitemap.ts             /sitemap.xml
  robots.ts              /robots.txt
  icon.svg               Favicon
components/              Section and UI components
  Hero, Work, ProjectCard, About, Stack, Contact, Footer, Navbar
  ProjectDetail, ProjectScreenshot, SectionHeader, LanguageSwitcher
  SiteLoader, PageTransition, Reveal, Stagger, MotionProvider, icons
data/
  site.ts                Name, wordmark, URL, email, social links
  projects.ts            Project order, links, screenshots, tech, featured flag
i18n/
  en.ts                  English dictionary; defines the Dictionary type
  ka.ts                  Georgian dictionary
  ru.ts                  Russian dictionary
  config.ts              Locale list, labels, `isLocale`, cookie name
  index.ts               getDictionary(locale)
lib/motion.ts            Shared easing and animation variants
public/work/             Real project screenshots (JPG, 1440×900)
proxy.ts                 "/" redirect, locale rewrite, 404 fallback
```

## Editing content

- **Contact details and site URL** — edit `data/site.ts`. The URL there is still a placeholder. An empty `linkedin` hides the LinkedIn link.
- **Projects** — order, links, screenshots and tech tags live in `data/projects.ts`. Text for each language lives in `i18n/{en,ka,ru}.ts` under `work.projects`.
- **Translations** — `i18n/en.ts` is the source of truth: `Dictionary` is `typeof en`, so every new key must be added to `ka.ts` and `ru.ts` too. `npm run typecheck` reports missing keys.
- **Screenshots** — put images in `public/work/` and add them with `shot("/work/file.jpg")` (1440×900).

Only add links, technologies and claims that are true for the project.
Links that do not work are left out of `data/projects.ts`.

Full documentation: [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).

## Deployment

The site is fully static. Deploy on [Vercel](https://vercel.com/) (or any host that runs Next.js):

1. Import the repository.
2. Keep the default build command `npm run build`.
3. Before going live, set the real URL in `data/site.ts`. It is used for canonical URLs, Open Graph, the sitemap and `robots.txt`.

No environment variables are needed.

## Docs

- [Web documentation](docs/DOCUMENTATION.md) — routes, architecture, content editing, translations, styling, motion and SEO.

## Contact

- GitHub: [github.com/Rost1kaa](https://github.com/Rost1kaa)
- Email: `hello.rost1kaa@gmail.com`
