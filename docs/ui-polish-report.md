# UI polish report

A visual refinement pass over the existing site. Routes, content, data, integrations, deployment configuration and
architecture are unchanged, and no scientific fact, result or credential was edited. The problems found are listed
in [ui-polish-audit.md](ui-polish-audit.md).

## 1. Problems identified (summary)

- A mono "— LABEL" eyebrow sat above every section heading; on index pages it repeated the breadcrumb.
- Page headers had a decorative 12-column line texture.
- Section padding was oversized: the homepage was 7,100 px tall at 1440 px.
- The mono font was used for prose-like metadata (kickers, keyword and capability lists, field labels), and long lists
  wrapped raggedly.
- The homepage hero placed the affiliation in a narrow boxed card, showed three equal buttons plus six profile links,
  and left a dead gap between text and photo.
- The homepage repeated each study's full problem / contribution / outcome block.
- Publication rows repeated the year under the year heading.
- Smaller issues:
  - The case-study icon was stranded at the far right.
  - The About page had no portrait.
  - The Notes date and topic wrapped awkwardly.
  - The Research detail table of contents listed figures last although they render first.
  - The dark-theme teal was neon.

## 2. Typography

- **Families:** the existing pairing is kept: Source Serif 4 for ideas and headings, Inter for interface and body,
  IBM Plex Mono for data. It rendered well, so there was no reason to change it.
- **Mono is restricted to technical data:** dates, years, venue codes, figure numbers, breadcrumbs and status.
  Kickers, keyword and capability lists and entry field labels ("Role", "Problem", …) now use Inter, set in
  sentence case instead of tracked uppercase.
- **Scale:**
  - `--step--1` was raised from 13 px to 14 px, so secondary copy is no longer undersized.
  - `--step-4` tops out at 52 px.
  - The hero name tops out at 68 px.
  - `h1` line-height is 1.1 and `h2` is 1.2.
- **Line lengths:** page-header ledes are capped at 58ch and the hero introduction at 56ch.
- **Line breaks:** titles use `text-wrap: balance` and paragraphs use `pretty`. Study and theme titles use `pretty`
  instead of a hard 34ch cap, which had caused uneven early breaks.
- **Numerals:** a `.num` utility gives tabular numerals, used for study years, publication dates and note dates. The
  evidence figures already used them.

## 3. Layout and alignment

- **Homepage hero:** reorganised into the intended reading order:
  1. role kicker
  2. name
  3. focus areas (Inter, no longer mono)
  4. introduction (serif)
  5. affiliation block, separated by a hairline
  6. two actions (primary and secondary)
  7. a quiet row of profile links, with the CV first
- **Hero portrait:** a 300 px figure aligned to the top of the text column, with no boxed card. On tablets and phones
  a 112 px portrait sits above the name.
- **Homepage studies:** a two-column digest (domain, title, outcome, link) instead of four full-width triptychs. The
  full detail remains on `/research/`.
- **Homepage publications:** the intro column is sticky beside the list, so it no longer leaves an empty column.
- **Collaboration block:** a 7/12 + 4/12 split with the actions vertically centred and the title held to two lines.
- **Engineering index:** two columns instead of three identical columns. Each project shows category and status on
  one line and role as a single line, which removes the cramped two-column fact grid where "In production · SaaS"
  wrapped.
- **Case studies:** the app icon sits above the title, in a new `lead` slot of `PageHeader`.
- **About:** the existing portrait now heads the "at a glance" sidebar.
- **Publications library:**
  - Entries show the month under the year heading instead of repeating the year.
  - Resource links (DOI, Publisher page, PDF, Code) and the Summary and BibTeX disclosures share one action row,
    with links first and a hairline between the two groups.
- **Notes:** the date (mono) and topic (Inter) stack in the meta column instead of wrapping mid-phrase.
- **Research detail:** "Figures" moves to the top of "On this page", matching the rendered order.

## 4. Spacing and design system

- **New tokens:** `--section-y` (`clamp(2.75rem, 5vw, 4.5rem)`, down from up to 88 px) and `--dur` (180 ms) for
  transitions.
- **Page headers:** padding reduced to 28–48 px top and 32–48 px bottom, with a plain background.
- **Eyebrows:**
  - The `.eyebrow` class is now a quiet Inter kicker in the science colour, with no rule and no uppercase.
  - Eyebrows remain only where they add information: case-study category, publication type and year, research
    domain, CV, and 404.
  - They were removed from homepage sections, from section headings on About, Research and Publications, and from
    index page headers where they repeated the breadcrumb.
- **Keyword lists:** separators are small centred dots drawn with CSS, not text glyphs, so screen readers no longer
  announce "·".
- **Docs:** [design-system.md](design-system.md) is updated to match.

**Page heights at 1440 px:**

| Page | Before | After |
| --- | ---: | ---: |
| Homepage | 7,100 px | 5,988 px |
| Publications | 2,444 px | 2,225 px |
| About | 5,268 px | 5,024 px |
| Homepage at 390 px | 12,414 px | 10,948 px |

The Engineering index grew from 2,762 to 3,069 px because two columns replace three; it reads better in exchange.

## 5. Page-specific enhancements

