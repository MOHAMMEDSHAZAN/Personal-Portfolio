export interface TimelineEntry {
  id: string;
  type: 'Education' | 'Internship' | 'Hackathon' | 'Achievement';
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
    id: 'ksit-be', type: 'Education', title: 'B.E. in Computer Science and Engineering',
    organization: 'K. S. Institute of Technology (VTU)', period: '2023 – 2027 (Expected)', location: 'Bengaluru, Karnataka, India',
    badge: '9.27 CGPA (through Sem 6)', summary: 'Final-year undergraduate studying Computer Science and Engineering.',
    highlights: ['Core coursework: DSA, OOP, DBMS, Operating Systems and Computer Networks.', 'Major academic project: AnesthAI SafeDose.'],
  },
  {
    id: 'ncdte-2026', type: 'Achievement', title: 'NCDTE’26 Research Paper Presentation',
    organization: 'RVITM, Bengaluru', period: '4 December 2026', badge: 'Conference presentation',
    summary: 'Presented the AnesthAI SafeDose academic research paper, as stated in my résumé.',
    highlights: ['AnesthAI SafeDose: Anesthesia Dose Calculation and Safety Support System.'],
  },
  {
    id: 'techfusion-2', type: 'Hackathon', title: 'TechFusion 2.0 Hackathon',
    organization: 'DSATM · Team Vajra Coders', period: 'April 2026', badge: 'Team leader',
    summary: 'Led the team in designing a solution, coordinating tasks and problem-solving, as stated in my résumé.',
    highlights: ['Original participation certificate is available in the certificates gallery.'],
  },
  {
    id: 'manal-career', type: 'Achievement', title: 'Career Labs · Professional Development',
    organization: 'Manal Foundation', period: '2026', badge: 'Participation & excellence',
    summary: 'Attended Career Labs sessions and received a Certificate of Excellence for website design project submission.',
    highlights: ['Original participation and excellence certificates are available in the gallery.'],
  },
  {
    id: 'puc', type: 'Education', title: 'Pre-University Course',
    organization: 'Shantiniketan PU College, Ramanagara', period: '2023', badge: '90.33%',
    summary: 'Department of Pre-University Education, Karnataka.',
    highlights: ['Completed PUC with 90.33%, as listed in my résumé.'],
  },
];
