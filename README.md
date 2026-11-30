# portfolio

My personal website. Next.js 16, TypeScript and Tailwind CSS.

![Portfolio](docs/screenshot.png)

The GitHub section pulls live data from the GitHub API (profile, repos, contribution graph) and caches it for an hour on the server.

## Quick start (Windows)

Double-click `start.bat`. It installs the packages on the first run and opens the site in your browser.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Content

Everything lives in `src/config/`:

- `site.ts` - name, intro, about text, Discord, GitHub username, repos to hide
- `projects.ts` - projects, with an optional detail page each
- `tech.ts` - stack
- `experience.ts` - timeline, hidden while empty

Optional env vars (see `.env.example`):

- `NEXT_PUBLIC_SITE_URL` - public URL, used for SEO
- `GITHUB_TOKEN` - raises the GitHub API limit. Only used on the server.

## Scripts

```bash
npm run build
npm run typecheck
npm run lint
```
