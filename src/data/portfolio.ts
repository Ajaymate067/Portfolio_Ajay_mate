// ============================================================
// PORTFOLIO DATA — AJAY MATE
// Developer Command Centre & Editorial Portfolio
// ============================================================

import React from 'react';
import {
  Code2,
  Brain,
  Terminal,
  Sparkles,
  PanelsTopLeft,
  Monitor,
  GitBranch,
  Bot,
  GraduationCap,
  Mail,
  Cpu,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

// ---- Personal Info ----
export const personalInfo = {
  name: 'Ajay Mate',
  initials: 'AM',
  role: 'First-Year CSE Student | AI & ML Enthusiast | Aspiring Software Engineer',
  tagline: 'Learning by building. Exploring AI, software, and new ideas.',
  description:
    "I'm a first-year Computer Science Engineering student at Newton School of Technology, specializing in AI & ML. I've learned Python and command-line fundamentals, and explored AI-assisted development through Vibe Coding. I'm now expanding my skills in Data Structures & Algorithms, Java, C++, and frontend development. I enjoy building projects, participating in hackathons, and exploring new technologies.",
  email: 'mateajay6@gmail.com',
  location: 'Pune, India',
  university: 'Newton School of Technology',
  degree: 'BTech — Computer Science Engineering',
  specialization: 'Artificial Intelligence & Machine Learning',
  yearOfStudy: 'First-Year Student',
  expectedGraduation: '2026–2030 (Expected)',
  status: 'First-year undergraduate · Learning by building',
  resumeUrl: '',
};

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Ajaymate067',
    icon: GithubIcon,
    display: true,
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ajay-mate-7604ab322/',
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

// ---- Navigation ----
export const navLinks = [
  { label: 'About', href: '#about', id: '01' },
  { label: 'Projects', href: '#projects', id: '02' },
  { label: 'Skills', href: '#skills', id: '03' },
  { label: 'Contact', href: '#contact', id: '04' },
];

// ---- About Section Data ----
export const aboutData = {
  intro:
    "I'm Ajay Mate, a first-year BTech Computer Science Engineering student at Newton School of Technology, specializing in Artificial Intelligence and Machine Learning. I've learned Python and command-line fundamentals, and explored AI-assisted development through Vibe Coding. I'm currently expanding my knowledge of Data Structures & Algorithms, Java, C++, and frontend development.",
  philosophy:
    'I enjoy experimenting with AI-assisted development, creating web applications, and participating in hackathons. My goal is to strengthen my software engineering fundamentals and build innovative projects that solve real-world problems.',
  highlights: [
    {
      title: 'Curious Learner',
      desc: 'Building a strong foundation in computer science and software engineering.',
      icon: Cpu,
    },
    {
      title: 'Learning by Building',
      desc: 'Practicing interface design and frontend development through projects and hackathons.',
      icon: GraduationCap,
    },
    {
      title: 'Exploring AI & ML',
      desc: 'Experimenting with AI-assisted development and new technologies.',
      icon: Brain,
    },
  ],
  currentlyExploring: [
    'Data Structures & Algorithms',
    'Java and C++',
    'Frontend development',
  ],
};

// ---- Skills Data ----
export interface SkillItem {
  name: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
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
    id: 'learned',
    title: 'Learned Skills',
    subtitle: 'Foundational programming knowledge learned so far',
    icon: Code2,
    skills: [
      { name: 'Python', tag: 'Programming fundamentals', icon: Code2 },
      { name: 'Command Line / Terminal', tag: 'Command-line fundamentals', icon: Terminal },
      { name: 'Vibe Coding', tag: 'AI-assisted development basics', icon: Sparkles },
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    subtitle: 'Skills in active study and hands-on exploration',
    icon: Brain,
    skills: [
      { name: 'Data Structures & Algorithms', tag: 'Problem-solving and algorithms', icon: Brain },
      { name: 'Java', tag: 'Currently learning', icon: Code2 },
      { name: 'C++', tag: 'Currently learning', icon: Code2 },
      { name: 'Frontend Development', tag: 'Improving through projects and hackathons', icon: PanelsTopLeft },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Tools used or being explored in my workflow',
    icon: Terminal,
    skills: [
      { name: 'VS Code', tag: 'Editor', icon: Monitor },
      { name: 'Git', tag: 'Version control', icon: GitBranch },
      { name: 'GitHub', tag: 'Code hosting', icon: GithubIcon },
      { name: 'AI Coding Assistants', tag: 'Exploring', icon: Bot },
    ],
  },
];

// ---- Projects Data ----
export interface Project {
  id: string;
  title: string;
  category: string;
  status: 'Hackathon';
  description: string;
  learned: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  event?: string;
  previewImage?: string;
}

export const projects: Project[] = [
  {
    id: 'dev-club-frontend-hackathon',
    title: 'Dev Club Frontend Hackathon',
    category: 'College Dev Club Hackathon',
    status: 'Hackathon',
    description:
      'A frontend website built for a college Dev Club hackathon, helping me gain practical experience in interface design, web development, and responsive layouts.',
    learned: 'Gained practical experience designing and building a responsive frontend interface.',
    techStack: [],
    githubUrl: 'https://github.com/Ajaymate067/Fronted-Hackathon---Dev-Club',
    liveUrl: 'https://fronted-hackathon-dev-club.vercel.app/',
  },
  {
    id: 'labellens',
    title: 'LabelLens — AI-Powered Product Label Analyzer',
    category: 'AI-Powered Web Application',
    status: 'Hackathon',
    event: 'Hacktoberfest Hack Day',
    description:
      'An AI-powered product label analysis web application developed during a team hackathon. It helps users understand product labels, ingredients, and relevant warnings through image analysis.',
    learned: 'Collaborated on a team hackathon project exploring product-label image analysis.',
    techStack: [],
    liveUrl: 'https://labellens-gy7f.onrender.com/',
  },
];


// ---- Journey / Timeline ----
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
    date: '2026–2030 (Expected)',
    title: 'BTech at Newton School of Technology',
    description: 'First-year Computer Science Engineering student specializing in AI & ML.',
    icon: '🎓',
    type: 'education',
  },
  {
    id: 'j2',
    date: 'Currently learning',
    title: 'Growing Technical Foundations',
    description: 'Learned Python; currently developing skills in DSA, Java, C++, command-line tools, AI-assisted development, and frontend work.',
    icon: '💻',
    type: 'learning',
  },
  {
    id: 'j3',
    date: 'Hackathon projects',
    title: 'Building with Teams',
    description: 'Built a frontend website for a college Dev Club hackathon and worked on LabelLens during Hacktoberfest Hack Day.',
    icon: '⚡',
    type: 'project',
  },
];
