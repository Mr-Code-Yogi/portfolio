---
title: 'Knowledge Graph Generation'
tagline: 'Source-linked knowledge graphs from documents with local LLMs'
summary: >-
  A pipeline that turns unstructured documents into an interactive knowledge graph using locally hosted LLMs
  for entity and relation extraction, with every node and edge linked to the PDF page it came from.
category: ai-system
role: 'Developer'
status: research-prototype
statusLabel: 'Research prototype'
stack: ['Python', 'Ollama', 'LangChain', 'NetworkX', 'Pyvis', 'Streamlit']
capabilities: ['Entity recognition', 'Relation extraction', 'Graph visualisation', 'Source-linked evidence']
featured: true
order: 7
figures:
  - title: 'Pipeline'
    kind: conceptual
    caption: 'Conceptual pipeline from documents to a navigable, source-linked graph.'
    layers:
      - nodes:
          - label: 'Unstructured documents'
            detail: 'PDF'
      - nodes:
          - label: 'Entity & relation extraction'
            detail: 'Local LLMs via Ollama + LangChain'
      - nodes:
          - label: 'Graph construction'
            detail: 'NetworkX'
      - nodes:
          - label: 'Interactive exploration'
            detail: 'Pyvis + Streamlit, one click from node to source page'
---

## Problem

Large document collections hide entities and relationships that are slow to find by reading. Automatically
extracted graphs help, but only if a reader can check where each fact came from.

## Approach

- Locally hosted LLMs (through Ollama and LangChain) perform entity recognition and relationship extraction
  over unstructured text.
- The extracted triples are assembled into a graph with NetworkX.
- An interactive interface (Pyvis inside Streamlit) supports node-and-edge exploration.
- Every node and edge links directly to the originating PDF page or section, so a reader can move from the
  graph to the source evidence in a single click.

## Relation to other work

The same source-linking principle is used across the AI modules of [HistoAI](/engineering/histoai/).
