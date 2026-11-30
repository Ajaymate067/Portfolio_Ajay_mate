// ============================================================
// PORTFOLIO DATA — AJAY MATE
// S&AI Assessment & Developer Portfolio
// ============================================================

import React from 'react';
import {
  Code2,
  Globe,
  Brain,
  Wrench,
  BookOpen,
  Mail,
  Cpu,
  Layers,
  Terminal,
  GitPullRequest,
  Award,
  GraduationCap,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

// ---- Personal Info ----
export const personalInfo = {
  name: 'Ajay Mate',
  initials: 'AM',
  role: 'First-Year B.Tech CSE Student | AI & ML Enthusiast | Aspiring Software Engineer',
  tagline: 'Learning by building. Exploring AI systems and software engineering fundamentals.',
  heroIntro:
    'I am a first-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Newton School of Technology, Pune. I enjoy building software projects, exploring AI technologies, solving problems and contributing to open-source projects.',
  aboutBio:
    'I am a first-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Newton School of Technology, Pune.\n\nI am passionate about software development, problem-solving and exploring artificial intelligence. I actively work on personal projects, participate in hackathons and contribute to open-source repositories.\n\nThrough my projects and S&AI contributions, I am learning how real-world software engineering works, including writing understandable code, documenting algorithms, handling edge cases and collaborating through GitHub.\n\nMy goal is to become a strong software engineer, build useful technology and eventually create products that solve meaningful problems.',
  email: 'mateajay6@gmail.com',
  githubUrl: 'https://github.com/Ajaymate067',
  linkedinUrl: 'https://www.linkedin.com/in/ajay-mate-7604ab322/',
  location: 'Pune, Maharashtra, India',
  institution: 'Newton School of Technology',
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Machine Learning',
  currentStatus: 'First Year',
  expectedGraduation: '2030',
  status: 'Available for internships & collaborations',
};

// ---- Social Links ----
export const socialLinks = [
  {
    name: 'GitHub',
    url: personalInfo.githubUrl,
    icon: GithubIcon,
    display: true,
  },
  {
    name: 'LinkedIn',
    url: personalInfo.linkedinUrl,
    icon: LinkedinIcon,
    display: true,
  },
  {
    name: 'Email',
    url: `mailto:${personalInfo.email}`,
    icon: Mail,
    display: true,
  },
];

// ---- Navigation Links ----
export const navLinks = [
  { label: 'About', href: '#about', id: '01' },
  { label: 'Education', href: '#education', id: '02' },
  { label: 'Skills', href: '#skills', id: '03' },
  { label: 'Projects', href: '#projects', id: '04' },
  { label: 'S&AI Contributions', href: '#sai-contributions', id: '05' },
  { label: 'Achievements', href: '#achievements', id: '06' },
  { label: 'Contact', href: '#contact', id: '07' },
];

// ---- Education Section Data ----
export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  branch: string;
  specialization: string;
  currentStatus: string;
  expectedGraduation: string;
  period: string;
  description: string;
  courseworkHighlights: string[];
}

export const educationData: EducationItem = {
  institution: 'Newton School of Technology',
  location: 'Pune, Maharashtra, India',
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Machine Learning',
  currentStatus: 'First Year',
  expectedGraduation: '2030',
  period: '2026 – 2030',
  description:
    'Undergraduate engineering curriculum emphasizing software engineering fundamentals, algorithm design, data structures, and hands-on artificial intelligence and machine learning applications.',
  courseworkHighlights: [
    'Programming in Python, C++, and Java',
    'Data Structures & Algorithmic Problem Solving',
    'AI & Machine Learning Foundations',
    'Object-Oriented Design & Version Control (Git)',
  ],
};

// ---- About Section Data ----
export const aboutData = {
  intro: personalInfo.aboutBio,
  highlights: [
    {
      title: 'Academic & AI Focus',
      desc: 'First-year B.Tech CSE student specializing in AI & ML at Newton School of Technology, Pune.',
      icon: Cpu,
    },
    {
      title: 'Practical Software Building',
      desc: 'Hands-on experience developing web applications, AI vector visualization labs, and interactive interfaces.',
      icon: Layers,
    },
    {
      title: 'Open-Source Learning',
      desc: 'Contributed 10 PRs to S-AI-Projects/algo, focusing on algorithmic documentation, invariant clarity, and boundary tests.',
      icon: Terminal,
    },
  ],
  engineeringValues: [
    'Writing readable, understandable code with clear documentation',
    'First-principles algorithmic reasoning and invariant verification',
    'Handling edge cases, boundary conditions, and regression tests',
    'Collaborative software development via Git branching and pull requests',
  ],
};

