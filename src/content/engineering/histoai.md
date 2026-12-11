---
title: 'HistoAI'
tagline: 'Historical data extraction and analysis platform'
summary: >-
  A role-based research platform that unifies four AI modules (OCR, a RAG chatbot, knowledge-graph generation
  and structured data extraction) under one authentication system, with every output traceable to the source
  PDF page.
category: research-infrastructure
role: 'Developer lead (team project)'
status: completed
statusLabel: 'Research platform'
period: '2025 – 2026'
organisation: 'CAIR Lab, Dev Sanskriti Vishwavidyalaya'
stack: ['React', 'Flask', 'MongoDB', 'Celery', 'Redis', 'WebSocket', 'JWT', 'OCR', 'Locally hosted LLMs']
capabilities: ['RBAC', 'RAG', 'Knowledge graphs', 'OCR', 'Structured extraction', 'Source-linked verification']
team: true
featured: true
order: 6
figures:
  - title: 'Platform architecture'
    kind: conceptual
    caption: 'Conceptual architecture drawn from the project description. It shows responsibilities, not deployment topology.'
    layers:
      - label: 'Interface'
        nodes:
          - label: 'React client'
            detail: 'Role-specific UI'
      - label: 'Access'
        nodes:
          - label: 'JWT authentication'
          - label: 'Role-based access control'
      - label: 'AI modules'
        nodes:
          - label: 'OCR'
          - label: 'RAG chatbot'
          - label: 'Knowledge graph'
          - label: 'Data extraction'
            detail: 'Local LLM'
      - label: 'Processing & storage'
        nodes:
          - label: 'Celery + Redis'
            detail: 'Async task queue'
          - label: 'WebSocket'
            detail: 'Live progress'
          - label: 'MongoDB'
            detail: 'Book repository'
---

## Problem

Researchers working with historical books need to digitise scanned pages, extract structured facts, explore
relationships and ask questions of the collection. Separate tools for each task fragment the work, and
LLM-generated outputs are hard to trust unless they can be checked against the original page.

## Approach

HistoAI brings four independently developed AI modules into one platform:

- **OCR** for scanned historical books.
- **Structured data extraction** using OCR text chunking and a locally hosted LLM. Several open-source LLMs
  were benchmarked iteratively to reduce hallucination.
- **Knowledge-graph generation** from the extracted text.
- **A RAG chatbot** for questions over the collection.

Every result (an extracted field, a graph node or a chatbot answer) links back to the originating PDF page so
that users can verify it against the source.

## Engineering

- Role-based access control with JWT-secured routes and role-specific UI rendering in React.
- Metadata-driven duplicate prevention using structured upload forms (title, author).
- A central book repository with a Celery + Redis task queue, real-time progress over WebSocket and automated
  email notifications.

## My contribution

HistoAI was a team project. As developer lead I managed the Git branching strategy (feature → dev → main),
reviewed pull requests and coordinated sprint-based delivery. I built the RBAC platform that integrates the
modules, the duplicate-prevention and repository workflow, and the structured data-extraction pipeline, and I
implemented source-linked output verification across the tools.
