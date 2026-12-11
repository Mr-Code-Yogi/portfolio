# Content requiring your review

Items that are missing, inconsistent or unverifiable. Nothing below was invented; where information was
missing, the site shows less rather than guessing.

## High priority

1. **Springer chapter (AI Tongue Diagnosis):** resolved. The chapter URL, DOI and full ordered author list
   have been verified against Springer and added to `src/content/publications/ai-tongue-diagnosis.md`.
2. **SWBI (MBCC 2026):** confirm the author list and send the proceedings link when published. File:
   `src/content/publications/spiritual-wellbeing-index.md`.
3. **Google Scholar:** the old site linked to the Scholar home page, not a profile. The link has been removed.
   Send your profile URL to add it to `profileLinks` in `src/data/profile.ts`.
4. **GitHub handle in the CV PDF:** the PDF links `github.com/Coding-with-Gaurav`, which returns 404. The site
   uses `github.com/Mr-Code-Yogi`. Update the PDF.
5. **CV PDF is behind the site:** it does not list Hazri, MaxRyd, MARCS, Summit Sphare or CONE. Add them so the PDF
   and the HTML CV agree. It also does not list the NLLP 2026 paper.
6. **ChildSafeAds (NLLP 2026): your contribution.** The paper does not say who built which component, so the
   study page says only "Co-author of Team AI-Monitors' shared-task system and its system-description paper
   (fourth of five authors)". Tell me what you built (for example the QLoRA model, the validation protocol or the
   rules) to make it specific. File: `src/content/research/child-safe-ads.md`.
7. **Co-author name spelling differs between the two ACL records:** SemEval lists "Pragyanand Saho" and NLLP
   lists "Pragyananda Sahoo" (the NLLP BibTeX also lowercases "sahoo" and "joshi"). The site copies each record
   as published. If the Anthology entries are corrected, update both publication files.

## Engineering details

6. **Roles for the Ved Trust Foundation apps** (Hazri, Summit Sphare, CONE are shown as "Android & iOS
   developer"; MARCS as "Mobile application developer"). Confirm your exact role and your relationship with Ved
   Trust Foundation (employer, client, partner). None of these apps appears under Experience, because no
   employment details were given.
7. **MaxRyd:** confirm the period, the organisation you work for or with, and whether there is an iOS app. The
   site shows Android plus a web admin.
8. **MARCS platforms:** shown as Android only. Add iOS if it is available there.
9. **Technology stacks for Hazri, MARCS, Summit Sphare and CONE** are not listed, because none were given (for
   example Flutter, backend, face-recognition model or library).
10. **CONE and Summit Sphare descriptions are minimal.** Send one or two sentences on what each app does and its
    key features.
11. **Upgrid integration (MaxRyd):** described as "working on". Change it to "built" if you built it.
12. **Screenshots:** no project screenshots exist in the repository. Add real screenshots (with any personal data
    removed) to `public/images/screenshots/`.
13. **Ayur Scan / HistoAI wording:** the CV says "built" in its Projects section but "contributed to" under
    Experience. The site uses "built" for the specific parts listed in the Projects section and marks both as
    team projects. Confirm.

## Identity and privacy

14. **Phone number** (on the old site and the CV) is not published on the new site, to reduce spam and personal
    data exposure. Add it back in `src/pages/contact.astro` if you want it public.
15. **Lab name:** the CV uses both "Center for Artificial Intelligence & Research (IAI)" and "CAIR Lab". The site
    uses "Center for Artificial Intelligence & Research" in positions and "CAIR Lab" in project contexts.
    Confirm the preferred form.
16. **Research statement and biography** (`/research/`, `/about/`) are written in your voice from verified facts.
    Please read them and adjust the tone.

## Undated items

17. The 24-hour hackathon win and the Greenovation Ideathon have no year in the CV, so they are shown without a
    date. Add the years in `src/data/record.ts`.
18. The MBCC 2025 presentation and the Springer chapter have years but no months, so they are placed by year in
    the homepage timeline.

## Removed content (for the record)

- Contactless Fingerprint Matching, Astrowala.world (project card) and AB PM-JAY Auto-Adjudication were removed
  from projects at your request earlier in this session. Astrowala.world remains as a line under your SRHU
  position because it is in the CV PDF; tell me if it should go there too.
- Old statistic tiles ("2 JRF positions", "5+ research projects", "2 IIT Mandi papers") were replaced by
  evidence-based highlights.
