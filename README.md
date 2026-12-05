# wakita.me

Source for [wakita.me](https://wakita.me/), the personal site of Tetsuya Wakita.

A single-page React app, prerendered to static HTML at build time and deployed to GitHub Pages.

## Stack

- [React 19](https://react.dev/) + TypeScript
- [Vite+](https://viteplus.dev/) (`vp`) for dev server, build, lint, and format
- [Tailwind CSS v4](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/) on [Base UI](https://base-ui.com/)
- pnpm (version pinned in `package.json` `devEngines`)

## Getting started

Requires Node.js (see `.node-version`) and the `vp` CLI.

```sh
vp install
vp dev
```

Without a global `vp`, use `pnpm install` and prefix commands with `pnpm exec` (e.g. `pnpm exec vp dev`), as CI does.

## Scripts

| Command        | Description                                 |
| -------------- | ------------------------------------------- |
| `vp dev`       | Start the dev server                        |
| `vp check`     | Format, lint, and type check                |
| `vp run build` | Type check, build, and prerender to `dist/` |
| `vp preview`   | Serve the production build locally          |

## Build

`vp run build` runs in three steps:

1. Client build to `dist/`
2. SSR build of `src/entry-server.tsx` to `dist-server/`
3. `scripts/prerender.ts` renders the app to a string, replaces the `<!--app-->` placeholder in `dist/index.html`, and deletes `dist-server/`

The prerendered HTML lets crawlers and link previews see the full page without running JavaScript. The client then hydrates it via `src/entry-client.tsx`.

## Project layout

```text
src/
├── content/profile.ts   # Site copy: links, stats, roles
├── components/
│   ├── site/            # Page sections (Hero, Experience, Toolbox, ...)
│   └── ui/              # shadcn/ui components
├── hooks/               # useTheme
├── styles/site.css
├── entry-client.tsx     # Hydration entry
└── entry-server.tsx     # SSR entry used by prerender
scripts/prerender.ts
public/                  # CNAME, favicon
```

To update the site's text, edit `src/content/profile.ts`. SEO metadata and JSON-LD live in `index.html`.

## Deployment

`.github/workflows/deploy.yml` runs `vp check` and the build on every push and pull request. Pushes to `main` deploy `dist/` to GitHub Pages. The custom domain is set by `public/CNAME`.
