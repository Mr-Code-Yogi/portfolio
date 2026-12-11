/**
 * Academic activities, achievements, service, certifications, skills and dated activity.
 * Source: Gaurav_Kumar_Resume.pdf (pages 4–5) and owner-supplied project details.
 * Dates are shown only to the precision the source gives.
 */

export interface Activity {
  title: string;
  where: string;
  when: string;
  kind: 'presentation' | 'competition' | 'service' | 'workshop' | 'award' | 'volunteering';
  points: string[];
}

export const activities: Activity[] = [
  {
    title: 'ChildSafeAds 2026 shared task, Natural Legal Language Processing Workshop',
    where: 'NLLP 2026 at EMNLP 2026, Budapest',
    when: 'Oct 2026',
    kind: 'competition',
    points: [
      'Team AI-Monitors placed 11th of 21 teams with 0.6223 mean macro-F1; the system paper is published in the NLLP 2026 proceedings (ACL Anthology).',
    ],
  },
  {
    title: '3rd International Mind, Brain & Consciousness Conference (MBCC 2026)',
    where: 'IIT Mandi',
    when: '3–7 Jun 2026',
    kind: 'presentation',
    points: [
      'Presented the Spiritual Well-being Index (SWBI), a multimodal AI framework integrating NLP, affective computing and Indian Knowledge Systems, representing the Center for Artificial Intelligence & Research, SRHU.',
    ],
  },
  {
    title: 'SemEval-2026 Task 4: Narrative Story Similarity',
    where: 'ACL 2026, San Diego, USA',
    when: '2026',
    kind: 'competition',
    points: [
      'Team AI-Monitors ranked 3rd of 47 systems, with 75% test accuracy against a 78% individual human-annotator ceiling.',
    ],
  },
  {
    title: 'Peer reviewer, SemEval-2026 workshop papers',
    where: 'ACL 2026',
    when: '2026',
    kind: 'service',
    points: ['Reviewed 2 workshop papers on narrative understanding and NLP.'],
  },
  {
    title: 'Workshop on the Art of Effective Manuscript Writing',
    where: 'Swami Rama Himalayan University, Dehradun',
    when: 'May 2026',
    kind: 'workshop',
    points: [
      'Training in scientific manuscript writing, critical appraisal of literature and journal selection, conducted by Dr. Vinay Kumar Khanna (FNASc, FIANS), President, Indian Academy of Neurosciences.',
    ],
  },
  {
    title: '2nd International Mind, Brain & Consciousness Conference (MBCC 2025)',
    where: 'IIT Mandi',
    when: '2025',
    kind: 'presentation',
    points: [
      'Presented peer-reviewed research on AI-based tongue diagnosis for abdominal disease detection, representing the CAIR Lab, Dev Sanskriti Vishwavidyalaya. Later published as a Springer book chapter.',
    ],
  },
  {
    title: 'Winner, 24-Hour Coding Hackathon',
    where: 'CAIR Lab, Dev Sanskriti Vishwavidyalaya',
    when: '', // year not stated in the CV
    kind: 'award',
    points: ['Built a web-based learning platform with a team within 24 hours.'],
  },
  {
    title: 'Greenovation Ideathon',
    where: 'ICFAI University, Dehradun',
    when: '', // year not stated in the CV
    kind: 'competition',
    points: ['Proposed an AI-driven approach to circular-economy and sustainable resource management.'],
  },
  {
    title: 'International Conference on Scientific Spirituality 2024',
    where: 'Dev Sanskriti Vishwavidyalaya, Haridwar',
    when: '2024',
    kind: 'volunteering',
    points: ['Conference logistics, speaker coordination, registration and session handling.'],
  },
  {
    title: '6th International Conference on Yoga, Yagya & Ayurveda 2023',
    where: 'Shriram Yoga Society, AIIMS Rishikesh',
    when: '2023',
    kind: 'volunteering',
    points: ['Technical support and session coordination.'],
  },
];

export const certifications = [
  { name: 'Introduction to Data Science', issuer: 'Coursera' },
  { name: 'Crash Course on Git, GitHub, and Markdown', issuer: 'Udemy' },
  { name: 'Introduction to Generative AI', issuer: 'Google Cloud Skills Boost' },
  { name: 'Big Data Certification', issuer: 'Udemy' },
  { name: 'Data Analytics with Tableau', issuer: 'Jobaaj Learnings' },
];

