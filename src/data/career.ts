/**
 * Research positions, work history and education.
 * Source: Gaurav_Kumar_Resume.pdf (pages 1–2). Wording lightly edited for clarity only.
 */

export interface Position {
  role: string;
  organisation: string;
  institution: string;
  place: string;
  start: string;
  end: string;
  current?: boolean;
  kind: 'research' | 'internship' | 'volunteer';
  points: string[];
}

export const positions: Position[] = [
  {
    role: 'Junior Research Fellow',
    organisation: 'Center for Artificial Intelligence & Research',
    institution: 'Swami Rama Himalayan University',
    place: 'Dehradun',
    start: 'Apr 2026',
    end: 'Present',
    current: true,
    kind: 'research',
    points: [
      'Applied research in machine learning, NLP and interdisciplinary AI, including AI for Indian Knowledge Systems (IKS).',
      'Authored and presented the Spiritual Well-being Index (SWBI) paper at the 3rd MBCC 2026, IIT Mandi.',
      'Developing a React Native Android learning-management application for Astrowala.world: live class discovery, course access management and expert–learner interaction.',
      'Mentoring research interns as they start working with applied AI/ML workflows.',
      'Requirement gathering and progress tracking across active research and development projects.',
    ],
  },
  {
    role: 'Junior Research Fellow',
    organisation: 'Center for Artificial Intelligence & Research',
    institution: 'Dev Sanskriti Vishwavidyalaya',
    place: 'Haridwar',
    start: 'Jun 2025',
    end: 'Mar 2026',
    kind: 'research',
    points: [
      'HistoAI: web development, structured data extraction and system integration for a full-stack research platform (React, Flask, MongoDB); developer lead for the codebase.',
      'Ayur Scan: mobile data-collection application for AI-assisted Ayurvedic tongue diagnosis research.',
      'Contributed to interdisciplinary research presented at the 2nd MBCC 2025, IIT Mandi.',
      'Participated in the International Conference on Faith & Future: Integrating AI with Spirituality, Dev Sanskriti Vishwavidyalaya.',
      'Mentored a final-year MCA student on an NLP project (literature review, experimentation, report writing) and interns from Senskriti Innovation Pvt. Ltd., a startup incubated at the lab.',
    ],
  },
  {
    role: 'Research Intern',
    organisation: 'Center for Artificial Intelligence & Research',
    institution: 'Dev Sanskriti Vishwavidyalaya',
    place: 'Haridwar',
    start: 'Jan 2025',
    end: 'May 2025',
    kind: 'internship',
    points: [
      'Researched mobile tongue-image analysis models for Ayurvedic analysis.',
      'Developed an LLM-powered system for structured data extraction from historical books.',
      'Built full-stack tools with React, Flask, MongoDB and WebSocket for real-time data processing.',
      'Collaborated on OCR for the digitisation of Sanskrit and Vedic texts.',
    ],
  },
  {
    role: 'Project Intern',
    organisation: 'Center for Artificial Intelligence & Research',
    institution: 'Dev Sanskriti Vishwavidyalaya',
    place: 'Haridwar',
    start: 'May 2024',
    end: 'Jul 2024',
    kind: 'internship',
    points: [
      'NLP projects covering model training, evaluation and deployment.',
      'Hindi transcription and language modelling for indigenous-language datasets.',
    ],
  },
  {
    role: 'Volunteer, IT Cell (Software Development)',
    organisation: 'All World Gayatri Pariwar',
    institution: 'Shantikunj',
    place: 'Haridwar',
    start: 'Dec 2023',
    end: 'Feb 2024',
    kind: 'volunteer',
    points: ['Supported internal software development and testing.'],
  },
];

export interface Degree {
  degree: string;
  institution: string;
  place: string;
  period: string;
  result: string;
}

export const education: Degree[] = [
  {
    degree: 'Master of Computer Applications (Data Science)',
    institution: 'Dev Sanskriti Vishwavidyalaya',
    place: 'Uttarakhand',
    period: '2023 – 2025',
    result: 'CGPA 8.30 / 10',
  },
  {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Patliputra University',
    place: 'Patna',
    period: '2019 – 2022',
    result: '70%',
  },
];

export interface TeachingRole {
  role: string;
  place: string;
  period: string;
  points: string[];
}

export const teaching: TeachingRole[] = [
  {
    role: 'Guest Lecturer & Team Lead, Social Internship (MCA curriculum)',
    place: 'Surat, Gujarat · Dev Sanskriti Vishwavidyalaya',
    period: 'One month',
    points: [
      'Delivered 50+ interactive sessions at schools, colleges and universities in Surat, including SVNIT, Veer Narmad South Gujarat University, the Centre for Hindu Studies and an IAS/IPS training centre.',
      'Taught mixed-discipline groups (BCA, MCA, B.Com, M.Com, BBA, MBA, Biotechnology, B.Sc/M.Sc Physics and Chemistry, MSW), adapting delivery to each audience.',
      'Led a three-member team: session planning, topic allocation and scheduling across institutions.',
    ],
  },
  {
    role: 'Computer Science Teacher',
    place: 'St. Agnesh English School',
    period: '2021 – 2023',
    points: ['Taught programming fundamentals and problem-solving to grades 6–10; designed lesson plans and classroom activities.'],
  },
  {
    role: 'Computer Science Teacher',
    place: 'Holy Vaishali School',
    period: '2019 – 2021',
    points: ['Taught computer fundamentals, MS Office and introductory programming.'],
  },
];

/** Courses Gaurav is prepared to teach (from the previous site). */
export const teachingInterests = [
  { course: 'Introduction to AI & Machine Learning', level: 'UG · PG' },
  { course: 'Natural Language Processing', level: 'PG' },
  { course: 'Deep Learning & Neural Networks', level: 'UG · PG' },
  { course: 'Python Programming & Data Structures', level: 'UG' },
  { course: 'Knowledge Representation & Information Retrieval', level: 'PG' },
  { course: 'Research Methods in AI & Computer Science', level: 'PG · Research' },
];
