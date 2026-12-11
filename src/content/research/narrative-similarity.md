---
title: 'Hybrid embedding and LLM ensembles for narrative similarity'
shortTitle: 'Narrative similarity (SemEval-2026 Task 4)'
domain: 'Natural language processing'
theme: 'language-understanding'
year: 2026
status: published
statusLabel: 'Published · SemEval-2026 (ACL)'
collaborators: 'Team AI-Monitors: Vishnu Tripathi, Prakhar Joshi, Azad Singh, Pragyanand Saho, Gaurav Kumar, Neel Mani, Piyush Arora'
problem: >-
  Deciding whether two stories are alike in narrative, rather than in wording, is hard for both embedding
  models and LLMs. SemEval-2026 Task 4 asks systems to make these judgements, and individual human annotators
  agree with the gold labels only 78% of the time.
contribution: >-
  Designed and evaluated structured prompting strategies for LLMs, and built the hybrid ensemble that selects
  members by error diversity rather than accuracy alone.
outcome: '75% test accuracy (400 instances); ranked 3rd of 47 systems.'
publications: ['ai-monitors-semeval-2026']
keywords: ['Narrative similarity', 'LLM prompting', 'Sentence embeddings', 'Ensembles', 'Shared task']
featured: true
order: 1
figures:
  - title: 'System overview'
    kind: conceptual
    caption: 'Conceptual overview of the AI-Monitors approach as described in the paper. Component names are generic; see the paper for the exact models and prompts.'
    layers:
      - label: 'Input'
        nodes:
          - label: 'Task instance'
            detail: 'Narratives to compare'
      - label: 'Ensemble members'
        nodes:
          - label: 'Dense embedding similarity'
            detail: 'Sentence-embedding models'
          - label: 'Structured few-shot prompting'
            detail: 'LLM judgements'
      - label: 'Combination'
        nodes:
          - label: 'Member selection by error diversity'
            detail: 'Not by accuracy alone'
      - label: 'Output'
        nodes:
          - label: 'Similarity decision'
  - title: 'Result against the human ceiling'
    kind: data
    caption: 'Test accuracy of the submitted system compared with the individual human-annotator ceiling reported for the task.'
    unit: '%'
    max: 100
    source: 'Tripathi et al., SemEval-2026 (ACL Anthology 2026.semeval-1.271)'
    bars:
      - label: 'AI-Monitors (test set, 400 instances)'
        value: 75
      - label: 'Individual human annotator ceiling'
        value: 78
---

## Research problem

Two stories can share a plot, a conflict or an outcome while using completely different words, and they can
share vocabulary while telling different stories. SemEval-2026 Task 4 (Track A) evaluates whether systems can
judge narrative similarity in this deeper sense. Because individual human annotators reach only 78% agreement
with the gold labels, the task also tests how close automatic systems can come to human judgement.

## Approach

The team compared two families of methods and then combined them:

- **Dense embedding similarity.** Sentence-embedding models score how close narratives are in vector space.
- **Structured few-shot prompting.** Large language models are guided with structured prompts and examples to
  reason about narrative elements before deciding.
- **Diversity-based ensembling.** Rather than keeping only the most accurate members, components were chosen
  for how *differently* they err, so that the ensemble corrects individual blind spots.

## Results

The submitted system reached **75% accuracy on the 400-instance test set**, ranking **3rd of 47 systems** and
falling 3 points short of the individual human-annotator ceiling (78%).

## Findings

1. Structured few-shot prompting outperformed dense embedding similarity on this task.
2. Selecting ensemble members by error diversity worked better than selecting by accuracy alone.
3. How an example is described changes what models predict, so prompt framing matters for evaluation.

## My contribution

I designed and evaluated structured prompting strategies for the LLM components and built the hybrid
ensemble, including the error-diversity selection. I also served as a peer reviewer for two SemEval-2026
workshop papers on narrative understanding.

## Publication

Tripathi, V., Joshi, P., Singh, A., Saho, P., **Kumar, G.**, Mani, N., & Arora, P. (2026). *AI-Monitors at
SemEval-2026 Task 4: A Hybrid Embedding and LLM Ensemble for Narrative Similarity.* Proceedings of the 20th
International Workshop on Semantic Evaluation, pp. 2139–2148. Association for Computational Linguistics.
[doi:10.18653/v1/2026.semeval-1.271](https://doi.org/10.18653/v1/2026.semeval-1.271)