/** Technical expertise grouped by capability (CV skills + owner-confirmed project stacks). */
export const capabilities: { area: string; items: string[] }[] = [
  {
    area: 'Natural language processing & LLMs',
    items: ['Prompt design and LLM evaluation', 'Sentence Transformers', 'Ensemble methods', 'Entity and relation extraction', 'Retrieval-augmented generation', 'Ollama, LangChain'],
  },
  {
    area: 'Knowledge engineering',
    items: ['Knowledge-graph construction', 'NetworkX, Pyvis', 'Source-linked evidence retrieval', 'OCR pipelines (Tesseract)'],
  },
  {
    area: 'Computer vision',
    items: ['OpenCV', 'On-device classification (TFLite)', 'Face recognition', 'Liveness detection and anti-spoofing'],
  },
  {
    area: 'Research engineering',
    items: ['Python, Jupyter', 'Streamlit prototypes', 'Experiment design for shared tasks', 'LaTeX'],
  },
  {
    area: 'Full-stack development',
    items: ['React, Next.js', 'Node.js, Flask', 'REST APIs, WebSocket, JWT', 'Celery + Redis task queues', 'Razorpay payments', 'Tailwind CSS'],
  },
  {
    area: 'Mobile development',
    items: ['Flutter (Dart)', 'React Native', 'Firebase', 'GPS geofencing and beacon proximity'],
  },
  {
    area: 'Data & infrastructure',
    items: ['MongoDB, MySQL, Redis', 'Docker, GitHub Actions', 'Vercel, Render, GitHub Pages', 'Cloudinary, MongoDB Atlas'],
  },
];

export interface Update {
  /** ISO-like sort key; precision is whatever the source supports. */
  sort: string;
  when: string;
  text: string;
  href?: string;
  kind: 'Publication' | 'Presentation' | 'Position' | 'Deployment' | 'Competition';
}

/** Recent activity: only dated, verifiable events. */
export const updates: Update[] = [
  {
    sort: '2026-11',
    when: 'Nov 2026',
    kind: 'Deployment',
    text: 'Summit Sphare served as the event app for the World Summit on Disaster Management 2026, Dehradun (28–30 Nov).',
    href: '/engineering/summit-sphare/',
  },
  {
    sort: '2026-10',
    when: 'Oct 2026',
    kind: 'Publication',
    text: 'AI-Monitors at ChildSafeAds 2026 published in the Proceedings of the Natural Legal Language Processing Workshop 2026 (ACL, at EMNLP 2026, Budapest).',
    href: '/publications/ai-monitors-childsafeads-nllp-2026/',
  },
  {
    sort: '2026-07',
    when: 'Jul 2026',
    kind: 'Publication',
    text: 'AI-Monitors at SemEval-2026 Task 4 published in the Proceedings of the 20th International Workshop on Semantic Evaluation (ACL).',
    href: '/publications/ai-monitors-semeval-2026/',
  },
  {
    sort: '2026-06',
    when: 'Jun 2026',
    kind: 'Presentation',
    text: 'Presented the Spiritual Well-being Index (SWBI) at the 3rd MBCC, IIT Mandi.',
    href: '/publications/spiritual-wellbeing-index/',
  },
  {
    sort: '2026-04',
    when: 'Apr 2026',
    kind: 'Position',
    text: 'Joined the Center for Artificial Intelligence & Research, Swami Rama Himalayan University, as Junior Research Fellow.',
  },
  {
    sort: '2026-01',
    when: '2026',
    kind: 'Publication',
    text: 'AI Tongue Diagnosis chapter published in Cognitive Neuroscience and Artificial Intelligence (Springer, Studies in Rhythm Engineering).',
    href: '/publications/ai-tongue-diagnosis/',
  },
  {
    sort: '2026-00',
    when: '2026',
    kind: 'Competition',
    text: 'Team AI-Monitors ranked 3rd of 47 systems at SemEval-2026 Task 4.',
    href: '/research/narrative-similarity/',
  },
];
