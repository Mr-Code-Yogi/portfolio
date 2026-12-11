# Redesign plan and architectural decisions

## Goals

Present Gaurav Kumar as an AI researcher and research engineer, with research and engineering given balanced
weight, every claim traceable to a source, and a structure that grows as new papers and projects arrive.

## Decision 1: migrate from a single HTML file to Astro 5 (static output)

**Why migrate.** The brief requires separate routes (`/research/[slug]`, `/publications/[slug]`, …), typed
content with relationships, structured data per page and no repeated hard-coded content. A single hand-written
HTML file cannot meet this without duplicating content across many files.

**Why Astro.** It generates plain static HTML (GitHub Pages compatible) and ships no client JavaScript unless a
component asks for it. Content collections with Zod schemas give typed, validated content, and `reference()`
handles links between papers, studies and projects. A Next.js static export would add a React runtime that
this site does not need.

**Why Astro 5, not 6/7.** Astro 6+ requires Node 22.12+, while the local machine runs Node 20.19. Astro 5.18
supports both; CI uses Node 22. `@astrojs/language-server` is pinned to 2.16.16 through `overrides` because
2.17+ targets the Astro 6 compiler.

**Implications.**
- GitHub Pages must switch from "deploy from branch" to "GitHub Actions" (one setting).
- The old `index.html` moved to `legacy/` and is no longer served. **If the repository is pushed without changing
  the Pages source, the live site will break** (branch root has no `index.html`).
- `CNAME`, the photo and the CV PDF moved to `public/` and keep their URLs.

## Decision 2: plain CSS with design tokens, no Tailwind

The site needs one coherent visual system, not utility classes. Global tokens and primitives live in
`src/styles/global.css`; component-specific rules are scoped in each `.astro` file.

## Decision 3: no heavy visualisation libraries

There are no equations, no large datasets and no graph data in the verified content. Diagrams are therefore
HTML/CSS components (`SystemDiagram`, `BarChart`): accessible as lists and tables, readable on mobile and
themed automatically. KaTeX, Mermaid, D3 and Cytoscape were deliberately **not** installed. Add them only when a
page needs them, and load them only on that page.

## Decision 4: Lab stays out of navigation until it has real records

The Lab infrastructure (schema, index, detail template) exists. With zero records, `/lab/` shows an honest
empty state, is `noindex`, is excluded from the sitemap and is hidden from navigation. Adding the first Markdown
file to `src/content/experiments/` turns all of this on automatically.

## Decision 5: notes link to the blog, not copy it

The blog remains the canonical home of articles (no duplicate content). `/notes/` lists them, fetched from RSS
at build time with a committed snapshot as fallback.

## Sitemap

```
/                         Home
/research/                Research agenda, themes, studies
/research/[slug]          Study (3)
/publications/            Library with search and filters
/publications/[slug]      Publication with citation tools (3)
/engineering/             Engineering index (production / research systems)
/engineering/[slug]       Case study (8)
/lab/ , /lab/[slug]       Lab notebook (empty, not linked)
/notes/                   Blog articles
/about/                   Biography, experience, education, teaching (#teaching), expertise
/cv/                      Printable HTML CV + PDF
/contact/                 Contact and collaboration
/404                      Not found
```

## Backward compatibility

| Old URL | New behaviour |
| --- | --- |
| `/#research`, `/#publications`, `/#projects`, `/#cv`, `/#about` | Redirect (client-side) to `/research/`, `/publications/`, `/engineering/`, `/cv/`, `/about/` |
| `/#teaching` | `/about/#teaching` |
| `/#home` | Stays on the homepage |
| `/Gaurav_Kumar_Resume.pdf`, `/gaurav.png`, `/gaurav-440.webp` | Unchanged |

## Phases followed

Audit, architecture, design system, core pages, content migration, scientific components, QA, refinement.
See `redesign-implementation-report.md` for results.
