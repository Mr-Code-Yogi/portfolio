---
title: 'Detecting commercial content and compliance risks in child-facing YouTube videos'
shortTitle: 'Child-safe advertising (ChildSafeAds 2026)'
domain: 'Legal and regulatory NLP'
theme: 'language-understanding'
year: 2026
status: published
statusLabel: 'Published · NLLP 2026 (ACL Anthology)'
affiliation: 'School of Science & Technology, Swami Rama Himalayan University, Dehradun'
collaborators: 'Team AI-Monitors: Pragyananda Sahoo, Vishnu Tripathi, Prakhar Joshi, Gaurav Kumar, Neel Mani'
problem: >-
  Regulators who monitor influencer marketing aimed at young audiences must decide how much data to collect for
  each video, from a free transcript up to a crawled product page. The ChildSafeAds shared task asks which
  commercial type, product category and compliance-risk flags apply to a sponsored segment, and what each level
  of data access is worth.
contribution: >-
  Co-author of Team AI-Monitors' shared-task system and its system-description paper (fourth of five authors).
outcome: '0.6223 mean macro-F1 on the test set; 11th of 21 teams. Code, analyses and submitted predictions released.'
publications: ['ai-monitors-childsafeads-nllp-2026']
keywords: ['Legal NLP', 'Compliance classification', 'ModernBERT', 'QLoRA', 'Validation', 'Shared task']
featured: true
order: 2
figures:
  - title: 'System overview'
    kind: conceptual
    caption: 'The routed hybrid as described in the paper (Table 1 and Figure 1): each sub-task reads its own input level and model before a shared constraint layer.'
    layers:
      - label: 'Input levels (cumulative, by collection cost)'
        nodes:
          - label: 'L1 transcript'
            detail: 'Free'
          - label: 'L2 video metadata'
            detail: 'Includes the paid-promotion field'
          - label: 'L3 channel identity'
          - label: 'L4 crawled product page'
            detail: 'Most expensive'
      - label: 'Routed models'
        nodes:
          - label: 'Commercial type (ST1)'
            detail: 'ModernBERT-large encoder reading L1–L4'
          - label: 'Product category (ST2)'
            detail: 'Same encoder, averaged with a TF-IDF classifier'
          - label: 'Compliance flags (ST3)'
            detail: 'Transcript-only encoder; QLoRA-tuned Qwen2.5-7B-Instruct averaged in on the two disclosure flags'
      - label: 'Constraint layer'
        nodes:
          - label: 'Thresholds and four taxonomy rules'
      - label: 'Output'
        nodes:
          - label: 'Labels for each sponsored segment'
  - title: 'Compliance flags by input level'
    kind: data
    caption: 'Development-set macro-F1 on the compliance-flag sub-task (ST3) for the same encoder trained at different input levels; mean over independent runs where n > 1. The transcript alone scored highest.'
    unit: ''
    max: 1
    source: 'Sahoo et al., NLLP 2026, Table 3 (ACL Anthology 2026.nllp-1.23)'
    bars:
      - label: 'L1 transcript (n = 9)'
        value: 0.427
      - label: 'L2 + metadata (n = 1)'
        value: 0.416
      - label: 'L4 page, 1,024 tokens (n = 3)'
        value: 0.381
      - label: 'L4 page, 2,048 tokens (n = 8)'
        value: 0.396
---

## Research problem

Influencer marketing aimed at children and teenagers is subject to consumer-protection rules on disclosure,
direct appeals to buy and the promotion of foods high in fat, salt or sugar. Checking it at scale is costly, and
the data a monitor can gather comes at increasing cost: a transcript is free, while crawling the advertised
product page is not. The ChildSafeAds shared task at the Natural Legal Language Processing Workshop (NLLP@EMNLP
2026) frames monitoring as a system-design question: how much can be detected at each level of data access, and
at what cost?

Each instance is a sponsored segment from a channel likely to reach a teenage audience. Systems predict three
things: the commercial type (ST1), the product category (ST2) and a set of compliance-risk flags (ST3). Each is
scored by macro-F1, so rare classes weigh as much as frequent ones.

## Approach

The AI-Monitors system routes each sub-task to the input level and model type that served it best:

- **Commercial type and product category.** A fine-tuned ModernBERT-large encoder reads all four input levels.
  For product category its predictions are averaged with a TF-IDF classifier over the page, URL, title and
  transcript.
- **Compliance flags.** A second encoder reads only the transcript. On the two disclosure flags it is averaged
  with a QLoRA-tuned Qwen2.5-7B-Instruct that also reads the video metadata.
- **Constraint layer.** Thresholds and four rules from the task's taxonomy are applied last. For example, a video
  with a positive paid-promotion label cannot be flagged as undisclosed advertising.

## Results

The submitted system scored **0.6223 mean macro-F1 on the test set**, placing **11th of 21 teams**. It labels the
503 test instances in **25.5 GPU-minutes**.

## Findings

1. **The transcript is enough for compliance flagging.** The crawled product page raised product-category
   macro-F1 by 0.128 but lowered compliance-flag macro-F1 by 0.031. In a simulation on the development set,
   crawling only the 20% of segments flagged first kept 89% of the gain from crawling all of them. Compliance
   triage can run on the transcript, with the crawl kept for segments already flagged.
2. **Definitions helped more than legal provisions.** For a zero-shot 7B model, the taxonomy's plain-language
   definitions raised compliance-flag macro-F1 from 0.254 to 0.292, and adding the legal provisions gave 0.290.
   The exception was the flag the taxonomy defines as an explicit three-part test (directly urging children to
   buy), where the provisions helped.
3. **Validation can mislead.** A change that improved all five cross-validation folds lowered the test score,
   because it took a rare product class to zero predictions. Changing only the random seed moved the baseline
   four times more than a tested effect. The team now rejects any multi-label change that takes a class below
   half its predictions or to zero, and any compliance-flag component supported by a single seed only.

## Limitations

The paper reports these limitations:

- Labels come from an annotation pipeline, so scores measure agreement with it rather than with the law.
- Videos entered the corpus only if their page could be crawled, so the measured value of the crawl is an upper
  bound.
- All LLM results rest on one 7B model at 4-bit precision.

## Publication

Sahoo, P., Tripathi, V., Joshi, P., **Kumar, G.**, & Mani, N. (2026). *AI-Monitors at ChildSafeAds 2026: A Routed
Hybrid for Commercial Content in Child-Facing YouTube Videos.* Proceedings of the Natural Legal Language
Processing Workshop 2026, pp. 259–270. Association for Computational Linguistics.
[doi:10.18653/2026.nllp-1.23](https://doi.org/10.18653/2026.nllp-1.23) ·
[Code and predictions](https://github.com/aimonitors25/childsafeads-nllp2026)
