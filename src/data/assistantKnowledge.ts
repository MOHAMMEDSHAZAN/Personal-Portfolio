export interface KnowledgeEntry {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
}

export const SUGGESTED_QUESTIONS = [
  "What is Shazan's strongest project?",
  'What technologies does he work with?',
  'Explain AnesthAI SafeDose.',
  'Does he have Java development experience?',
  'Show his AI and ML projects.',
  'How can I contact him?',
];

export const ASSISTANT_KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: 'strongest-project',
    question: "What is Shazan's strongest project?",
    keywords: ['strongest', 'best', 'flagship', 'major', 'top project', 'portfolio highlight'],
    answer:
      "Shazan's flagship academic project is AnesthAI SafeDose — a full-stack clinical decision-support prototype combining Python, FastAPI, React, TypeScript, SQLite, scikit-learn, XGBoost, and Explainable AI using VitalDB, MIMIC-IV, and MIT-BIH Arrhythmia datasets. His strongest deployed enterprise systems project is OpsSentinel AI (AIOps/SRE/DevSecOps).",
  },
  {
    id: 'technologies',
    question: 'What technologies does he work with?',
    keywords: ['tech', 'stack', 'technologies', 'languages', 'skills', 'tools', 'framework'],
    answer:
      'Core languages: Java, Python, TypeScript, SQL. Frontend: React, HTML5, CSS3, Tailwind CSS, Vite. Backend: FastAPI, SQLAlchemy, Pydantic, JWT, Spring Boot (CrisisVerse AI). AI/ML: scikit-learn, XGBoost, NumPy, Pandas, Explainable AI (currently expanding Deep Learning/PyTorch). Databases: MySQL, SQLite, PostgreSQL. Tooling: Git, GitHub Actions, Docker, Pytest, Vitest, Playwright.',
  },
  {
    id: 'anesthai',
    question: 'Explain AnesthAI SafeDose.',
    keywords: ['anesthai', 'safedose', 'anesthesia', 'medical', 'healthcare', 'vitaldb', 'mimic'],
    answer:
      'AnesthAI SafeDose is an academic clinical decision-support prototype assisting with patient management, preoperative ASA & airway assessment, anesthesia dose calculations, intraoperative monitoring, clinical risk prediction, safety alerts, PACU recovery, and Explainable AI. Important: it is strictly an academic research and clinician-support prototype, not an approved medical device or autonomous prescribing system.',
  },
  {
    id: 'java',
    question: 'Does he have Java development experience?',
    keywords: ['java', 'spring', 'spring boot', 'servlet', 'jdbc', 'oop'],
    answer:
      'Yes. Java is one of his core programming languages. He used Java and Spring Boot in CrisisVerse AI (an interactive 3D disaster-response simulation platform) and built Advanced Java EventApp using Java Servlets, JDBC, and relational SQL storage, alongside OOP and DSA coursework.',
  },
  {
    id: 'ai-ml',
    question: 'Show his AI and ML projects.',
    keywords: ['ai', 'ml', 'machine learning', 'deep learning', 'artificial intelligence', 'lstm'],
    answer:
      'Public AI/ML projects: AnesthAI SafeDose (clinical decision support), OpsSentinel AI (anomaly detection & RCA), CrisisVerse AI (3D simulation & optimization), and TradeSphere (LSTM & Linear Regression stock analytics). Academic/private research includes RetinaGuard AI (SIH 2026), HeartCheck DL, ALS Voice Screening, PhotoWise AI, CodeImpact AI, and TestPilot AI.',
  },
  {
    id: 'contact',
    question: 'How can I contact him?',
    keywords: ['contact', 'email', 'hire', 'reach', 'linkedin', 'github', 'location'],
    answer:
      'You can reach Mohammed Shazan via email at mohammedshazan888@gmail.com, connect on LinkedIn (linkedin.com/in/mohammed-shazan-6ab031179/), or explore his public repositories on GitHub (github.com/MOHAMMEDSHAZAN). He is based in Bengaluru, Karnataka, India.',
  },
  {
    id: 'education',
    question: 'What is his educational background?',
    keywords: ['education', 'college', 'degree', 'cgpa', 'ksit', 'vtu', 'graduation', '2027'],
    answer:
      'Mohammed Shazan is a final-year B.E. Computer Science and Engineering student at K. S. Institute of Technology, Bengaluru (Visvesvaraya Technological University), graduating in 2027 with a 9.27 CGPA through the sixth semester.',
  },
  {
    id: 'internship',
    question: 'Does he have internship experience?',
    keywords: ['internship', 'experience', 'sap', 'microsoft', 'techsaksham', 'work'],
    answer:
      'He completed the SAP & Microsoft TechSaksham Virtual Internship from February to March 2025, focusing on applied AI/ML, cloud readiness, and practical software engineering fundamentals. He does not claim fabricated corporate full-time employment.',
  },
];

export function queryKnowledgeBase(rawQuery: string): KnowledgeEntry | null {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return null;

  let best: { entry: KnowledgeEntry; score: number } | null = null;
  for (const entry of ASSISTANT_KNOWLEDGE) {
    let score = 0;
    if (entry.question.toLowerCase().includes(q)) score += 5;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += 2;
      else if (kw.split(' ').some((part) => part.length > 2 && q.includes(part))) score += 1;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { entry, score };
    }
  }
  return best ? best.entry : null;
}
