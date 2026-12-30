export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  caption: string;
  detailTitle: string;
  description: string;
  highlights: string[];
  status: 'Completed' | 'Current' | 'Expected';
  evidence?: { src: string; alt: string; caption: string; href: string };
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'foundation',
    period: '2023',
    title: 'The beginning',
    caption: 'PUC → engineering',
    detailTitle: 'From pre-university to Computer Science and Engineering',
    description: 'Completed my Pre-University Course at Shantiniketan PU College, Ramanagara, and began my Bachelor of Engineering at K. S. Institute of Technology, Bengaluru (VTU).',
    highlights: ['PUC: 90.33%', 'B.E. Computer Science and Engineering · 2023–2027 (expected)'],
    status: 'Completed',
  },
  {
    id: 'core',
    period: '2024–2025',
    title: 'Building foundations',
    caption: 'Programming & databases',
    detailTitle: 'Growing my technical toolkit',
    description: 'Developed a foundation in programming, data structures, databases and core computer science through coursework and certified learning.',
    highlights: ['September 2024 · MongoDB Bootcamp', 'January 2025 · Python and SQL Bootcamps', 'November 2025 · Computer Network & Internet Security'],
    status: 'Completed',
    evidence: { src: '/certificates/python-bootcamp.webp', alt: 'Original Python Bootcamp certificate', caption: 'Python Bootcamp · January 2025', href: '#achievements' },
  },
  {
    id: 'applied',
    period: 'Apr–Oct 2026',
    title: 'Learning by building',
    caption: 'Hackathon & certifications',
    detailTitle: 'Turning coursework into practical experience',
    description: 'Led Team Vajra Coders at TechFusion 2.0 and strengthened my AI, data engineering and professional skills through practical projects and certified coursework.',
    highlights: ['TechFusion 2.0 · Team leader, April 2026', 'NPTEL Introduction to Machine Learning · IIT Madras', 'Manal Foundation Career Labs · Certificate of Excellence, August 2026', 'NPTEL Big Data Computing · IIT Kanpur · Elite, 72%'],
    status: 'Completed',
    evidence: { src: '/certificates/nptel-big-data.webp', alt: 'Original NPTEL Big Data Computing certificate', caption: 'NPTEL Big Data Computing · Elite', href: '#achievements' },
  },
  {
    id: 'research',
    period: 'Dec 2026',
    title: 'Final-year milestone',
    caption: 'Research & seventh semester',
    detailTitle: 'Research, engineering and seventh semester completed',
    description: 'Presented my AnesthAI SafeDose academic research paper at NCDTE’26, RVITM, Bengaluru, on 4 December 2026. I have now completed the seventh semester of my engineering degree.',
    highlights: ['AnesthAI SafeDose · academic decision-support prototype', '9.27 CGPA through the sixth semester', 'Seventh semester completed · final year of B.E.'],
    status: 'Current',
    evidence: { src: '/projects/anesthai-dashboard.webp', alt: 'Actual AnesthAI SafeDose dashboard interface', caption: 'AnesthAI SafeDose · actual project interface', href: '/projects/anesthai-safedose' },
  },
  {
    id: 'next',
    period: '2027',
    title: 'The next chapter',
    caption: 'Graduation & career',
    detailTitle: 'Preparing for my software engineering career',
    description: 'Expected to graduate in 2027. I am seeking opportunities to apply my software engineering, full-stack development and AI/ML skills to meaningful real-world problems.',
    highlights: ['Expected B.E. graduation · 2027', 'Open to graduate roles and internships', 'Focus: Java, Python, full-stack development and AI/ML'],
    status: 'Expected',
  },
];
