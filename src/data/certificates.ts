export type CertCategory = 'All' | 'AI & ML' | 'Cloud & DB' | 'Security' | 'Development' | 'Hackathon & Career';
export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertCategory, 'All'>;
  issueDate: string;
  status: 'Original certificate';
  assetPath: string;
  notes: string;
}
export const CERT_CATEGORIES: CertCategory[] = ['All', 'AI & ML', 'Cloud & DB', 'Security', 'Development', 'Hackathon & Career'];

const cert = (id: string, title: string, issuer: string, category: CertificateItem['category'], issueDate: string, notes: string): CertificateItem => ({
  id, title, issuer, category, issueDate, status: 'Original certificate', assetPath: `/certificates/${id}.webp`, notes,
});

export const CERTIFICATES: CertificateItem[] = [
  cert('nptel-big-data', 'Big Data Computing', 'NPTEL · IIT Kanpur', 'Cloud & DB', 'August–October 2026', 'Elite certification · 72% consolidated score · 8-week NPTEL course.'),
  cert('nptel-ml', 'Introduction to Machine Learning', 'NPTEL · IIT Madras', 'AI & ML', 'January–April 2026', '12-week NPTEL online certification.'),
  cert('dl-tf-pt', 'Deep Learning with Tensorflow and Pytorch', 'Simplilearn SkillUp', 'AI & ML', '9 May 2026', 'Course completion.'),
  cert('prompt-eng', 'Prompt Engineering with ChatGPT', 'Simplilearn SkillUp', 'AI & ML', '27 March 2026', 'Course completion.'),
  cert('infosys-cloud', 'Cloud Computing', 'Infosys Springboard', 'Cloud & DB', '19 March 2026', 'Course completion.'),
  cert('mongodb-bootcamp', 'MongoDB Bootcamp', 'LetsUpgrade', 'Cloud & DB', '23–27 September 2024', 'Five-day bootcamp completion.'),
  cert('sql-bootcamp', 'SQL Bootcamp', 'LetsUpgrade', 'Cloud & DB', '27–29 January 2025', 'Three-day bootcamp completion.'),
  cert('python-bootcamp', 'Python Bootcamp', 'LetsUpgrade', 'Development', '23–25 January 2025', 'Three-day bootcamp completion.'),
  cert('netsec', 'Computer Network & Internet Security', 'Infosys Springboard', 'Security', '17 November 2025', 'Course completion.'),
  cert('cryptography', 'Introduction to Cryptography for Beginners', 'Simplilearn SkillUp', 'Security', '9 October 2026', 'Course completion.'),
  cert('java-servlets', 'Java Servlet Basics and JSP 101', 'Simplilearn SkillUp', 'Development', '14 April 2026', 'Course completion.'),
  cert('big-data', 'Big Data 101', 'Infosys Springboard', 'Cloud & DB', '6 November 2026', 'Course completion.'),
  cert('techfusion-cert', 'TechFusion 2.0 Hackathon', 'Dayananda Sagar Academy of Technology and Management', 'Hackathon & Career', 'April 2026', 'Certificate of participation · Team Vajra Coders.'),
  cert('manal-excellence', 'AI for Everyone: Certificate of Excellence', 'Manal Foundation Career Labs', 'Hackathon & Career', 'August 2026', 'Recognition for participation and successful submission of the website design project.'),
];

export const RESEARCH_ENTRY = {
  title: 'AnesthAI SafeDose: Anesthesia Dose Calculation and Safety Support System',
  venue: 'National Conference on Digital Technology & Engineering (NCDTE’26), RVITM, Bengaluru — 4 December 2026',
  status: 'Conference presentation',
  summary: 'Authored and presented this academic research paper as listed in my resume. No journal publication or DOI is claimed.',
};
