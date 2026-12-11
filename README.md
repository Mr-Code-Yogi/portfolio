# mrcodeyogi.in — research portfolio of Gaurav Kumar

Static site built with [Astro](https://astro.build) 5, TypeScript and plain CSS. Content lives in typed
collections and data files; pages are generated at build time with almost no client-side JavaScript.

## Local development

Requires Node.js 20.3+ (CI uses Node 22).

```sh
npm install
npm run dev        # http://localhost:4321
npm run check      # type-check .astro/.ts files and content schemas
npm run build      # static output in dist/
npm run preview    # serve dist/
npm run check:links  # verify internal links and #anchors in dist/
npm run qa         # browser QA: overflow at 6 widths, console errors, interactions, screenshots
npm test           # check + build + link check
```

`npm run qa` uses an installed Chrome or Edge (set `QA_BROWSER` to another Chromium executable if needed) and
writes screenshots to `qa/screenshots/` and results to `qa/report.json` (both git-ignored).

Set `NOTES_OFFLINE=1` to build without fetching the blog RSS feed; the committed snapshot is used instead.

## Where things live

| Path | Contents |
| --- | --- |
| `src/content/publications/` | One Markdown file per publication (metadata in front matter) |
| `src/content/research/` | Research studies (front matter + long-form body) |
| `src/content/engineering/` | Engineering case studies |
| `src/content/experiments/` | Lab records (empty until real experiments are added) |
| `src/content.config.ts` | Zod schemas for all collections |
| `src/data/` | Profile, career, teaching, activities, skills, research themes, blog snapshot |
| `src/components/` | Layout, publication, research, engineering and scientific-figure components |
| `src/pages/` | Routes |
| `public/` | Static files served as-is (CV PDF, photo, app icons, CNAME, robots.txt) |
| `docs/` | Audit, content inventory, plan, design system, content guide, review list, report |
| `legacy/index.html` | The previous single-page site, kept for reference (not served) |

See `docs/content-management.md` for how to add a publication, study, project or experiment.

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys to GitHub Pages on every push to `main`.
**Before the first push**, set the repository's Pages source to **GitHub Actions** (Settings → Pages). The
custom domain is kept by `public/CNAME`.
