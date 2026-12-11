# Design system

Editorial and research-first: hairline rules instead of card grids, serif for ideas, sans for interface, mono
for metadata and numbers. Light theme is primary; dark is complete. Tokens live in `src/styles/global.css`.

## Colour

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#f8fafc` | `#0b1120` | Page background |
| `--surface` | `#ffffff` | `#111827` | Tinted sections, figures, side panels |
| `--surface-2` | `#f1f5f9` | `#172033` | Code blocks, bar tracks |
| `--text` | `#0f172a` | `#f1f5f9` | Primary text |
| `--text-2` | `#3b4a5f` | `#cbd5e1` | Secondary text |
| `--muted` | `#5a6a80` | `#9aa8bc` | Metadata |
| `--accent` | `#1d4ed8` | `#7cb3ff` | Links, primary hover ("research accent") |
| `--science` | `#0f766e` | `#4cc3ae` | Kickers, figure numbers, status dots, rules ("scientific accent"); dark value desaturated in the UI polish pass |
| `--border` / `--border-strong` | `#e2e8f0` / `#cbd5e1` | `#263449` / `#34445e` | Hairlines |

Secondary and muted text were darkened from the suggested `#475569` / `#64748b` so that metadata stays above
5:1. Measured WCAG contrast (text on `--bg`, `--surface`, `--surface-2`):

| | Light (min) | Dark (min) |
| --- | --- | --- |
| text | 16.3 | 14.9 |
| text-2 | 8.2 | 11.0 |
| muted | 5.0 | 6.7 |
| accent | 6.1 | 7.6 |
| science | 5.0 | 8.7 |

Status colours: published/production = `--science`; presented/completed = `--accent`; other states = amber.
Status is always written as text too, never by colour alone.

## Typography

- **Source Serif 4** (variable): headings, hero introduction, research questions, summaries.
- **Inter** (variable): body, navigation, interface.
- **IBM Plex Mono** 400/500: technical data only: dates, years, figure numbers, venue codes, breadcrumbs, status.
  Kickers (`.eyebrow`), keyword and capability lists and field labels in entries are set in Inter.

All three are self-hosted through Fontsource (no third-party font requests). The fluid scale runs from
`--step--2` (0.75rem) through `--step--1` (0.875rem, secondary text) to `--step-4` (clamp 2.1–3.25rem); the hero
name uses its own clamp up to 4.25rem. Use `.num` for tabular numerals on comparable figures.

## Layout

- Container `.wrap`: max 1280px, gutter `clamp(1rem, 4vw, 2.5rem)`.
- `.grid-12`: 12-column grid that collapses to one column below 900px.
- Reading measure: 68ch (`.prose`).
- Spacing scale: 4px base (`--s-1` … `--s-9`).
- Radius 3–6px; shadows almost never used.
- Section rhythm: `.section` padding `var(--section-y)` = `clamp(2.75rem, 5vw, 4.5rem)`; transitions use `--dur` (180ms); adjacent sections separated by a hairline;
  `.section--tint` alternates the surface colour.

## Components

| Component | File | Notes |
| --- | --- | --- |
| Header + theme toggle + mobile menu | `components/layout/Header.astro` | Collapses below 960px; Escape closes; `aria-current` on the active section |
| Footer | `components/layout/Footer.astro` | |
| Page header | `components/layout/PageHeader.astro` | Breadcrumbs, optional `lead` slot (e.g. app icon), eyebrow only where it adds context (never repeating the breadcrumb), title, lede |
| Publication entry | `components/publications/PublicationEntry.astro` | Year/status column; author list with self highlighted; summary and BibTeX disclosures; resources rendered only if present |
| Research entry | `components/research/ResearchEntry.astro` | `full`: problem / contribution / outcome; `compact` (homepage): domain, title, outcome |
| Project entry | `components/engineering/ProjectEntry.astro` | Icon or monogram; category and status on one kicker line; one-line role; stack |
| Figure | `components/scientific/Figure.astro` | Numbered, captioned, labelled "Conceptual diagram" or "Reported results", optional source |
| System diagram | `components/scientific/SystemDiagram.astro` | Ordered list of layers; parallel nodes within a layer |
| Bar chart | `components/scientific/BarChart.astro` | Semantic table with proportional bars |
| Copy button | `components/ui/CopyScript.astro` | Clipboard with select-text fallback and live status |

Shared primitives in `global.css`: `.eyebrow`, `.section-head`, `.btn`, `.btn--primary`, `.label--{status}`,
`.keywords`, `.facts`, `.ruled`, `.disclosure`, `.link-arrow`, `.link-external`, `.prose`.

## Motion

Only colour transitions and a 3px arrow nudge. No scroll effects. `prefers-reduced-motion` disables
transitions and smooth scrolling.

## Avoided on purpose

Gradients, glassmorphism, particle or typing effects, skill bars, logo walls, emoji badges, stock imagery and
statistic tiles without sources.
