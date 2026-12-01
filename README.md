# Satkar Sarvankar — AI Engineer Portfolio

## Project Summary

This repository is a static portfolio site for Satkar Sarvankar, an AI engineer focused on production LLMs, RAG pipelines, fine-tuning, and related machine learning systems. It is intended for recruiters, engineers, researchers, and collaborators who want to review projects, read technical writing, and get in touch.

The site is built as an Astro static site. Astro renders pages at build time, React is used for one small client island and for server-rendered project cards, and Tailwind CSS provides styling. Blog posts and projects are stored as Markdown with Zod-validated frontmatter through Astro content collections. Images are optimized with `astro:assets`, and deployment is configured for Netlify with security headers and cache rules.

Core capabilities:

- Portfolio pages for home, about, projects, blog, and contact.
- Markdown-driven blog and project content collections.
- Technical homepage sections for updates and impact metrics.
- Optimized responsive WebP images generated from local assets.
- Formspree-backed contact form with client-side validation and a honeypot field.
- Static-first rendering with minimal client-side JavaScript.

## How to Run Locally

Run all commands from the repository root.

### Prerequisites

- Node.js `>=22.23.4`, as declared in `package.json`.
- Node.js `24.18.0` is the project and deployment target:
  - `.nvmrc` contains `24.18.0`.
  - `netlify.toml` sets `NODE_VERSION = "24.18.0"`.
- npm.
- A Bash-compatible shell for `scripts/with-node.sh`.

All npm scripts call `bash scripts/with-node.sh`, which loads nvm if `$NVM_DIR/nvm.sh` exists, tries `nvm use`, falls back to the default nvm version, and then runs the requested command. If nvm is not available, the script continues with whatever Node.js is already on `PATH`; it does not install or enforce a Node version.

### Install

```sh
npm install
```

### Environment variables and services

- There is no `.env` file and no `.env.example` file in this repository.
- `.gitignore` ignores `.env` and `.env.local`.
- No `import.meta.env`, `process.env`, or `PUBLIC_` variables are used in `src/`.
- No database or local service setup is required.
- The contact form posts to the hardcoded Formspree endpoint in `src/components/Contact.astro`. No Formspree-specific environment variables or settings are stored in the repository.

### Development commands

| Command | Action |
| :-- | :-- |
| `npm run dev` | Starts the Astro development server. |
| `npm run dev -- --background` | Starts the development server in background mode, per `AGENTS.md`. |
| `npm run astro -- dev status` | Reports background dev-server status. |
| `npm run astro -- dev logs` | Shows background dev-server logs. |
| `npm run astro -- dev stop` | Stops the background dev server. |
| `npm run check` | Runs `astro check` for Astro/TypeScript validation. |
| `npm run build` | Builds the static site into `dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run astro -- --help` | Shows Astro CLI help. |

### Tests and linting

This repository does not define a `test` script, a `lint` script, or test/lint configuration files. Use `npm run check` as the available validation command before building.

## Project Structure

```text
.
├── AGENTS.md                    Repository development guidance
├── astro.config.mjs             Astro site URL, base path, React, Tailwind/Vite config
├── netlify.toml                 Netlify build, publish path, security headers, cache rules
├── package.json                 npm scripts, dependencies, engines, overrides
├── package-lock.json            Locked dependency tree
├── tsconfig.json                Extends astro/tsconfigs/strict
├── .nvmrc                       Node.js version pin
├── .gitignore                   Ignored dependencies, build output, env files, dev log
├── scripts/
│   └── with-node.sh             nvm-aware wrapper used by every npm script
├── public/
│   ├── favicon.svg              SVG favicon
│   ├── favicon.ico              ICO favicon
│   ├── resume.pdf               Downloadable resume linked from the homepage
│   └── images/                  Static image originals used as fallbacks/direct assets
├── src/
│   ├── content.config.ts        Blog and project collection loaders and Zod schemas
│   ├── types.ts                 Content-entry type aliases
│   ├── assets/images/           Local image sources processed by astro:assets
│   ├── content/
│   │   ├── blog/                Markdown blog posts
│   │   └── projects/            Markdown project entries
│   ├── data/
│   │   └── updates.ts           Manually maintained homepage updates
│   ├── layouts/
│   │   └── Layout.astro         Shared HTML shell, metadata, fonts, global styles
│   ├── styles/
│   │   └── global.css           Tailwind import, theme colors, animations, prose styles
│   ├── pages/
│   │   ├── index.astro          Homepage route
│   │   ├── about.astro          About route
│   │   ├── projects.astro       Projects route
│   │   ├── contact.astro        Contact route
│   │   └── blog/
│   │       ├── index.astro      Blog index route
│   │       └── [...slug].astro  Static blog post route
│   └── components/              Reusable Astro and React UI pieces
├── .astro/                      Generated Astro content types/data store
└── dist/                        Generated production output
```

The main components are:

```text
src/components/
├── Header.astro          Navigation and active-link state
├── Footer.astro          Footer links and copyright year
├── Hero.astro            Homepage intro, CTAs, profile image, typing island
├── TypingWidget.tsx      React typing/deleting animation
├── Updates.astro         Scrollable recent-updates section
├── Dashboard.astro       Static impact metrics and summary cards
├── BlogPreview.astro     Homepage blog cards
├── BlogSection.astro     Blog index cards and banner images
├── ProjectCard.tsx       Project cards rendered without hydration
├── About.astro           About copy
├── JourneyTimeline.astro Career timeline
├── SkillsGrid.astro      Skill categories and levels
├── Contact.astro         Social links and Formspree contact form
└── GlowTracker.astro     Optional cursor-dot effect
```

## Key Functions & Modules

### Application entry points

