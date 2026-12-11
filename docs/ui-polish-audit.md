# UI polish audit

Baseline: the built site, inspected in Chrome at 360, 390, 768, 1024, 1280 and 1440 px in light and dark themes.
Baseline screenshots are in `qa/baseline/`, captured from `npm run qa` before any change in this pass.

The structure, content and colour contrast were already sound. The weaknesses are compositional: repetition,
too much vertical air, uniform section treatments and some template-like signals.

## Global

| # | Problem | Where | Effect |
| --- | --- | --- | --- |
| G1 | A mono "— LABEL" eyebrow sits above every section heading, and on index pages it repeats the breadcrumb ("Home / Publications" → "PUBLICATIONS" → "Publication library") | Home (8 sections), all page headers | Template-like signal; adds noise above each title |
| G2 | Page headers draw a 12-column grid of vertical lines as a background | Every inner page | Decorative, "generated" feel; competes with the title |
| G3 | Section padding reaches 88 px top and bottom, and page headers 72 px; the homepage is 7,100 px tall at 1440 px | All pages | Sparse rhythm; content feels thin and long |
| G4 | The mono font is used for category kickers, keyword and capability lists, dates and labels | Studies, projects, case sidebars, notes | Overuse dilutes mono's meaning as "technical data"; long lists wrap with dangling separators |
| G5 | Dark-theme teal (`#2dd4bf`) is saturated next to the softer blue accent | Eyebrows, status dots, figure labels, diagram rules | Slightly neon; two competing accents |
| G6 | Page-header ledes run to about 80 characters per line at 20 px | Research, Publications, Notes | Long lines at display size |

## Homepage

| # | Problem |
| --- | --- |
| H1 | Hero reading order: the institution appears only in a narrow side card, where "Junior Research Fellow" breaks over two lines. The photo card is boxed like a widget. |
| H2 | Three equal-weight buttons plus six profile links (two "ACL Anthology paper" variants) compete for attention. |
| H3 | Large empty gap between the hero text (ends around 820 px) and the card (starts at 1080 px). |
| H4 | "Studies and their outcomes" repeats the full problem / contribution / outcome triptych from the Research page for all four studies (about 1,500 px). The outcome column is mostly empty and titles are balanced to about 420 px, leaving large voids. |
| H5 | Publication rows repeat "2026" in the left column of every entry. |
| H6 | The collaboration title is balanced into three short lines while its lede runs wide; the actions sit at the bottom right, leaving the top right empty. |
| H7 | Evidence figures use proportional numerals; their labels are long. |

## Inner pages

| # | Problem | Page |
| --- | --- | --- |
| P1 | Case-study icon floats at the far right of the header, detached from the title | Engineering case studies |
| P2 | Case sidebar capability and technology lists in mono wrap into ragged columns with dangling "·" separators | Engineering case studies |
| P3 | The About header shows only "Biography" in a tall band; the page has no portrait although one exists | About |
| P4 | Publication list: the year heading "2026" is followed by "2026" again in each entry | Publications |
| P5 | Notes: mono date plus category wraps awkwardly ("Software / architecture") in a narrow column | Notes |
| P6 | Research study: "On this page" lists Figures last, but figures render first, above "Research problem" | Research detail |
| P7 | Theme "Pursued in" links are mono, underlined and blue: visually loud for secondary navigation | Home, Research |

## Already good (keep)

- Type pairing: Source Serif 4 (headings) and Inter (body/UI), with IBM Plex Mono for data. It renders well and stays.
- Colour contrast is ≥ 5:1 for every text pair in both themes; the editorial ruled-list idiom is used instead of cards.
- Scientific figures (semantic bar chart and layered diagram) are honest and readable.
- Responsive behaviour: no overflow from 320 to 1920 px, and tap targets were fixed in the previous pass.