// ---- S&AI Open-Source Contributions Data ----
export interface SaiContribution {
  id: string;
  taskId: string;
  title: string;
  prNumber: number;
  prUrl: string;
  contributionPoints: string[];
  category: string;
  status: 'Submitted';
}

export const saiContributionsData = {
  title: 'S&AI Open Source Contributions',
  subtitle:
    'Contributing to open-source software through algorithm documentation, implementation clarity, examples, edge-case handling and testing.',
  originalRepoUrl: 'https://github.com/S-AI-Projects/algo',
  forkRepoUrl: 'https://github.com/Ajaymate067/algo',
  summary:
    'Through these 10 contributions, I worked on algorithm documentation and implementation clarity across dynamic programming, graph algorithms, recursion, sliding windows, scheduling and programming-language fundamentals. My contributions focused on making concepts easier to understand and improving examples, edge-case coverage and testing.',
  prs: [
    {
      id: 'pr-70',
      taskId: 'R61-T001',
      title: 'PHP 8 String Interpolation',
      prNumber: 70,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/70',
      contributionPoints: [
        'Added an executable example.',
        'Explained expected output.',
        'Included an empty-string boundary test.',
      ],
      category: 'Language Fundamentals',
      status: 'Submitted',
    },
    {
      id: 'pr-71',
      taskId: 'R61-T002',
      title: 'Left and Right Sum Differences',
      prNumber: 71,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/71',
      contributionPoints: [
        'Explained the running-sum invariant.',
        'Covered the one-element boundary case.',
      ],
      category: 'Array Invariants',
      status: 'Submitted',
    },
    {
      id: 'pr-72',
      taskId: 'R61-T003',
      title: 'Levenshtein Distance – Dynamic Programming',
      prNumber: 72,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/72',
      contributionPoints: [
        'Explained full-table dynamic programming.',
        'Compared rolling-row DP and memory trade-offs.',
      ],
      category: 'Dynamic Programming',
      status: 'Submitted',
    },
    {
      id: 'pr-73',
      taskId: 'R61-T004',
      title: 'Maximum-Sum Sliding Window',
      prNumber: 73,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/73',
      contributionPoints: [
        'Explained the loop invariant.',
        'Included a window trace.',
        'Covered boundary conditions.',
      ],
      category: 'Sliding Window',
      status: 'Submitted',
    },
    {
      id: 'pr-74',
      taskId: 'R61-T005',
      title: 'Round Robin Scheduling',
      prNumber: 74,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/74',
      contributionPoints: [
        'Removed hidden mutable state.',
        'Improved deterministic behavior across repeated calls.',
      ],
      category: 'Operating Systems & Scheduling',
      status: 'Submitted',
    },
    {
      id: 'pr-75',
      taskId: 'R61-T006',
      title: 'Recursion Performance Comparison',
      prNumber: 75,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/75',
      contributionPoints: [
        'Covered naive recursion.',
        'Explained memoization.',
        'Compared iterative approaches.',
        'Discussed stack-depth considerations.',
      ],
      category: 'Recursion & Memoization',
      status: 'Submitted',
    },
    {
      id: 'pr-76',
      taskId: 'R61-T007',
      title: 'Greedy Graph Coloring',
      prNumber: 76,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/76',
      contributionPoints: [
        'Added a vertex-by-vertex explanation.',
        'Clarified zero-based color assignments.',
      ],
      category: 'Graph Algorithms',
      status: 'Submitted',
    },
    {
      id: 'pr-77',
      taskId: 'R61-T008',
      title: 'Arguments vs Parameters',
      prNumber: 77,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/78', // Note: Check PR link
      contributionPoints: [
        'Explained variadic functions.',
        'Covered empty-input behavior.',
      ],
      category: 'Language Fundamentals',
      status: 'Submitted',
    },
    {
      id: 'pr-78',
      taskId: 'R61-T009',
      title: 'C# Parameter Passing',
      prNumber: 78,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/78',
      contributionPoints: [
        'Explained value-type copies.',
        'Clarified array references.',
      ],
      category: 'Language Fundamentals',
      status: 'Submitted',
    },
    {
      id: 'pr-79',
      taskId: 'R61-T010',
      title: 'Number of Provinces',
      prNumber: 79,
      prUrl: 'https://github.com/S-AI-Projects/algo/pull/79',
      contributionPoints: [
        'Added a DFS walkthrough.',
        'Covered the one-city boundary case.',
        'Included a regression check.',
      ],
      category: 'Graph Algorithms',
      status: 'Submitted',
    },
  ] as SaiContribution[],
};

