# Redesign implementation report

Date: 11 December 2026. Nothing has been committed, pushed or deployed.

## 1. Summary

The single-page portfolio has been rebuilt as a static Astro 5 site with 24 generated pages, typed content
collections, an editorial research-first design system with complete light and dark themes, publication
citation tools, research and engineering case-study templates, Lab infrastructure, technical SEO and an
automated QA pipeline. All content was migrated from the old site and checked against the CV PDF, the ACL
Anthology record and the owner's statements. Status errors on the old site were corrected (see
`portfolio-audit.md` §3).

## 2. Completed

| Area | Result |
| --- | --- |
| Audit and planning | `portfolio-audit.md`, `content-inventory.md`, `redesign-plan.md` |
| Design system | Tokens, typography, layout and components (`design-system.md`, `src/styles/global.css`) |
| Themes | Light (primary) and dark; follows the system preference; the visitor's choice persists; no flash on load |
| Routes | `/`, `/research/` (+4 studies), `/publications/` (+4), `/engineering/` (+8), `/lab/` (+ template), `/notes/`, `/about/`, `/cv/`, `/contact/`, `/404` |
| Content model | Zod schemas with cross-references between publications, research, engineering and experiments (`src/content.config.ts`) |
| Publications | List by year; search, year, area and type filters; expandable summaries; copyable BibTeX; DOI, publisher and PDF links only where they exist; author highlighting |
| Scientific components | Numbered, captioned figures labelled conceptual or reported results; accessible layered diagrams; a bar chart built on a semantic table (real SemEval figures only) |
| Engineering | Index grouped into production and research systems; case studies with role, status, stack, capabilities, links and diagrams; team projects flagged |
| Lab | Schema, index and detail template; hidden from navigation, `noindex` and kept out of the sitemap until the first record exists |
| Notes | Blog articles fetched from RSS at build time, with a committed snapshot as fallback; linked to their canonical blog URLs |
| CV | HTML CV generated from the same data as the rest of the site; print stylesheet; PDF download |
| SEO | Unique titles and descriptions, canonical `https://mrcodeyogi.in/…`, Open Graph and Twitter tags, `sitemap-index.xml`, `robots.txt`, JSON-LD (`Person`, `ProfilePage`, `ScholarlyArticle`, `SoftwareApplication`, `CreativeWork`, `BreadcrumbList`, `ContactPage`), Highwire `citation_*` tags for the verified published paper |
| Accessibility | Skip link, semantic landmarks and headings, visible focus, keyboard-operable menu (Escape closes it), `aria-current`, labelled filters with a live result count, native `<details>` disclosures, tables for tabular data, text alternatives for figures, reduced-motion support, all colour pairs ≥ 5.0:1 |
| Performance | No framework runtime and no external JS bundle (small scripts are inlined); 36 KB CSS across 3 files; self-hosted fonts loaded by unicode range; app icons self-hosted at 192 px |
| Backward compatibility | Old anchors `/#research`, `/#publications`, `/#projects`, `/#teaching`, `/#cv`, `/#about` redirect to the new pages; the photo and CV PDF keep their URLs |
| Deployment | GitHub Actions workflow (`.github/workflows/deploy.yml`): install, type check, build, link check, deploy to Pages |
| Docs | `content-management.md` (how to add content), `content-review-required.md`, `README.md` |

## 3. Verified results (commands actually run)

| Check | Command | Result |
| --- | --- | --- |
| Type and content-schema check | `npm run check` | 0 errors, 0 warnings, 0 hints (41 files) |
| Production build | `npm run build` | 26 pages built |
| Internal links and anchors | `npm run check:links` | 746 references, 0 broken |
| Responsive overflow | `npm run qa` | 25 routes × 6 widths (360, 390, 768, 1024, 1440, 1920): 0 overflow |
| Console errors / failed requests | `npm run qa` | 0 / 0 |
| Touch and small screens | Device audit script (25 routes on 320, 360, 390 and 430 px phones, a 740×360 landscape phone, and 768 and 1024 px tablets) | 0 overflow; 0 inner horizontal scrollers; no text under 12 px; every non-inline tap target ≥ 24 px (most 44 px). Fixed: BibTeX now wraps instead of scrolling; the mobile menu scrolls on landscape phones; the email address breaks only at the @ sign; full-width buttons on phones; compact figures strip; theme numbers above titles; diagram nodes fill the row; CV citation spacing; tablet figures-strip alignment |
| Interactions | `npm run qa` | 8/8 passed: theme toggle and persistence, system dark preference, publication search and filters with empty state, BibTeX copy to clipboard, legacy anchor redirect, legacy asset URLs, mobile menu with Escape, skip link |
| Colour contrast | Node script over tokens | Minimum 5.00:1 (light), 6.74:1 (dark) |
| Visual review | 19 full-page screenshots plus mobile viewport captures | Reviewed; fixed: unit spacing in the chart, citation punctuation, header rule strength, oversized long titles, footer gap, mobile filter density and keyword separators |

