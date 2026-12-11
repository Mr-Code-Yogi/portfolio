/**
 * Snapshot of blog.mrcodeyogi.in/rss.xml taken on 2026-12-11.
 * Used when the live feed cannot be fetched at build time. Articles stay canonical on the blog.
 * Summaries are paraphrased from the feed descriptions.
 */
export interface Note {
  title: string;
  url: string;
  date: string; // YYYY-MM-DD
  summary: string;
  topic: string;
}

export const notesSnapshot: Note[] = [
  {
    title: "Aspect-Oriented Programming in Java: A Beginner's Guide with Spring Examples",
    url: 'https://blog.mrcodeyogi.in/blog/aspect-oriented-programming-explained-beginners-guide/',
    date: '2026-08-22',
    summary: 'How AOP separates cross-cutting concerns such as logging and transactions from business logic, with Spring AOP examples.',
    topic: 'Software architecture',
  },
  {
    title: 'XML Is Everywhere — You Just Never Noticed It',
    url: 'https://blog.mrcodeyogi.in/blog/xml-is-everywhere-you-just-never-noticed-it/',
    date: '2026-04-15',
    summary: 'Where XML still runs quietly (health records, bank settlements, RSS, Android layouts) and why JSON replaced it elsewhere.',
    topic: 'Software architecture',
  },
  {
    title: 'Expo Tutorial for Beginners: Setup, Create and Run a React Native App',
    url: 'https://blog.mrcodeyogi.in/blog/building-mobile-applications-using-expo-beginner-friendly-guide/',
    date: '2026-04-09',
    summary: 'Setting up Expo, running on Android, iPhone, emulator and web, and building an APK with EAS.',
    topic: 'Technical tutorial',
  },
  {
    title: 'Libraries vs Frameworks: How Inversion of Control Separates Them',
    url: 'https://blog.mrcodeyogi.in/blog/libraries-vs-frameworks-understanding-inversion-of-control-the-right-way/',
    date: '2025-05-04',
    summary: 'The library–framework distinction explained through Inversion of Control, with web, AI and ML examples.',
    topic: 'Software architecture',
  },
  {
    title: 'Expert Systems in AI: Architecture, Components, and How LLMs Are Transforming Them',
    url: 'https://blog.mrcodeyogi.in/blog/expert-systems-in-ai-architecture-components-and-how-llms-are-transforming-them/',
    date: '2025-02-13',
    summary: 'Knowledge base, inference engine and interface of classical expert systems, and how LLMs are layered onto them.',
    topic: 'Artificial intelligence',
  },
  {
    title: 'Dopamine Detox by Thibaut Meurisse: Book Summary and Notes for Developers',
    url: 'https://blog.mrcodeyogi.in/blog/mastering-focus-in-a-distracted-world-a-deep-dive-into-dopamine-detox-by-thibaut/',
    date: '2025-01-21',
    summary: 'A summary of the book’s view of overstimulation, applied to sustained technical work.',
    topic: 'Reading notes',
  },
  {
    title: 'How RAG Reduces AI Hallucinations: A Step-by-Step Guide for Beginners',
    url: 'https://blog.mrcodeyogi.in/blog/how-rag-eliminates-ai-hallucinations-step-by-step-guide-for-beginners/',
    date: '2025-01-16',
    summary: 'Why LLMs hallucinate and how retrieval-augmented generation grounds answers in retrieved sources.',
    topic: 'Generative AI',
  },
  {
    title: 'Real-Life Applications of Natural Language Processing (NLP)',
    url: 'https://blog.mrcodeyogi.in/blog/real-life-applications-of-natural-language-processing-nlp/',
    date: '2025-01-15',
    summary: 'Eleven everyday uses of NLP, from search and autocorrect to translation, sentiment analysis, OCR and speech.',
    topic: 'NLP',
  },
  {
    title: 'How NoSQL Databases Power Real-Time Analytics at Twitter, Uber, and Netflix',
    url: 'https://blog.mrcodeyogi.in/blog/introduction-in-today-s-fast-paced-digital-landscape-the-ability-to-harness-real/',
    date: '2024-05-06',
    summary: 'Real-time analytics on NoSQL, drawing on published Uber and Netflix architectures with Cassandra and Kafka.',
    topic: 'Data engineering',
  },
  {
    title: 'मानव जीवन: पंडित श्रीराम शर्मा आचार्य द्वारा दी गई दिशा',
    url: 'https://blog.mrcodeyogi.in/blog/medium-article/',
    date: '2024-05-06',
    summary: 'Short Hindi notes on self-surrender, service, organisation and meditation, after Pt. Shriram Sharma Acharya.',
    topic: 'Essay (Hindi)',
  },
  {
    title: 'Data Science for Beginners: How Questions Become Predictions',
    url: 'https://blog.mrcodeyogi.in/blog/unlocking-the-magic-of-data-science-a-beginner-s-journey-into-patterns-predictio/',
    date: '2024-02-27',
    summary: 'A plain-language walk through framing questions, cleaning data, applying algorithms and visualising results.',
    topic: 'Data science',
  },
];

/** Notes surfaced on the homepage: closest to the research agenda. */
export const featuredNoteUrls = [
  'https://blog.mrcodeyogi.in/blog/how-rag-eliminates-ai-hallucinations-step-by-step-guide-for-beginners/',
  'https://blog.mrcodeyogi.in/blog/expert-systems-in-ai-architecture-components-and-how-llms-are-transforming-them/',
  'https://blog.mrcodeyogi.in/blog/real-life-applications-of-natural-language-processing-nlp/',
];
