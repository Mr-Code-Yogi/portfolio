---
title: 'Ayur Scan'
tagline: 'Tongue-image data collection for Ayurvedic AI research'
summary: >-
  A Flutter Android application for Ayurvedic therapists to record structured patient data and tongue images,
  with an on-device TFLite classifier that rejects unusable images at capture time.
category: mobile-application
role: 'Mobile developer'
status: research-tool
statusLabel: 'Research tool'
organisation: 'CAIR Lab, Dev Sanskriti Vishwavidyalaya'
platforms: ['Android']
stack: ['Flutter', 'Firebase', 'Cloudinary', 'MongoDB', 'TFLite', 'Python']
capabilities: ['Structured data collection', 'On-device image validation']
research: ['ai-tongue-diagnosis']
team: true
order: 8
---

## Purpose

Ayur Scan was built as the primary data-collection tool for the study published as *AI Tongue Diagnosis:
Expert System with LLMs for Abdominal Disease Detection Through Mobile App* (Springer, 2026).

## What it does

- Therapists record structured patient information (name, age, gender, symptoms, clinical observations)
  alongside tongue images.
- An on-device TFLite binary classification model validates each image as it is captured, so that only clear,
  well-framed, tongue-only images enter the dataset.

## Scope

Ayur Scan is a research data-collection tool. It is not a diagnostic device.