| Page | Change |
| --- | --- |
| Home | Hero recomposed; section eyebrows removed; studies digest in two columns; directions' "Pursued in" links set in Inter, muted, with subtle underlines; sticky publications intro; balanced collaboration block |
| Research | Statement, themes and studies headings without redundant kickers; mobile theme numbers above titles (previous pass) |
| Research detail | Table of contents order matches the page; field labels in Inter |
| Publications | Month under the year heading; single action row; "Reviewing" heading renamed "Academic service" (label text only) |
| Engineering | Two-column grid; project kicker line with status; one-line role |
| Case study | Icon above title; sidebar lists in Inter wrap cleanly |
| About | Portrait in sidebar; redundant section kickers removed |
| Notes | Date and topic meta column |
| All inner pages | Plain, tighter page header |

## 6. Responsive

The previous pass covered phones, landscape phones, tablets, tap targets, BibTeX wrapping and the scrolling menu, and
those fixes stand. In this pass:

- The hero portrait moves above the name below 900 px.
- The studies and engineering grids collapse to one column below 800 px and 700 px respectively.
- The sticky publications intro becomes static below 900 px.

**Re-audit:** 25 routes on 320, 360, 390 and 430 px phones, a 740 × 360 landscape phone, and 768 and 1024 px tablets.
The results were 0 overflow, 0 inner horizontal scrollers, 0 text under 12 px and 0 non-inline tap targets under
24 px.

## 7. Light and dark mode

- **Dark teal:** `--science` in dark changed from `#2dd4bf` to `#4cc3ae`, a calmer teal. It now sits beside the blue
  accent instead of competing with it, at 8.7:1 on the background and 8.2:1 on surfaces.
- **Portraits in dark:** dimmed slightly (`brightness(0.9)`) so the photograph does not glow.
- **Light theme contrast:** unchanged and still ≥ 5.2:1 for science and muted text.
- **Checks:** both themes were checked on the homepage, Notes, Engineering and Research detail pages.

## 8. Before and after

Local only and ignored by git:

| Folder | Contents |
| --- | --- |
| `qa/baseline/` | 22 screenshots before this pass |
| `qa/screenshots/` | The same 22 views after, from `npm run qa` |
| `qa/compare/` | Side-by-side crops (before left, after right) of the homepage (light and dark), Publications, Engineering index, About, Research detail and the mobile homepage |

## 9. Files modified

- **Styles:** `src/styles/global.css`
- **Components:**
  - `src/components/layout/PageHeader.astro`
  - `src/components/research/ResearchEntry.astro`
  - `src/components/publications/PublicationEntry.astro`
  - `src/components/engineering/ProjectEntry.astro`
- **Pages:**
  - `src/pages/index.astro`
  - `src/pages/about.astro`
  - `src/pages/contact.astro`
  - `src/pages/lab/index.astro`
  - `src/pages/notes/index.astro`
  - `src/pages/research/index.astro`
  - `src/pages/research/[slug].astro`
  - `src/pages/publications/index.astro`
  - `src/pages/engineering/index.astro`
  - `src/pages/engineering/[slug].astro`
- **Docs:**
  - `docs/ui-polish-audit.md` (new)
  - `docs/ui-polish-report.md` (new)
  - `docs/design-system.md`
- **Other:** `.gitignore` (ignores `qa/baseline` and `qa/compare`)

## 10. Build and test results

| Check | Result |
| --- | --- |
| `npm run check` | 0 errors, 0 warnings |
| `npm run build` | 26 pages |
| `npm run check:links` | 748 internal references, 0 broken |
| `npm run qa` | 25 routes × 6 widths: 0 overflow, 0 console errors, 0 failed requests; 8/8 interactions passed, including filters, BibTeX copy, theme persistence, mobile menu and legacy redirects |
| Device audit | As in section 6 |

## 11. Self-assessment and remaining weaknesses

These scores are judgement, not measurement.

| Criterion | Score | Reasoning |
| --- | ---: | --- |
| First impression | 8.5 | The hero reads as an academic profile with a clear order. The evidence strip still drops below the fold at 1440 × 900. |
| Typography | 8.5 | The scale is consistent and mono is disciplined. Serif headings at weight 500–600 could use one more optical check at very large sizes. |
| Layout composition | 8 | Fewer identical sections. The homepage still alternates many full-width bands. |
| Text alignment | 8.5 | Shared grid edges hold throughout. A publication without a month shows only a status in its date column. |
| Visual hierarchy | 8.5 | Titles lead; metadata recedes. |
| Spacing consistency | 8.5 | Tokens are used throughout. Some component-local gaps remain hand-tuned. |
| Colour harmony | 8.5 | Two accents with distinct roles; dark teal calmed. |
| Professional appearance | 8.5 | |
| Scientific credibility | 8.5 | Figures are honest and labelled. The site has no real screenshots of the apps. |
| Component consistency | 8.5 | |
| Mobile experience | 8.5 | Audited at seven sizes in emulation, not on physical devices. |
| Dark mode | 8.5 | |
| Overall polish | 8.5 | |

**Recommendations:**

- **App screenshots:** real screenshots of Hazri, MaxRyd and HistoAI would make the Engineering pages far more
  compelling. Icons are the only imagery today; none were invented.
- **Evidence strip:** it could move into the hero at wide viewports so the credentials appear above the fold.
- **Physical devices:** check on real devices, especially iOS Safari and its dynamic toolbar with the sticky header.
- **Font loading:** the serif and sans are variable fonts loaded through Fontsource. Subsetting them to Latin plus
  Devanagari (one note title is in Hindi) would trim the payload.