// Fix PR-77 link: PR 77 corresponds to https://github.com/S-AI-Projects/algo/pull/77
saiContributionsData.prs[7].prUrl = 'https://github.com/S-AI-Projects/algo/pull/77';

// ---- Projects Data ----
export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  purpose: string;
  features?: string[];
  myRole: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  teamNote?: string;
  event?: string;
}

export const projects: Project[] = [
  {
    id: 'vectorverse',
    title: 'VECTORVERSE – Inside the Mind of an LLM',
    tagline:
      'An interactive browser-based AI learning lab that visualizes how Large Language Models process text and represent meaning through vectors.',
    category: 'AI & Machine Learning / Web Application',
    purpose:
      'Demystify foundational Large Language Model concepts for learners by providing real-time, visual, and interactive demonstrations of text tokenization, high-dimensional vector embeddings, semantic distance, and dimensional reduction.',
    features: [
      'Tokenization visualization with real-time token breakdown and ID inspection',
      'Embedding exploration showcasing vector coordinate mapping',
      'Cosine similarity calculation for measuring text semantic closeness',
      'Semantic search across sample corpus using vector proximity',
      'PCA/SVD concept demonstrations for high-dimensional reduction',
      'Interactive 3D vector-space visualization powered by Three.js',
    ],
    myRole:
      'Developed an interactive learning experience connecting tokenization, embeddings, similarity, semantic search and 3D vector visualization.',
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Three.js',
      'React Three Fiber',
      'React Three Drei',
      'Transformers.js',
      'ONNX Runtime Web',
      'js-tiktoken',
      'Framer Motion',
    ],
    liveUrl: 'https://llm-pipelime.vercel.app/',
    githubUrl: 'https://github.com/Ajaymate067/LLM-pipelime',
  },
  {
    id: 'dev-club-hackathon',
    title: 'Dev Club Frontend Hackathon',
    tagline:
      'A frontend project created for a college Software Development Club recruitment hackathon.',
    category: 'Web Development / Hackathon Project',
    purpose:
      'Present a developer community and its activities through a modern, responsive web interface designed during the college Software Development Club recruitment hackathon.',
    features: [
      'Modern responsive developer community interface',
      'Club initiatives, activities, and event schedule presentation',
      'Interactive UI components built with React and Vite',
      'Accessible navigation and dark mode aesthetic',
    ],
    myRole:
      'Frontend development and implementation of the project interface.',
    techStack: [
      'React',
      'JavaScript',
      'React DOM',
      'Vite',
      'Lucide React',
    ],
    liveUrl: 'https://fronted-hackathon-dev-club.vercel.app/',
    githubUrl: 'https://github.com/Ajaymate067/Fronted-Hackathon---Dev-Club',
  },
  {
    id: 'labellens',
    title: 'LabelLens',
    tagline:
      'An AI-powered product-label analysis application designed to help users understand product ingredients through image-based analysis and multilingual explanations.',
    category: 'AI / Computer Vision / Team Hackathon Project',
    purpose:
      'Help everyday consumers decipher confusing and complex packaged product ingredient labels through OCR text extraction and AI-driven multilingual ingredient explanations.',
    features: [
      'Product-label image upload interface',
      'OCR-based text extraction from packaging imagery',
      'Ingredient identification and dietary categorization',
      'Multilingual explanations in plain, accessible language',
      'Safety-oriented product insights and transparency',
    ],
    myRole:
      'Worked as part of a team during the NST ADYPU Hacktoberfest Hack Day. I was responsible for README documentation and preparing Google Slides 1–8 for the project presentation.',
    event: 'Hacktoberfest Hack Day, 24–25 October 2026',
    teamNote:
      'Team project created during the NST ADYPU Hacktoberfest Hack Day. Note: LabelLens is an educational consumer transparency tool; it is not a medical diagnostic tool and does not provide medical advice.',
    techStack: [
      'Python',
      'Streamlit',
      'Google Gemini API / Gemma',
      'Google GenAI SDK',
    ],
    liveUrl: 'https://labellens-gy7f.onrender.com/',
  },
];

