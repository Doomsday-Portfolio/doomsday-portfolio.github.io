# portfolio

My personal website. Built with Next.js 16, TypeScript, Tailwind CSS and Motion.

The GitHub section pulls live data from the GitHub API (profile, repos, contribution graph) and caches it for an hour on the server.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Config

Content lives in `src/config/`:

- `site.ts` - name, texts, Discord, GitHub username, repos to hide
- `tech.ts` - tech stack
- `projects.ts` - projects (with optional detail page)
- `experience.ts` - timeline (hidden while empty)

Optional env vars (see `.env.example`):

- `NEXT_PUBLIC_SITE_URL` - public URL, used for SEO
- `GITHUB_TOKEN` - raises the GitHub API limit. Server-side only.

## Scripts

```bash
npm run build
npm run typecheck
npm run lint
```
