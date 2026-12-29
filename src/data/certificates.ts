export type CertCategory = 'All' | 'AI & ML' | 'Internship' | 'Cloud & DB' | 'Security' | 'Hackathon & Career';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertCategory, 'All'>;
  issueDate: string;
  status: 'Verified (Upload image/PDF to preview)' | 'Preview Available';
  credentialId?: string;
  verificationUrl?: string;
  assetPath?: string;
  notes: string;
}

export const CERT_CATEGORIES: CertCategory[] = [
  'All',
  'AI & ML',
  'Internship',
  'Cloud & DB',
  'Security',
  'Hackathon & Career',
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nptel-ml',
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL — IIT Madras',
    category: 'AI & ML',
    issueDate: 'Verified coursework',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Foundational ML theory, supervised/unsupervised learning, and evaluation.',
  },
  {
    id: 'techsaksham',
    title: 'TechSaksham Internship Certificate',
    issuer: 'SAP & Microsoft',
    category: 'Internship',
    issueDate: 'March 2025',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Completed Feb–Mar 2025 applied technology and AI/ML internship program.',
  },
  {
    id: 'dl-tf-pt',
    title: 'Deep Learning with TensorFlow and PyTorch',
    issuer: 'Verified Certificate',
    category: 'AI & ML',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Hands-on neural networks, training workflows, and model evaluation.',
  },
  {
    id: 'infosys-cloud',
    title: 'Cloud Computing',
    issuer: 'Infosys Springboard',
    category: 'Cloud & DB',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Cloud service models, architecture basics, and deployment fundamentals.',
  },
  {
    id: 'mongodb-bootcamp',
    title: 'MongoDB Bootcamp',
    issuer: 'Bootcamp Provider',
    category: 'Cloud & DB',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Document modeling, CRUD operations, and query fundamentals.',
  },
  {
    id: 'sql-bootcamp',
    title: 'SQL Bootcamp',
    issuer: 'Bootcamp Provider',
    category: 'Cloud & DB',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Relational schemas, joins, aggregations, and analytical SQL.',
  },
  {
    id: 'python-bootcamp',
    title: 'Python Bootcamp',
    issuer: 'Bootcamp Provider',
    category: 'AI & ML',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Core Python programming, data structures, and scripting.',
  },
  {
    id: 'netsec',
    title: 'Computer Network and Internet Security',
    issuer: 'Verified Certificate',
    category: 'Security',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Network security fundamentals, protocols, and threat mitigation.',
  },
  {
    id: 'cryptography',
    title: 'Introduction to Cryptography',
    issuer: 'Verified Certificate',
    category: 'Security',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Symmetric/asymmetric encryption, hashing, and cryptographic concepts.',
  },
  {
    id: 'prompt-eng',
    title: 'Prompt Engineering with ChatGPT',
    issuer: 'Verified Certificate',
    category: 'AI & ML',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Structured prompting, evaluation, and practical LLM workflow design.',
  },
  {
    id: 'techfusion-cert',
    title: 'TechFusion 2.0 Hackathon',
    issuer: 'TechFusion 2.0 (Team Vajra Coders)',
    category: 'Hackathon & Career',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Hackathon participation certificate.',
  },
  {
    id: 'manal-career',
    title: 'Manal Foundation Career Labs',
    issuer: 'Manal Foundation',
    category: 'Hackathon & Career',
    issueDate: 'Date on certificate',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Career readiness and professional development program.',
  },
  {
    id: 'tryhackme',
    title: 'TryHackMe Achievements',
    issuer: 'TryHackMe',
    category: 'Security',
    issueDate: 'Ongoing',
    status: 'Verified (Upload image/PDF to preview)',
    notes: 'Practical cybersecurity lab exercises and badges.',
  },
];

export const RESEARCH_ENTRY = {
  title: 'AnesthAI SafeDose — Academic Research Paper (RVIT)',
  venue: 'Associated with RVIT (verify exact venue, title, author list & DOI)',
  status: 'Pending publication verification',
  summary:
    'This section is reserved for the verified AnesthAI SafeDose research manuscript associated with RVIT. Exact paper title, author list, publication venue, date, DOI, and acceptance status should be added once confirmed against the official acceptance letter or proceedings.',
};
