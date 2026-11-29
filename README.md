# Developer Portfolio

Minimal dark-mode developer portfolio built with **Next.js 16 (App Router, Cache Components)**, **TypeScript (strict)**, **Tailwind CSS 4**, **Motion** and **Lucide**.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev
```

## Make it yours

All personal content lives in `src/config/` — no component edits needed.

| File | What |
| --- | --- |
| `site.ts` | Name, headline, roles, description, availability, Discord, hidden repos, About texts |
| `tech.ts` | Tech stack categories and items |
| `projects.ts` | Projects (featured flag, screenshot, links, optional detail page) |
| `experience.ts` | Timeline: work, education, certificates, open source, milestones (section is hidden while empty) |

Values in `[brackets]` and entries with `placeholder: true` are **placeholders** and render with a visible amber "Placeholder" badge until you replace them. Project screenshots go in `public/` (e.g. `public/projects/app.png` → `image: "/projects/app.png"`).

## Environment variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_GITHUB_USERNAME` | public | Drives the whole GitHub section (alternatively set it in `site.ts`) |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical URL for SEO / OpenGraph |
| `GITHUB_TOKEN` | server only | Optional. Raises the API rate limit and uses GraphQL for the contribution graph. A fine-grained token with no extra permissions is enough |

The token is only read in server code (`src/lib/github.ts`) and never sent to the browser.

## GitHub integration

- Profile, avatar, public repos (name, description, language, stars, forks, last push), aggregated stats and top languages via the GitHub REST API.
- Contribution graph via GraphQL (with token) or GitHub's public contribution calendar (without token). If neither is available the graph is hidden — no fake data.
- Cached server-side for one hour with `"use cache"` + `cacheLife("hours")`; errors are not cached.
- Rendered in a Suspense boundary with a skeleton loading state; errors show a retry button.

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Structure

```
src/
  app/            routes, metadata (sitemap, robots, OG image)
  components/
    layout/       navbar, background, footer
    sections/     hero, about, stack, projects, experience, terminal, contact
    github/       GitHub section (server content, skeleton, error, graph)
    ui/           reusable primitives (button, magnetic, reveal, cards, icons)
  config/         ← your content
  lib/            GitHub client, utilities
```
