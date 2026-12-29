export interface TimelineEntry {
  id: string;
  type: 'Education' | 'Internship' | 'Hackathon';
  title: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  badge?: string;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'ksit-be',
    type: 'Education',
    title: 'B.E. in Computer Science and Engineering',
    organization: 'K. S. Institute of Technology (VTU)',
    period: '2023 – 2027 (Expected)',
    location: 'Bengaluru, Karnataka, India',
    badge: '9.27 CGPA (through Sem 6)',
    summary:
      'Final-year undergraduate specializing in Computer Science and Engineering under Visvesvaraya Technological University.',
    highlights: [
      'Cumulative GPA: 9.27 through the sixth semester.',
      'Core coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, and Software Engineering.',
      'Major academic project: AnesthAI SafeDose — perioperative clinical decision-support prototype.',
    ],
  },
  {
    id: 'sih-2026',
    type: 'Hackathon',
    title: 'Smart India Hackathon 2026',
    organization: 'Team Blue Shark',
    period: '2026',
    badge: 'Participant',
    summary:
      'Collaborated with Team Blue Shark on RetinaGuard AI, a healthcare AI research concept exploring diabetic retinopathy screening workflows.',
    highlights: [
      'Focused on problem framing, ML pipeline architecture, and responsible clinical triage design.',
      'Note: Listed as participation; no unverified finalist or winner claims are made.',
    ],
  },
  {
    id: 'techfusion-2',
    type: 'Hackathon',
    title: 'TechFusion 2.0 Hackathon',
    organization: 'Team Vajra Coders',
    period: '2025 – 2026',
    badge: 'Participant',
    summary:
      'Built and pitched collaborative engineering prototypes as a member of Team Vajra Coders under timed hackathon constraints.',
    highlights: [
      'Contributed to full-stack engineering, rapid prototyping, and technical presentation.',
      'Certificate available in the verified certifications gallery slot.',
    ],
  },
  {
    id: 'techsaksham-2025',
    type: 'Internship',
    title: 'SAP & Microsoft TechSaksham Internship',
    organization: 'SAP & Microsoft (Edunet Foundation)',
    period: 'February – March 2025',
    badge: 'Virtual Internship',
    summary:
      'Completed the TechSaksham virtual internship program focused on applied AI/ML, cloud readiness, and practical software engineering fundamentals.',
    highlights: [
      'Completed guided technical learning modules and hands-on project implementation.',
      'Applied Python and ML fundamentals to structured real-world problem solving.',
      'Completion certificate asset ready to be linked in public/certificates/.',
    ],
  },
];
