# Content inventory

Every item on the new site, where it came from, and where it now lives. "Owner" means information the site
owner supplied in conversation on 11 December 2026.

## Identity

| Item | Source | Location |
| --- | --- | --- |
| Name, brand (Mr Code Yogi) | Old site, CV | `src/data/profile.ts` |
| Designation: Junior Research Fellow, Center for Artificial Intelligence & Research, SRHU, Dehradun, since Apr 2026 | CV | `profile.designation` |
| Positioning "AI Researcher & Research Engineer" (self-description, not a title) | Brief, old site | `profile.positioning` |
| Email `gauravkumarsony08@gmail.com` | Old site, CV | `profile.email` |
| Phone number | Old site, CV | **Not published** on the new site (privacy). See review list |
| Photo: `gaurav-320.webp`, `gaurav-440.webp` (display), `gaurav-600.jpg` (fallback and share image, 77 KB); original 6.1 MB `gaurav.png` kept only for its old URL | Repo | `public/` |
| CV PDF | Repo | `public/Gaurav_Kumar_Resume.pdf` (same URL) |
| GitHub `Mr-Code-Yogi`, LinkedIn `gaurav-kumar17`, blog | Old site, verified | `profileLinks` |

## Publications (`src/content/publications/`)

| Entry | Status shown | Source |
| --- | --- | --- |
| AI-Monitors at ChildSafeAds 2026 (NLLP 2026) | Published (Oct 2026), DOI, PDF, code, BibTeX, 5 authors | ACL Anthology, paper PDF |
| AI-Monitors at SemEval-2026 Task 4 | Published (Jul 2026), DOI, PDF, BibTeX, 7 authors | ACL Anthology |
| AI Tongue Diagnosis (Springer chapter) | Published 2026, pp. 14–25; author list incomplete | CV |
| Spiritual Well-being Index (SWBI) | Presented, MBCC 2026, proceedings forthcoming; author list incomplete | CV |

## Research studies (`src/content/research/`)

`narrative-similarity`, `child-safe-ads`, `ai-tongue-diagnosis`, `spiritual-wellbeing-index`. Each states problem,
contribution and outcome from the CV, the ACL abstracts and (for `child-safe-ads`) the paper itself. Figures are labelled "conceptual" or "reported results".

## Engineering (`src/content/engineering/`)

| Project | Source | Notes |
| --- | --- | --- |
| Hazri | Owner, Play Store | SaaS, Android + iOS, verification layers |
| MaxRyd | Owner, Play Store | Took over from a previous developer; stack Flutter, React, Next.js, Node.js, Razorpay, Upgrid |
| MARCS | Owner, Play Store | Built for SRHU, Jolly Grant |
| Summit Sphare | Owner, Play Store, wsdm.co.in | Used at WSDM 2026 |
| CONE | Play Store | Minimal description pending owner input |
| HistoAI | CV | Team project; developer lead |
| Knowledge Graph Generation | CV | Research prototype |
| Ayur Scan | CV | Research data-collection tool |

Removed at the owner's request (earlier in this session): Contactless Fingerprint Matching, Astrowala.world
LMS card and AB PM-JAY Auto-Adjudication. Astrowala.world still appears as a CV line under the SRHU position
because it is in the CV PDF.

## Career, teaching, activities (`src/data/career.ts`, `src/data/record.ts`)

Research positions (5), education (2), teaching roles (3), teaching interests (6 courses, from the old site),
activities (9), certifications (5), capability groups (7), dated updates (6). All from the CV; mobile and
platform skills were added from the owner's project stacks.

## Notes (`src/data/notes-snapshot.ts`)

11 blog articles from `blog.mrcodeyogi.in/rss.xml`. Fetched live at build time; the snapshot is the fallback.
Articles stay canonical on the blog and are linked, not copied.

## Assets

| Asset | Use |
| --- | --- |
| `public/images/apps/*.png|jpg` | Play Store icons of the owner's apps (192 px), self-hosted |
| `public/favicon.svg` | New monogram favicon |
| No project screenshots exist | None were invented; conceptual diagrams are drawn from verified descriptions |
