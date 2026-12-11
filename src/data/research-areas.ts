/**
 * Research directions. Each theme links only to studies and systems that exist in content/.
 * Questions are framed from the actual work, not from planned or imagined studies.
 */
export interface ResearchArea {
  id: string;
  title: string;
  summary: string;
  questions: string[];
  research: string[];
  engineering: string[];
}

export const researchAreas: ResearchArea[] = [
  {
    id: 'language-understanding',
    title: 'Language understanding and evaluation',
    summary:
      'How well language models judge meaning beyond surface wording, which inputs they actually need, and how to evaluate them honestly against human agreement and noisy validation.',
    questions: [
      'When does structured few-shot prompting outperform dense embedding similarity for judging narrative similarity?',
      'Does choosing ensemble members by how differently they err beat choosing them by accuracy?',
      'How much compliance monitoring of child-facing advertising can run on the free transcript alone?',
      'Which validation results actually predict test performance when classes are rare and runs are noisy?',
    ],
    research: ['narrative-similarity', 'child-safe-ads'],
    engineering: [],
  },
  {
    id: 'knowledge-grounded-ai',
    title: 'Knowledge-grounded document intelligence',
    summary:
      'Turning unstructured books and archives into knowledge graphs, extracted records and answers that can each be traced to the source page.',
    questions: [
      'How can every generated node, field or answer stay verifiable against the page it came from?',
      'Which locally hosted LLMs extract structured data from OCR text with the fewest hallucinations?',
    ],
    research: [],
    engineering: ['histoai', 'knowledge-graph-generation'],
  },
  {
    id: 'iks-multimodal',
    title: 'Multimodal AI for Indian Knowledge Systems',
    summary:
      'Interdisciplinary work that brings machine learning to Ayurveda and well-being research, with careful data collection as the first step.',
    questions: [
      'Can spiritual well-being be described through measurable, multimodal indicators?',
      'How can mobile tooling keep clinical-research image data clean at the moment of capture?',
    ],
    research: ['spiritual-wellbeing-index', 'ai-tongue-diagnosis'],
    engineering: ['ayur-scan'],
  },
  {
    id: 'trustworthy-mobile-vision',
    title: 'Trustworthy vision on mobile devices',
    summary:
      'Identity and presence verification that holds up against spoofing, built to run on ordinary phones in real institutions.',
    questions: [
      'Which combination of location, proximity, face and liveness signals makes proxy attendance impractical?',
      'How can screen-replay attacks be detected on-device?',
    ],
    research: [],
    engineering: ['hazri', 'marcs'],
  },
];
