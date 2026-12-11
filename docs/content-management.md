# Managing content

All content is validated against the schemas in `src/content.config.ts`. `npm run check` reports a missing
field, a wrong type, or a reference to an entry that does not exist. Only add facts you can verify; leave
optional fields out rather than filling them with placeholders.

## Add a publication

Create `src/content/publications/<slug>.md`. The file name becomes the URL `/publications/<slug>/`.

```yaml
---
title: 'Exact published title'
authors: ['First Author', 'Gaurav Kumar', 'Last Author']   # exact order; "Gaurav Kumar" is highlighted
authorListComplete: true          # set false if you only know some authors (renders "et al.")
year: 2027
month: 3                          # optional
type: conference-paper            # conference-paper | workshop-paper | book-chapter | journal-article | conference-presentation
status: published                 # published | accepted | presented | submitted | preprint | in-preparation
statusNote: 'Optional clarification shown under the citation'
venue: 'Full venue name'
venueShort: 'Short label · Publisher'
publisher: 'Publisher'            # optional
pages: '1–10'                     # optional
doi: '10.xxxx/xxxxx'              # optional; never invent
url: 'https://…'                  # optional official page
pdf: 'https://…'                  # optional
code: 'https://…'                 # optional; also dataset, slides,
bibtex: |-                        # optional; paste the publisher's BibTeX verbatim
  @inproceedings{…}
summary: >-
  Plain-language summary written for the site (shown as "Summary", not as the official abstract).
areas: ['NLP']                    # used by the publication filters
research: narrative-similarity    # optional link to a study in src/content/research
engineering: ['histoai']          # optional links to engineering entries
featured: true                    # show on the homepage
order: 1
---
```

Citation meta tags (`citation_*`) and full `ScholarlyArticle` authors are emitted only when `status:
published` and `authorListComplete: true`.

## Add a research study

Create `src/content/research/<slug>.md` with the front-matter fields `title`, `domain`, `theme` (an `id` from
`src/data/research-areas.ts`), `year`, `status`, `statusLabel`, `problem` and `contribution`, plus optional
`outcome`, `collaborators`, `affiliation`, `publications`, `engineering`, `figures` and `keywords`. Write the
body in Markdown with `##` sections; include only sections you can support (problem, approach, results,
findings, limitations, contribution…). A table of contents appears automatically when there are three or more
sections.

### Figures

```yaml
figures:
  - title: 'Pipeline'
    kind: conceptual            # conceptual | data
    caption: 'What the reader should take from it.'
    layers:                     # for diagrams: stages from top to bottom
      - label: 'Input'          # optional row label
        nodes:
          - label: 'Documents'
            detail: 'PDF'       # optional
  - title: 'Result'
    kind: data                  # only with reported, real numbers
    caption: '…'
    unit: '%'
    max: 100
    source: 'Author et al., Venue (identifier)'
    bars:
      - { label: 'Our system', value: 75 }
      - { label: 'Human ceiling', value: 78 }
```

## Add an engineering project

Create `src/content/engineering/<slug>.md` with `title`, `tagline`, `summary`, `category` (`ai-system`,
`research-infrastructure`, `mobile-application`, `full-stack-platform`), `role`, `status` (`production`,
`research-prototype`, `research-tool`, `completed`) and `statusLabel`. Optional fields: `organisation`,
`period`, `platforms`, `stack`, `capabilities`, `icon` (a file in `public/images/`), `links`, `research`,
`figures`, `team`, `featured` and `order`. Set `team: true` for collaborative work and describe your own
contribution in a `## My contribution` section. Do not include confidential details, credentials or internal
infrastructure.

Screenshots: put real screenshots in `public/images/screenshots/<slug>/` and reference them from the Markdown
body (`![Alt text](/images/screenshots/<slug>/home.png)`).

## Add a lab experiment

Create `src/content/experiments/<slug>.md`:

```yaml
---
id: 'EXP-2027-01'
title: 'Short descriptive title'
question: 'The research question'
hypothesis: 'Optional'
date: 2027-01-15
status: completed               # completed | running | abandoned
dataset: 'Name and licence'
metrics: ['Accuracy', 'Macro-F1']
code: 'https://github.com/…'
research: narrative-similarity  # optional
---
## Setup
## Results
## Observations
## Limitations
## Reproducing
```

The first experiment file automatically adds **Lab** to the navigation and footer, makes `/lab/` indexable
and adds it to the sitemap.

## Update profile, career and activity

| What | File |
| --- | --- |
| Name, designation, intro, email, profile links | `src/data/profile.ts` |
| Positions, education, teaching | `src/data/career.ts` |
| Conferences, awards, service, certifications, skills, homepage timeline | `src/data/record.ts` |
| Research themes and their questions | `src/data/research-areas.ts` |
| Blog fallback snapshot and homepage notes | `src/data/notes-snapshot.ts` |
| CV PDF | Replace `public/Gaurav_Kumar_Resume.pdf` (keep the file name) |

When the PDF CV changes, update the data files so that the HTML CV (`/cv/`) and the PDF agree.