**Not run:** Lighthouse and Core Web Vitals. No Lighthouse CLI is installed, and no field data exists before
deployment. The targets (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, scores ≥ 95) are expected to be achievable
given a fully static site, no JS bundle, an explicitly sized hero image and self-hosted fonts, but they have
**not been measured**. Run Lighthouse on the deployed URL to confirm. Screen-reader testing with NVDA or
VoiceOver was not performed.

## 4. Architectural decisions

1. **Astro 5 static site** instead of a single HTML file: required for routes, typed content and per-page
   metadata. Astro 5 rather than 6/7 because the local Node is 20.19 (Astro 6+ needs Node 22).
2. **`@astrojs/language-server` pinned to 2.16.16** via `overrides`: newer versions target the Astro 6 compiler
   and crash `astro check` under Astro 5. Remove the override when upgrading Astro.
3. **Plain CSS with tokens**, no Tailwind.
4. **No KaTeX, Mermaid, D3 or Cytoscape**: no current content needs them. Diagrams are accessible HTML.
5. **Lab gated on content**: it appears automatically when the first experiment file is added.
6. **Notes link out**: the blog stays canonical, avoiding duplicate-content problems.
7. **Phone number not published**: privacy by default (reversible).
8. **The old page is kept at `legacy/index.html`** (not served) for reference.

## 5. Files changed

- **Added:** `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `README.md`,
  `.github/workflows/deploy.yml`, `src/**` (content, data, components, layouts, pages, styles, lib),
  `scripts/check-links.mjs`, `scripts/qa.mjs`, `docs/*.md`, `public/favicon.svg`, `public/robots.txt`,
  `public/images/apps/*`.
- **Moved:** `CNAME`, `gaurav.png`, `gaurav-440.webp`, `Gaurav_Kumar_Resume.pdf` → `public/` (same URLs);
  `index.html` → `legacy/index.html`.
- **Untouched:** `new.html` (already deleted before this work, outside it), the empty `assets/` folder.
- **Ignored (not for commit):** `node_modules/`, `dist/`, `.astro/`, `qa/screenshots/`, `qa/report.json`.

## 6. Decisions requiring your approval

1. **Deployment switch (required before pushing).** In GitHub → repository Settings → Pages, set *Source* to
   **GitHub Actions**. If you push without this, Pages will keep serving the branch root, which no longer has an
   `index.html`, and the site will go down.
2. **Committing and pushing.** Not done, as instructed. When ready: review `git status`, then commit and push
   `main`. The workflow deploys automatically.
3. **Content review.** Work through `docs/content-review-required.md`, especially the Springer author list and
   DOI, the Google Scholar URL, your roles on the Ved Trust Foundation apps and MaxRyd, and updating the PDF CV.

## 7. Remaining work and limitations

- No real project screenshots exist yet; case studies use app icons and labelled conceptual diagrams.
- CONE and Summit Sphare descriptions are minimal pending details.
- Lab has no records; the infrastructure is ready.
- Lighthouse and assistive-technology testing remain to be done after deployment.
- `npm audit` reports advisories in transitive development dependencies (from the npm install output). They
  do not affect the static output; review them with `npm audit` before upgrading.

## 8. Local development and deployment

```sh
npm install
npm run dev            # http://localhost:4321
npm test               # check + build + link check
npm run qa             # browser QA (needs Chrome or Edge)
```

Deployment: switch the Pages source to GitHub Actions (once), then push to `main`.
