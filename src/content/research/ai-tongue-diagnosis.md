---
title: 'AI-assisted Ayurvedic tongue analysis with a mobile expert system'
shortTitle: 'AI tongue diagnosis'
domain: 'Applied AI · Indian Knowledge Systems'
theme: 'iks-multimodal'
year: 2026
status: published
statusLabel: 'Published · Springer book chapter (presented at MBCC 2025)'
affiliation: 'CAIR Lab, Dev Sanskriti Vishwavidyalaya, Haridwar'
problem: >-
  AI support for Ayurvedic tongue-based assessment needs a dataset that pairs structured patient records with
  usable tongue images, and such data is easily degraded by blurred, badly framed or irrelevant photographs.
contribution: >-
  Built the Flutter data-collection application (Ayur Scan) used as the study's primary data tool, including
  on-device image-quality validation.
outcome: 'Presented at MBCC 2025, IIT Mandi; published in Cognitive Neuroscience and Artificial Intelligence (Springer, 2026), pp. 14–25.'
publications: ['ai-tongue-diagnosis']
engineering: ['ayur-scan']
keywords: ['Ayurveda', 'Expert systems', 'LLMs', 'TFLite', 'Mobile data collection']
featured: true
order: 3
figures:
  - title: 'Study pipeline'
    kind: conceptual
    caption: 'Conceptual pipeline from mobile capture to AI-assisted analysis, as described in the chapter and the Ayur Scan project.'
    layers:
      - nodes:
          - label: 'Therapist records patient data'
            detail: 'Age, gender, symptoms, observations'
      - nodes:
          - label: 'Tongue image capture'
            detail: 'Flutter app'
      - nodes:
          - label: 'On-device quality check'
            detail: 'TFLite binary classifier'
      - nodes:
          - label: 'Curated research dataset'
      - nodes:
          - label: 'LLM-based expert system'
            detail: 'Decision support'
---

## Research problem

Ayurvedic practice uses the appearance of the tongue as one input to assessment. Building AI support for this
requires data that links tongue images to structured patient information, collected consistently by
practitioners. In practice, photographs taken in the field are often blurred, poorly framed or show more than
the tongue, and such samples quietly degrade any model trained on them.

## Approach

- A **Flutter mobile application** lets Ayurvedic therapists record structured patient information (name, age,
  gender, symptoms and clinical observations) together with tongue images.
- An **on-device TFLite binary classifier** checks each image when it is captured, so that only clear,
  well-framed, tongue-only images enter the dataset.
- An **LLM-powered expert system** provides decision support on top of the collected data.

## Scope

The chapter describes a pipeline from mobile data collection to AI-assisted analysis. This page makes no claim
of clinical diagnostic accuracy or medical validation.

## My contribution

I built the mobile data-collection application, Ayur Scan, which served as the primary data-collection tool
for the study, and integrated the on-device image-quality classifier.

## Publication

**Kumar, G.**, et al. (2026). *AI Tongue Diagnosis: Expert System with LLMs for Abdominal Disease Detection
Through Mobile App.* In *Cognitive Neuroscience and Artificial Intelligence* (MBCC 2025), Studies in Rhythm
Engineering, pp. 14–25. Springer, Cham.

[Read the chapter on Springer](https://link.springer.com/chapter/10.1007/978-3-032-19966-9_2).
