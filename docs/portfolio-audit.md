# Portfolio audit (before redesign)

Audit date: 11 December 2026. Scope: the repository at commit `4de92ab` plus uncommitted edits to `index.html`,
the live site at https://mrcodeyogi.in, the CV PDF, the blog and the linked GitHub profile.

## 1. Repository and stack

| Item | Finding |
| --- | --- |
| Files | `index.html` (1,279 lines, all HTML/CSS/JS inline), `gaurav.png`, `gaurav-440.webp`, `Gaurav_Kumar_Resume.pdf`, `CNAME` |
| Framework | None. A single static page with a tab script; no build step, no dependencies |
| Hosting | GitHub Pages from the branch root; custom domain `mrcodeyogi.in` via `CNAME` |
| Git state | Branch `main`, clean at start except uncommitted portfolio edits made earlier in this session (mobile-apps section) and a deleted `new.html` (deleted outside this work; left untouched) |
| Empty folder | `assets/` (empty, untracked; left untouched) |

## 2. Information architecture

- One page with seven "tabs" (Home, About, Research, Publications, Projects, Teaching, CV) toggled by JavaScript
  and hash URLs (`#research`, `#publications`, …). Only one tab was visible at a time, so search engines saw
  everything on one URL, and visitors could not link to an individual project or paper.
- Research, publications, projects and CV repeated the same facts in different wording (for example, SemEval
  appeared in the banner, the announcement strip, research stats, the timeline, publications, projects and CV).
- There were no detail pages for papers or projects, and no way to cite a paper.

## 3. Content accuracy problems found

| Problem | Evidence |
| --- | --- |
| SemEval paper shown as "Publication in Progress" | It is published: ACL Anthology `2026.semeval-1.271`, DOI `10.18653/v1/2026.semeval-1.271`, July 2026 |
| SemEval author list shown as "Gaurav Kumar et al." | Seven authors; Gaurav is fifth |
| AI Tongue Diagnosis shown as "Publication in Progress" | The CV states it is published as a Springer book chapter (2026), pp. 14–25 |
| SWBI shown as "Accepted" | The CV states it was presented at MBCC 2026 (3–7 June), proceedings forthcoming |
| Canonical and Open Graph URLs pointed to `mrcodeyogi.site` | The domain in `CNAME` is `mrcodeyogi.in` |
| Google Scholar links went to `https://scholar.google.com` (the home page) | No profile URL exists in the repo or CV |
| CV PDF links GitHub `Coding-with-Gaurav` | That account returns 404; the site uses `Mr-Code-Yogi`, which exists |
| Statistics such as "2 JRF positions" and "5+ research projects" | Counts rather than evidence; removed in favour of verifiable highlights |
| "Clinical & Health AI" interest cited AB PM-JAY | The project is not in the CV and its card had been removed at the owner's request |

## 4. Design and UX

- Ivory/indigo palette with EB Garamond and DM Sans: pleasant but generic "academic template" feel.
- Many rounded cards, emoji badges (🏆) and icon glyphs (⬡ ◈ ⊛) carried no information.
- Inline styles were used throughout, so spacing and colours were inconsistent.
- Dark mode existed but some colours (for example the hard-coded `#16a34a`) ignored the theme.

## 5. Accessibility

Good: skip link, visible focus, semantic headings. Problems: the tab pattern used `role="tab"` on links that
navigated by hash, which confused the tab and link semantics; `aria-hidden` panels still held focusable
elements; some text (`--warm-gray` on ivory) was close to the 4.5:1 contrast threshold.

## 6. SEO

One URL for all content, wrong canonical domain, `Person` JSON-LD only, no sitemap, no robots.txt, no
per-paper metadata, no citation tags.

## 7. Performance

Small and fast (single HTML file, one WebP photo), but it loaded three Google Fonts families with many weights
from a third-party origin, and inline CSS was repeated across sections.

## 8. External sources checked

- ACL Anthology record for the SemEval paper (metadata and BibTeX verified).
- Springer chapter: not reachable without sign-in; details rely on the CV.
- Blog `blog.mrcodeyogi.in`: 11 articles, RSS at `/rss.xml`.
- GitHub `Mr-Code-Yogi`: exists (48 public repositories, no pinned research repos).
- Play Store listings for Hazri, MaxRyd, MARCS, Summit Sphare and CONE (icons and names verified).
- `wsdm.co.in` (World Summit on Disaster Management 2026 details).
