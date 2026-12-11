/**
 * Identity and contact details.
 * Source: Gaurav_Kumar_Resume.pdf and the previous site. See docs/content-review-required.md
 * for items that still need confirmation (e.g. Google Scholar URL).
 */
export const profile = {
  name: 'Gaurav Kumar',
  brand: 'Mr Code Yogi',
  /** How Gaurav describes his work. Not an institutional title. */
  positioning: 'AI Researcher & Research Engineer',
  focus: ['Natural Language Processing', 'Knowledge-Grounded AI', 'Applied Intelligent Systems'],
  /** Official designation, as stated in the CV. */
  designation: {
    title: 'Junior Research Fellow',
    unit: 'Center for Artificial Intelligence & Research',
    institution: 'Swami Rama Himalayan University',
    place: 'Dehradun, Uttarakhand, India',
    since: 'April 2026',
  },
  intro:
    'I study how language models reason over narratives and documents, and I build the systems that carry that research into use: from a shared-task system ranked 3rd of 47 at SemEval-2026 to knowledge-graph pipelines and verified-attendance apps running in production.',
  shortBio:
    'Junior Research Fellow at the Center for Artificial Intelligence & Research, Swami Rama Himalayan University. Research in NLP, knowledge graphs and applied AI; engineering across research platforms and production mobile systems.',
  email: 'gauravkumarsony08@gmail.com',
  location: 'Dehradun, Uttarakhand, India',
  photo: {
    /** Responsive WebP sources; JPEG fallback (also the social-share image). */
    webpSrcset: '/gaurav-320.webp 320w, /gaurav-440.webp 440w',
    jpg: '/gaurav-600.jpg',
    width: 440,
    height: 554,
    alt: 'Portrait of Gaurav Kumar',
  },
  cvPdf: '/Gaurav_Kumar_Resume.pdf',
  site: 'https://mrcodeyogi.in',
} as const;

export interface ProfileLink {
  label: string;
  url: string;
  /** Short handle shown beside the label. */
  handle?: string;
}

/** Only verified, working profile URLs. */
export const profileLinks: ProfileLink[] = [
  { label: 'GitHub', url: 'https://github.com/Mr-Code-Yogi', handle: 'Mr-Code-Yogi' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/gaurav-kumar17', handle: 'gaurav-kumar17' },
  { label: 'Blog', url: 'https://blog.mrcodeyogi.in', handle: 'blog.mrcodeyogi.in' },
  { label: 'ACL Anthology paper (SemEval)', url: 'https://aclanthology.org/2026.semeval-1.271/', handle: '2026.semeval-1.271' },
  { label: 'ACL Anthology paper (NLLP)', url: 'https://aclanthology.org/2026.nllp-1.23/', handle: '2026.nllp-1.23' },
];

export const blogUrl = 'https://blog.mrcodeyogi.in';
export const blogFeedUrl = 'https://blog.mrcodeyogi.in/rss.xml';