// ---- Skills Data ----
export type SkillLevel = 'Fundamentals' | 'Learning' | 'Project Experience';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Core programming languages used in academic coursework and algorithmic practice',
    icon: Code2,
    skills: [
      { name: 'Python', level: 'Fundamentals' },
      { name: 'Java', level: 'Learning' },
      { name: 'C++', level: 'Learning' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Technologies used in building responsive web applications and hackathon interfaces',
    icon: Globe,
    skills: [
      { name: 'HTML', level: 'Project Experience' },
      { name: 'CSS', level: 'Project Experience' },
      { name: 'JavaScript', level: 'Project Experience' },
      { name: 'React', level: 'Project Experience' },
      { name: 'TypeScript', level: 'Project Experience' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI and Machine Learning',
    subtitle: 'Core artificial intelligence and large language model concepts explored through projects',
    icon: Brain,
    skills: [
      { name: 'AI/ML Fundamentals', level: 'Fundamentals' },
      { name: 'Large Language Model Concepts', level: 'Fundamentals' },
      { name: 'Tokenization', level: 'Project Experience' },
      { name: 'Embeddings', level: 'Project Experience' },
      { name: 'Semantic Similarity', level: 'Project Experience' },
      { name: 'Vector Search Concepts', level: 'Project Experience' },
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    subtitle: 'Essential developer toolchain, modern IDEs, and AI-assisted workflows',
    icon: Wrench,
    skills: [
      { name: 'Git', level: 'Fundamentals' },
      { name: 'GitHub', level: 'Project Experience' },
      { name: 'VS Code', level: 'Project Experience' },
      { name: 'Vite', level: 'Project Experience' },
      { name: 'Antigravity', level: 'Fundamentals' },
      { name: 'Codex', level: 'Learning' },
      { name: 'Claude Code', level: 'Learning' },
    ],
  },
];

// ---- Achievements & Experience Data ----
export interface AchievementItem {
  id: string;
  title: string;
  role: string;
  date: string;
  summary: string;
  details: string[];
  link?: {
    label: string;
    url: string;
  };
}

export const achievementsData: AchievementItem[] = [
  {
    id: 'sai-open-source',
    title: 'S&AI Open-Source Contributions',
    role: 'Open-Source Contributor',
    date: '2026',
    summary:
      'Submitted 10 pull requests to the S-AI-Projects/algo repository focusing on algorithm explanations, documentation, examples, and edge cases.',
    details: [
      'Documented algorithm invariants across dynamic programming, graph algorithms, and sliding windows.',
      'Added boundary-case tests (single-element arrays, empty strings, one-city graph cases).',
      'Demonstrated collaborative open-source workflow through GitHub pull requests.',
    ],
    link: {
      label: 'View S&AI Algorithm Repository',
      url: 'https://github.com/S-AI-Projects/algo',
    },
  },
  {
    id: 'hacktoberfest-hack-day',
    title: 'Hacktoberfest Hack Day',
    role: 'Team Member (Documentation & Presentation)',
    date: '24–25 October 2026',
    summary:
      'Participated in the NST ADYPU Hacktoberfest Hack Day, collaborating with a team on LabelLens, an AI-powered product label analysis tool.',
    details: [
      'Collaborated in a fast-paced team hackathon environment at NST ADYPU.',
      'Responsible for drafting the complete GitHub README documentation.',
      'Authored and organized Google Slides 1–8 for the team presentation pitch.',
    ],
  },
  {
    id: 'dev-club-hackathon-exp',
    title: 'Dev Club Frontend Hackathon',
    role: 'Frontend Developer',
    date: '2026',
    summary:
      'Participated in a college frontend hackathon organized for the Software Development Club recruitment activity.',
    details: [
      'Engineered an interactive, responsive frontend application representing a developer club community.',
      'Utilized React, Vite, and Lucide React to create accessible UI components.',
      'Showcased practical frontend skills under recruitment hackathon timelines.',
    ],
  },
];


// ---- Legacy Journey Items Support ----
export interface JourneyItem {
  id: string;
  date: string;
  title: string;
  description: string;
  icon: string;
  type: 'education' | 'project' | 'achievement' | 'learning';
}

export const journeyItems: JourneyItem[] = [
  {
    id: 'j1',
    date: '2026',
    title: 'Newton School of Technology',
    description: 'Enrolled in B.Tech CSE specializing in Artificial Intelligence & Machine Learning.',
    icon: '🎓',
    type: 'education',
  },
  {
    id: 'j2',
    date: '2026',
    title: 'S&AI Open-Source Contributions',
    description: 'Submitted 10 PRs to S-AI-Projects/algo for algorithms and documentation.',
    icon: '🚀',
    type: 'achievement',
  },
  {
    id: 'j3',
    date: '2026',
    title: 'Hackathons & AI Projects',
    description: 'Developed VectorVerse and collaborated on LabelLens at Hacktoberfest Hack Day.',
    icon: '⚡',
    type: 'project',
  },
];