- `package.json` defines the exact npm entry points: `dev`, `build`, `preview`, `check`, and `astro`.
- `scripts/with-node.sh` sources nvm, selects `.nvmrc` or the default version, and `exec`s the command passed to it.
- `astro.config.mjs` defines `site: 'https://satkar-sarvankar.github.io'`, `base: '/'`, the React integration, and the Tailwind Vite plugin.
- `netlify.toml` builds with `npm run build`, publishes `dist`, sets Node.js `24.18.0`, and configures global security headers plus cache rules.

### Routes

- `src/pages/index.astro` loads all blog posts with `getCollection('blog')` and composes `Hero`, `Updates`, `Dashboard`, and `BlogPreview`.
- `src/pages/about.astro` composes `About`, `JourneyTimeline`, and `SkillsGrid`.
- `src/pages/projects.astro` loads the `projects` collection and maps entries to `ProjectCard`.
- `src/pages/blog/index.astro` loads the `blog` collection and renders `BlogSection`.
- `src/pages/blog/[...slug].astro` exports `getStaticPaths()`, uses `post.id` as the route slug, calls `render(post)`, and renders the Markdown body as `<Content />`.
- `src/pages/contact.astro` renders `Contact.astro`.

### Content and data flow

- `src/content.config.ts` defines two collections:
  - `blog`, loaded from `src/content/blog` with title, description, dates, reading time, tags, featured/draft flags, and optional banner fields.
  - `projects`, loaded from `src/content/projects` with title, description, date, tags, impact fields, and project links.
- Markdown frontmatter is validated by Zod, read with `getCollection()`, passed into Astro components as props, and rendered into static HTML.
- `src/data/updates.ts` exports a typed `updates` array. `src/components/Updates.astro` sorts it by date and renders it on the homepage.
- `src/types.ts` re-exports `CollectionEntry` aliases for blog and project entries.

### Components and client behavior

- `src/layouts/Layout.astro` owns the shared document shell, title/description props, OpenGraph basics, favicons, theme metadata, Google Fonts links, and global CSS import.
- `src/components/TypingWidget.tsx` is the only hydrated React island; `Hero.astro` mounts it with `client:idle`.
- `src/components/ProjectCard.tsx` is a React component imported without a client directive, so it is server-rendered as static HTML.
- `src/components/Contact.astro` submits to Formspree with `fetch`, checks validity with `checkValidity()`/`reportValidity()`, ignores a `_gotcha` honeypot field, and reports status through an `aria-live` paragraph.
- `src/components/GlowTracker.astro` runs a small vanilla script only for fine pointers without reduced motion, and stops on hidden tabs.
- `Image` from `astro:assets` is used in `Hero.astro`, `Dashboard.astro`, `BlogSection.astro`, and `src/pages/blog/[...slug].astro` to generate responsive WebP variants.

## Recent / Notable Improvements & Roadmap / Notes

### Recent improvements visible in the current codebase

- Pinned framework and tooling versions in `package.json`, including Astro `7.4.13`, React `19.3.1`, Tailwind CSS `4.3.5`, TypeScript `6.0.3`, and `@astrojs/check` `0.9.12`.
- Added `npm run check`, strict TypeScript config, and an npm override for `@astrojs/compiler-rs` `0.4.1`.
- Added `.nvmrc` and `scripts/with-node.sh` so npm scripts can run under the intended Node version when nvm is available.
- Added Netlify security headers, HSTS, CSP, cross-origin policies, and path-based cache rules.
- Replaced unoptimized profile and blog image usage with responsive WebP generation through `astro:assets`.
- Removed `framer-motion`; `TypingWidget` now hydrates with `client:idle`, and project cards render statically.
- Added the typed updates feed and rendered it on the homepage.
- Hardened the contact form with field limits, autocomplete hints, validation, honeypot, reduced failure detail, and aria-live status.
- Made the cursor effect respect fine-pointer and reduced-motion preferences and clean up listeners.
- Recent git history includes: `d471445 Delete src/content/projects/fine-tuning.md`, `d34eb08 resume updated`, `7763e75 profile image replaced`, `1e4caae AniRec links Updated`, `354b0af ver-1.0`, and `756af9f Initial commit`.

### Caveats and next steps

- `astro.config.mjs` still uses `site: 'https://satkar-sarvankar.github.io'`, while deployment is configured through `netlify.toml`. Align this with the real production domain.
- Formspree is configured only through the hardcoded form action in `src/components/Contact.astro`. Configure spam protection in the Formspree service if needed.
- `src/data/updates.ts` links to `/blog/fine-tuning-qwen-3B-guide`, while the generated blog slug is lowercase `fine-tuning-qwen-3b-guide`. Case-sensitive hosting may return 404 for that link.
- The `featured` and `draft` collection fields are defined but not used to filter or sort content. Blog posts are not sorted by publication date in the current pages.
- Image sources are duplicated between `src/assets/images/` and `public/images/`. New banner paths must be added to the local maps in `BlogSection.astro` and `src/pages/blog/[...slug].astro` to receive optimized assets.
- The CSP in `netlify.toml` still allows `'unsafe-inline'` for scripts and styles.
- `scripts/with-node.sh` does not fail if nvm is missing or the requested Node version is unavailable.
- Generated `.astro/` files are present in the repository; `.astro/dev.log` is ignored.
- No CI workflow, custom 404 page, sitemap, RSS feed, `robots.txt`, analytics, authentication, or CMS configuration was found.
- Homepage metadata says `4+ years` while `Hero.astro` displays `1+ yrs exp`; align that copy if needed.

## Learn More

- [Astro documentation](https://docs.astro.build)
- [Astro Discord](https://astro.build/chat)
