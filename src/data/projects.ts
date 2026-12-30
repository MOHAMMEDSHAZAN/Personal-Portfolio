export type ProjectCategory =
  | 'All Projects'
  | 'Full-Stack'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Healthcare'
  | 'DevOps'
  | 'Developer Tools'
  | 'FinTech'
  | 'Education'
  | 'Java';

export type ProjectVisibility = 'Public' | 'Private (Sanitized Case Study)' | 'Source not publicly available';

export interface ArchitectureLayer {
  label: string;
  items: string[];
  accent: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filters: Exclude<ProjectCategory, 'All Projects'>[];
  featured: boolean;
  visibility: ProjectVisibility;
  status: string;
  disclaimer?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  liveDemoNote?: string;
  accentPrimary: string;
  accentSecondary: string;
  summary: string;
  problemStatement: string;
  objectives: string[];
  contributions: string[];
  keyFeatures: string[];
  technologies: string[];
  datasets?: string[];
  challenges: string[];
  solutions: string[];
  testingNotes: string;
  limitations: string[];
  futureImprovements: string[];
  architecture: ArchitectureLayer[];
  workflow: string[];
  visualType:
    | 'anesthai'
    | 'opssentinel'
    | 'codeimpact'
    | 'testpilot'
    | 'crisisverse'
    | 'fintech'
    | 'tradesphere'
    | 'generic';
}

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All Projects',
  'Full-Stack',
  'Artificial Intelligence',
  'Machine Learning',
  'Healthcare',
  'DevOps',
  'Developer Tools',
  'FinTech',
  'Education',
  'Java',
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: 'anesthai-safedose',
    title: 'AnesthAI SafeDose',
    subtitle: 'Academic Clinical Decision-Support Platform for Perioperative Care',
    categoryLabel: 'Healthcare AI / Major Academic Project',
    filters: ['Full-Stack', 'Artificial Intelligence', 'Machine Learning', 'Healthcare'],
    featured: true,
    visibility: 'Public',
    status: 'Academic Prototype (Active)',
    disclaimer:
      'Academic research and clinician-support prototype only — NOT an approved medical device, diagnostic tool, or autonomous prescribing system.',
    githubUrl: 'https://github.com/MOHAMMEDSHAZAN/AnesthAI-SafeDose',
    accentPrimary: '#2563EB',
    accentSecondary: '#22D3EE',
    summary:
      'An academic clinical decision-support platform assisting with anesthesia dose calculations, perioperative risk assessment, clinical safety checks, and physiological monitoring.',
    problemStatement:
      'Perioperative anesthesia workflows require rapid synthesis of patient demographics, airway risk, ASA classification, drug interactions, and live physiological signals. Manual cross-checking under pressure increases cognitive load.',
    objectives: [
      'Provide structured preoperative assessment, ASA classification, and airway evaluation workflows.',
      'Assist clinicians with weight- and patient-context-aware anesthesia dose calculation references.',
      'Combine tabular ML risk modeling with interpretable Explainable AI feature views.',
      'Integrate physiological dataset pipelines (VitalDB, MIMIC-IV, MIT-BIH Arrhythmia) for academic evaluation.',
    ],
    contributions: [
      'Designed the full-stack React + TypeScript frontend and FastAPI backend API architecture.',
      'Built structured modules for patient management, preoperative scoring, intraoperative monitoring, and PACU recovery.',
      'Integrated scikit-learn and XGBoost risk assessment pipelines with safety alert checks.',
    ],
    keyFeatures: [
      'Patient management & preoperative assessment',
      'ASA classification & airway assessment',
      'Drug calculation support & safety alerts',
      'Intraoperative monitoring & ECG waveform visualization',
      'Clinical risk prediction & Explainable AI views',
      'PACU recovery tracking & clinical analytics',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'scikit-learn', 'XGBoost'],
    datasets: ['VitalDB', 'MIMIC-IV', 'MIT-BIH Arrhythmia Database'],
    challenges: [
      'Harmonizing heterogeneous clinical features from multiple research datasets.',
      'Presenting probabilistic ML outputs responsibly without implying clinical authority.',
      'Keeping real-time style monitoring views responsive across desktop and tablet screens.',
    ],
    solutions: [
      'Separated dataset preprocessing, inference pipelines, and API validation using Pydantic schemas.',
      'Added explicit academic prototype notices, human-in-the-loop wording, and interpretable feature factors.',
      'Built modular React clinical panels with clear alert hierarchy (info, warning, critical).',
    ],
    testingNotes:
      'API routes and calculation logic are verified through automated Python checks and manual scenario walkthroughs; clinical validation has not been conducted.',
    limitations: [
      'Not cleared by any medical regulatory authority.',
      'Requires human clinician review for every calculation and alert.',
      'Evaluated solely on retrospective research datasets and synthetic demo cases.',
    ],
    futureImprovements: [
      'Expanded multi-center retrospective evaluation and calibration curves.',
      'Role-scoped audit logging and FHIR interoperability exploration.',
    ],
    architecture: [
      {
        label: 'Clinical UI Layer',
        items: ['React + TypeScript', 'Pre-op / Intra-op / PACU', 'ECG & Vitals Monitor'],
        accent: '#22D3EE',
      },
      {
        label: 'API & Safety Layer',
        items: ['FastAPI REST Services', 'Pydantic Validation', 'Rule-Based Safety Alerts'],
        accent: '#2563EB',
      },
      {
        label: 'ML & Data Layer',
        items: ['scikit-learn & XGBoost', 'Explainable AI Factors', 'SQLite + VitalDB / MIMIC-IV'],
        accent: '#6366F1',
      },
    ],
    workflow: [
      'Patient intake & vitals',
      'Pre-op ASA & airway scoring',
      'Dose calculation & safety check',
      'Intra-op monitoring & risk alerts',
      'PACU recovery summary',
    ],
    visualType: 'anesthai',
  },
  {
    slug: 'opssentinel-ai',
    title: 'OpsSentinel AI',
    subtitle: 'AI-Powered AIOps, SRE & DevSecOps Reliability Platform',
    categoryLabel: 'Enterprise Software / DevOps / DevSecOps',
    filters: ['Full-Stack', 'Artificial Intelligence', 'DevOps'],
    featured: true,
    visibility: 'Public',
    status: 'Deployed Demo',
    githubUrl: 'https://github.com/MOHAMMEDSHAZAN/OpsSentinel-AI',
    liveDemoUrl: 'https://opssentinel-ai-shazan.onrender.com/',
    liveDemoNote: 'Hosted on Render free tier — initial wake-up may take a few seconds.',
    accentPrimary: '#14B8A6',
    accentSecondary: '#22D3EE',
    summary:
      'An open-source AIOps and SRE platform unifying observability, anomaly detection, root cause analysis, DevSecOps scanning, SLO management, FinOps analytics, and human-approved remediation.',
    problemStatement:
      'Modern engineering teams juggle disconnected dashboards for logs, metrics, security scans, SLO burn rates, and cloud costs, slowing incident triage and increasing MTTR.',
    objectives: [
      'Unify service health, logs, incidents, and SLO monitoring in a single operational view.',
      'Surface anomaly signals and correlated root-cause hypotheses.',
      'Require explicit human approval before executing automated remediation playbooks.',
    ],
    contributions: [
      'Architected the FastAPI + SQLAlchemy backend and React + TypeScript monitoring console.',
      'Implemented incident correlation, SLO/SLA tracking, FinOps dashboards, and DevSecOps checks.',
      'Containerized the stack with Docker and configured GitHub Actions CI workflows.',
    ],
    keyFeatures: [
      'Real-time infrastructure & service health monitoring',
      'Log intelligence & incident correlation',
      'Anomaly detection & root cause analysis',
      'DevSecOps scanning & deployment risk analysis',
      'SLO/SLA monitoring & FinOps analytics',
      'Human-approved remediation workflows & reporting',
    ],
    technologies: [
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'SQLAlchemy',
      'Prometheus',
      'OpenTelemetry',
      'Docker',
      'GitHub Actions',
    ],
    challenges: [
      'Correlating noisy telemetry events into concise incident timelines.',
      'Balancing automated remediation speed with operational safety guardrails.',
    ],
    solutions: [
      'Introduced explicit approval gates and audit-ready reporting for remediation steps.',
      'Structured backend telemetry endpoints with OpenTelemetry-aligned concepts and clean PostgreSQL schemas.',
    ],
    testingNotes:
      'Verified with API integration checks, Docker builds, and live deployment smoke testing on Render.',
    limitations: [
      'Live demo uses simulated/seeded service telemetry rather than live enterprise production clusters.',
    ],
    futureImprovements: [
      'Pluggable webhook integrations for PagerDuty/Slack.',
      'Historical incident replay for SRE training scenarios.',
    ],
    architecture: [
      {
        label: 'Observability Sources',
        items: ['Prometheus Metrics', 'OpenTelemetry Traces', 'Service Logs & Scans'],
        accent: '#14B8A6',
      },
      {
        label: 'Intelligence Core',
        items: ['FastAPI Engine', 'Anomaly Detection', 'RCA & FinOps Analytics'],
        accent: '#22D3EE',
      },
      {
        label: 'Safety & Persistence',
        items: ['Human-Approved Playbooks', 'PostgreSQL + SQLAlchemy', 'React SRE Console'],
        accent: '#2563EB',
      },
    ],
    workflow: [
      'Ingest telemetry & logs',
      'Detect anomalies',
      'Correlate incident & RCA',
      'Review DevSecOps & SLO impact',
      'Approve safe remediation',
    ],
    visualType: 'opssentinel',
  },
  {
    slug: 'codeimpact-ai',
    title: 'CodeImpact AI',
    subtitle: 'Code Change Impact Analysis & Developer Intelligence Platform',
    categoryLabel: 'Developer Intelligence',
    filters: ['Full-Stack', 'Artificial Intelligence', 'Developer Tools'],
    featured: true,
    visibility: 'Private (Sanitized Case Study)',
    status: 'In Active Development (Private Repo)',
    disclaimer:
      'Source repository is private. Only high-level architectural capabilities and sanitized concepts are presented here.',
    accentPrimary: '#6366F1',
    accentSecondary: '#A855F7',
    summary:
      'A software engineering platform focused on repository ingestion, code symbol dependency graphs, change impact analysis, and risk-informed test recommendations.',
    problemStatement:
      'Before merging pull requests in large repositories, engineers often struggle to see which downstream modules, APIs, and tests are impacted by a localized change.',
    objectives: [
      'Map module and symbol dependency relationships across ingested repositories.',
      'Highlight blast radius and regression risk before code reaches production.',
      'Recommend targeted test suites and role-based governance views.',
    ],
    contributions: [
      'Designed repository ingestion workflows, graph visualization concepts, and RBAC models.',
      'Built change impact reporting and risk summary interfaces.',
    ],
    keyFeatures: [
      'GitHub repository ingestion',
      'Code symbol & dependency graphs',
      'Change impact analysis',
      'Test recommendations',
      'Risk reporting & role-based access',
    ],
    technologies: ['Python', 'TypeScript', 'React', 'FastAPI', 'Graph Analysis'],
    challenges: [
      'Keeping dependency graphs readable as repository size grows.',
      'Prioritizing actionable impact signals instead of noisy file diffs.',
    ],
    solutions: [
      'Grouped graph views by module boundary and impact severity tier.',
      'Paired visual dependencies with concise test recommendation summaries.',
    ],
    testingNotes: 'Private repository verification; no internal code or metrics disclosed.',
    limitations: [
      'Repository remains private during ongoing development; public demo is not yet released.',
    ],
    futureImprovements: [
      'Automated pull request summary bots and public sanitized sandbox mode.',
    ],
    architecture: [
      {
        label: 'Ingestion',
        items: ['Repository Connector', 'Symbol Extraction', 'Diff Parser'],
        accent: '#6366F1',
      },
      {
        label: 'Graph Engine',
        items: ['Dependency Graph', 'Blast Radius Analysis', 'Risk Scoring'],
        accent: '#A855F7',
      },
      {
        label: 'Developer UI',
        items: ['Impact Reports', 'Test Recommendations', 'Role-Based Access'],
        accent: '#22D3EE',
      },
    ],
    workflow: [
      'Ingest repository',
      'Build symbol graph',
      'Analyze code diff',
      'Recommend tests',
      'Publish risk report',
    ],
    visualType: 'codeimpact',
  },
  {
    slug: 'testpilot-ai',
    title: 'TestPilot AI',
    subtitle: 'Autonomous Software Quality Assurance & Browser Testing Platform',
    categoryLabel: 'Autonomous Software Testing',
    filters: ['Full-Stack', 'Artificial Intelligence', 'Developer Tools', 'DevOps'],
    featured: true,
    visibility: 'Private (Sanitized Case Study)',
    status: 'In Active Development (Private Repo)',
    disclaimer:
      'Source repository is private. Public overview describes high-level capabilities without exposing private source code.',
    accentPrimary: '#8B5CF6',
    accentSecondary: '#10B981',
    summary:
      'An autonomous QA platform focused on test orchestration, isolated browser execution workers, evidence-first defect discovery, coverage insights, and regression replay.',
    problemStatement:
      'Manual end-to-end QA struggles to keep pace with continuous pull requests, while flaky tests erode developer confidence.',
    objectives: [
      'Orchestrate repeatable test runs inside isolated worker contexts.',
      'Capture evidence-first failure traces and defect fingerprints.',
      'Surface coverage and pull request regression insights cleanly.',
    ],
    contributions: [
      'Designed the orchestration workflow, defect intelligence model, and QA dashboard UX.',
    ],
    keyFeatures: [
      'Test orchestration & repository integration',
      'Isolated test execution workflows',
      'Coverage analysis & defect fingerprinting',
      'Regression replay & pull request insights',
    ],
    technologies: ['Python', 'TypeScript', 'React', 'Playwright', 'Browser Workers'],
    challenges: [
      'Isolating flaky browser state across concurrent execution runs.',
      'Grouping duplicate failure signatures into actionable defects.',
    ],
    solutions: [
      'Used fresh browser worker contexts and deterministic defect fingerprinting.',
    ],
    testingNotes: 'Private repository; internal metrics and source code intentionally excluded.',
    limitations: [
      'Private platform under active engineering iteration; no public deployment link.',
    ],
    futureImprovements: [
      'Public documentation site and sanitized example test report.',
    ],
    architecture: [
      {
        label: 'Control Plane',
        items: ['Repo Integration', 'Test Orchestrator', 'PR Triggers'],
        accent: '#8B5CF6',
      },
      {
        label: 'Execution Layer',
        items: ['Isolated Browser Workers', 'Evidence Capture', 'Regression Replay'],
        accent: '#10B981',
      },
      {
        label: 'Insights UI',
        items: ['Coverage Views', 'Defect Fingerprints', 'PR Summaries'],
        accent: '#22D3EE',
      },
    ],
    workflow: [
      'Trigger from PR',
      'Dispatch isolated worker',
      'Execute & capture evidence',
      'Fingerprint defects',
      'Report coverage insights',
    ],
    visualType: 'testpilot',
  },
  {
    slug: 'crisisverse-ai',
    title: 'CrisisVerse AI',
    subtitle: '3D Disaster-Response Simulation & Digital Twin Platform',
    categoryLabel: 'Artificial Intelligence / 3D Simulation / Java',
    filters: ['Full-Stack', 'Artificial Intelligence', 'Java'],
    featured: true,
    visibility: 'Public',
    status: 'Public Repo + Offline Demo',
    githubUrl: 'https://github.com/MOHAMMEDSHAZAN/CrisisVerse-AI',
    liveDemoUrl: 'https://mohammedshazan.github.io/CrisisVerse-AI/',
    liveDemoNote:
      'Live link serves a static offline browser demonstration; the full-stack Java Spring Boot + FastAPI + PostGIS simulation runs locally via Docker.',
    accentPrimary: '#F59E0B',
    accentSecondary: '#EF4444',
    summary:
      'An interactive disaster-response simulation and 3D digital twin exploring resource allocation, crisis management, decision-making, and response optimization.',
    problemStatement:
      'Emergency planners need interactive ways to reason about spatial hazards, response routing, and limited resource trade-offs before real incidents occur.',
    objectives: [
      'Render an interactive 3D digital twin command center for crisis scenarios.',
      'Combine Java Spring Boot services with optimization and geospatial data layers.',
      'Offer a zero-backend static demo mode for easy browser exploration.',
    ],
    contributions: [
      'Built the React, TypeScript, Three.js, and MapLibre visualization interface.',
      'Integrated Java Spring Boot backend concepts with FastAPI, PostgreSQL/PostGIS, Redis, and Docker.',
    ],
    keyFeatures: [
      '3D city digital twin & geospatial visualization',
      'Disaster-response resource allocation simulation',
      'Scenario command center & decision support',
      'Static offline demo hosted on GitHub Pages',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'Three.js',
      'MapLibre',
      'PostgreSQL',
      'PostGIS',
      'Redis',
      'FastAPI',
      'Docker',
    ],
    challenges: [
      'Delivering smooth 3D rendering across modest laptop GPUs.',
      'Clearly separating the GitHub Pages static demo from the full-stack Docker architecture.',
    ],
    solutions: [
      'Optimized Three.js scene complexity and provided lightweight offline simulation state.',
      'Documented setup differences clearly in the project README and case study.',
    ],
    testingNotes: 'Frontend build verified via Vite; full-stack services configured for Docker Compose.',
    limitations: [
      'GitHub Pages demo runs offline simulation logic rather than live PostGIS/Redis infrastructure.',
    ],
    futureImprovements: [
      'Multi-agent coordination drills and replay export.',
    ],
    architecture: [
      {
        label: '3D Command Center',
        items: ['React + TypeScript', 'Three.js Digital Twin', 'MapLibre GIS'],
        accent: '#F59E0B',
      },
      {
        label: 'Backend Services',
        items: ['Java Spring Boot', 'FastAPI Optimization', 'Redis State'],
        accent: '#EF4444',
      },
      {
        label: 'Geospatial Storage',
        items: ['PostgreSQL + PostGIS', 'Docker Orchestration', 'Offline Static Mode'],
        accent: '#22D3EE',
      },
    ],
    workflow: [
      'Load 3D terrain & zones',
      'Trigger hazard scenario',
      'Optimize resource dispatch',
      'Monitor response KPIs',
    ],
    visualType: 'crisisverse',
  },
  {
    slug: 'fintech-payment-analytics',
    title: 'FinTech Payment Analytics',
    subtitle: 'Full-Stack Payment Analytics & Rule-Based Anomaly Detection Dashboard',
    categoryLabel: 'FinTech / Data Analytics',
    filters: ['Full-Stack', 'FinTech'],
    featured: true,
    visibility: 'Public',
    status: 'Completed Public Project',
    githubUrl: 'https://github.com/MOHAMMEDSHAZAN/Fintech-payment-analytics-dashboard',
    accentPrimary: '#10B981',
    accentSecondary: '#22D3EE',
    summary:
      'A full-stack FinTech analytics dashboard providing KPI views, payment channel analysis, failure diagnostics, merchant/customer analytics, advanced SQL, and rule-based anomaly detection.',
    problemStatement:
      'Payment operations teams need fast visibility into transaction success rates, channel bottlenecks, merchant concentration, and suspicious spikes without manually writing SQL for every question.',
    objectives: [
      'Deliver clear financial KPI dashboards with interactive filtering and charts.',
      'Highlight failed transactions and payment channel anomalies using transparent rules.',
      'Support MySQL 8.0+ in production-style setups with automatic SQLite fallback for easy local runs.',
    ],
    contributions: [
      'Developed the React + TypeScript + Recharts dashboard UI.',
      'Built FastAPI + SQLAlchemy analytical endpoints with MySQL 8.0+ and SQLite fallback.',
    ],
    keyFeatures: [
      'Financial KPI dashboards & interactive reports',
      'Payment channel & transaction failure analysis',
      'Merchant & customer analytics',
      'Advanced SQL queries & rule-based anomaly detection',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'FastAPI', 'Python', 'MySQL', 'SQLAlchemy'],
    challenges: [
      'Ensuring analytical SQL queries work seamlessly across both MySQL 8.0+ and SQLite fallback mode.',
    ],
    solutions: [
      'Abstracted database connection logic via SQLAlchemy with dialect-safe query handling.',
    ],
    testingNotes: 'Verified dashboard aggregations and anomaly rules against seeded payment datasets.',
    limitations: [
      'Uses synthetic transaction datasets for demonstration; not connected to live payment rails.',
    ],
    futureImprovements: [
      'Exportable PDF executive reports and configurable alert thresholds.',
    ],
    architecture: [
      {
        label: 'Analytics UI',
        items: ['React + TypeScript', 'Tailwind CSS', 'Recharts Visualizations'],
        accent: '#10B981',
      },
      {
        label: 'API Layer',
        items: ['FastAPI', 'Rule-Based Anomaly Engine', 'SQLAlchemy ORM'],
        accent: '#22D3EE',
      },
      {
        label: 'Database',
        items: ['MySQL 8.0+', 'Automatic SQLite Fallback', 'Advanced Analytical SQL'],
        accent: '#2563EB',
      },
    ],
    workflow: [
      'Seed / ingest transactions',
      'Run analytical SQL queries',
      'Flag rule-based anomalies',
      'Visualize KPIs & channels',
    ],
    visualType: 'fintech',
  },
  {
    slug: 'tradesphere',
    title: 'TradeSphere',
    subtitle: 'AI Stock Market Analytics & Experimental Forecasting Platform',
    categoryLabel: 'AI / Financial Analytics',
    filters: ['Full-Stack', 'Artificial Intelligence', 'Machine Learning', 'FinTech'],
    featured: true,
    visibility: 'Public',
    status: 'Public forecasting code · Dashboard described in resume',
    disclaimer:
      'Experimental model outputs are strictly for educational analytics and do NOT constitute financial advice or guaranteed investment performance.',
    githubUrl: 'https://github.com/MOHAMMEDSHAZAN/TradeSphere',
    accentPrimary: '#22C55E',
    accentSecondary: '#2563EB',
    summary:
      'A stock market analytics and forecasting application combining historical market data, LSTM and linear regression models, interactive visualization, and portfolio tracking.',
    problemStatement:
      'Retail learners exploring financial ML often want a clean environment to compare classical regression baselines against sequence models alongside portfolio views.',
    objectives: [
      'Visualize historical price trends and portfolio tracking views interactively.',
      'Compare Linear Regression and LSTM forecasting experiments on historical series.',
    ],
    contributions: [
      'Developed Python forecasting scripts; the React dashboard is described in the resume and repository README, but its frontend code was not available in the public repository.',
    ],
    keyFeatures: [
      'Historical market data visualization',
      'LSTM & Linear Regression forecasting experiments',
      'Portfolio tracking views',
      'Interactive analytics dashboard',
    ],
    technologies: ['Python', 'React', 'Machine Learning', 'LSTM', 'Linear Regression', 'Data Visualization'],
    challenges: [
      'Communicating forecast uncertainty clearly rather than presenting single-point promises.',
    ],
    solutions: [
      'Positioned predictions strictly as experimental educational outputs with baseline comparisons.',
    ],
    testingNotes: 'Public repository contains the Python preprocessing, model training, and evaluation script. No fresh end-to-end model run or React dashboard verification is claimed.',
    limitations: [
      'Historical forecasting cannot account for unforeseen market shocks or live news events.',
    ],
    futureImprovements: [
      'Walk-forward backtesting reports and explicit error band charts.',
    ],
    architecture: [
      {
        label: 'Frontend',
        items: ['React dashboard (resume-described)', 'Trend charts', 'Portfolio tracker (resume-described)'],
        accent: '#22C55E',
      },
      {
        label: 'ML Forecasting',
        items: ['LSTM Sequence Model', 'Linear Regression Baseline', 'Evaluation Metrics'],
        accent: '#2563EB',
      },
      {
        label: 'Market Data',
        items: ['Historical Series', 'Feature Scaling', 'Windowed Splits'],
        accent: '#22D3EE',
      },
    ],
    workflow: [
      'Fetch historical series',
      'Preprocess & split windows',
      'Run LSTM / Linear Regression',
      'Compare forecast & portfolio',
    ],
    visualType: 'tradesphere',
  },
  {
    slug: 'veloura',
    title: 'Veloura',
    subtitle: 'Wardrobe-first fashion discovery and commerce prototype',
    categoryLabel: 'Full-Stack / Commerce',
    filters: ['Full-Stack'],
    featured: true,
    visibility: 'Private (Sanitized Case Study)',
    status: 'Interactive prototype',
    liveDemoUrl: 'https://veloura-style-studio.azuredhole16384.chatgpt.site/',
    liveDemoNote: 'Public prototype with simulated checkout; no live payment processing.',
    accentPrimary: '#7C3AED',
    accentSecondary: '#C4B5FD',
    summary: 'A responsive fashion discovery experience combining a searchable catalog, wardrobe planning, styling preferences, comparisons and a simulated checkout.',
    problemStatement: 'Fashion discovery and wardrobe planning are often disconnected, making it harder to compare styles and plan coordinated outfits.',
    objectives: ['Unify product discovery with wardrobe-first styling', 'Support search, filters, and saved preferences', 'Provide a responsive, local-first demonstration experience'],
    contributions: ['Designed the wardrobe and catalog discovery flows', 'Implemented the responsive prototype and guest persistence'],
    keyFeatures: ['Searchable and filterable fashion catalog', 'Wardrobe, occasion and palette-based styling', 'Wishlist and product comparisons', 'Simulated checkout and guest persistence'],
    technologies: ['Flutter', 'Dart', 'Cloudflare Workers', 'D1'],
    challenges: ['Keep browsing and saved preferences consistent across screen sizes'],
    solutions: ['Use local-first state and a responsive web experience'],
    testingNotes: 'Prototype capabilities documented in the project README; production readiness has not been independently verified.',
    limitations: ['Demonstration checkout only; no real payments', 'Private source; only the public prototype is linked'],
    futureImprovements: ['Extend cross-device wardrobe synchronization and accessibility testing'],
    architecture: [
      { label: 'Responsive experience', items: ['Flutter', 'Dart', 'Web PWA'], accent: '#C4B5FD' },
      { label: 'Account services', items: ['Cloudflare Workers', 'D1'], accent: '#7C3AED' },
      { label: 'Demo session', items: ['Guest preferences', 'Local-first state'], accent: '#C4B5FD' },
    ],
    workflow: ['Discover styles', 'Filter and compare', 'Save wardrobe preferences', 'Preview simulated checkout'],
    visualType: 'generic',
  },

];

export const ADDITIONAL_PROJECTS: ProjectItem[] = [
  {
    slug: 'assumptionzero',
    title: 'AssumptionZero',
    subtitle: 'Evidence-driven static software reliability analysis',
    categoryLabel: 'Developer Tools / Static Analysis',
    filters: ['Developer Tools', 'Artificial Intelligence'],
    featured: false,
    visibility: 'Private (Sanitized Case Study)',
    status: 'Private Repo (Active)',
    accentPrimary: '#6366F1',
    accentSecondary: '#22D3EE',
    summary:
      'Evidence-driven static reliability analysis across Python, Java, JavaScript, and TypeScript codebases.',
    problemStatement: 'Catching implicit assumptions and fragile paths before runtime failures occur.',
    objectives: ['Surface static reliability findings with verifiable code evidence.'],
    contributions: ['Core concept, analyzer architecture, and rule design.'],
    keyFeatures: ['Multi-language static analysis', 'Evidence-backed findings'],
    technologies: ['Python', 'Java', 'TypeScript'],
    challenges: ['Minimizing false positives across dynamic languages.'],
    solutions: ['Evidence-first finding verification model.'],
    testingNotes: 'Private repository.',
    limitations: ['Private repository; not publicly deployed.'],
    futureImprovements: ['CLI documentation and sample benchmark suite.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'techverse-ai',
    title: 'TechVerse AI',
    subtitle: 'Interactive open-world IT career simulation platform',
    categoryLabel: 'Education / AI Simulation',
    filters: ['Education', 'Artificial Intelligence', 'Full-Stack'],
    featured: false,
    visibility: 'Private (Sanitized Case Study)',
    status: 'Private Repo (In Progress)',
    accentPrimary: '#22D3EE',
    accentSecondary: '#6366F1',
    summary: 'An AI-powered interactive platform designed to help learners experience IT engineering concepts hands-on.',
    problemStatement: 'Bridging textbook theory and realistic software engineering scenarios.',
    objectives: ['Make IT career learning interactive and scenario-driven.'],
    contributions: ['Product design and simulation architecture.'],
    keyFeatures: ['Interactive learning scenarios', 'IT workflow simulation'],
    technologies: ['TypeScript', 'React', 'AI Workflows'],
    challenges: ['Keeping learning loops engaging and accurate.'],
    solutions: ['Structured scenario progression.'],
    testingNotes: 'Private repository.',
    limitations: ['In progress; private repository.'],
    futureImprovements: ['Public playable demo release.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'corpverse',
    title: 'CorpVerse',
    subtitle: 'Campus-to-corporate digital twin & readiness platform',
    categoryLabel: 'Education / Enterprise Simulation',
    filters: ['Education', 'Full-Stack'],
    featured: false,
    visibility: 'Private (Sanitized Case Study)',
    status: 'Private Repo (In Progress)',
    accentPrimary: '#2563EB',
    accentSecondary: '#22D3EE',
    summary: 'A campus-to-corporate learning and simulation platform helping students build workplace readiness.',
    problemStatement: 'Students often transition to corporate teams without practicing realistic collaboration workflows.',
    objectives: ['Simulate practical engineering team habits and readiness tasks.'],
    contributions: ['Full-stack architecture and TypeScript frontend.'],
    keyFeatures: ['Workforce readiness simulation', 'Interactive progression'],
    technologies: ['TypeScript', 'React'],
    challenges: ['Modeling realistic team workflows cleanly.'],
    solutions: ['Modular simulation tasks.'],
    testingNotes: 'Private repository.',
    limitations: ['In progress; private repository.'],
    futureImprovements: ['Student cohort pilot.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'hireverse-ai',
    title: 'HireVerse AI',
    subtitle: 'AI-powered recruitment and interview platform',
    categoryLabel: 'AI / Recruitment',
    filters: ['Artificial Intelligence', 'Full-Stack'],
    featured: false,
    visibility: 'Private (Sanitized Case Study)',
    status: 'Private Repo (In Progress)',
    accentPrimary: '#8B5CF6',
    accentSecondary: '#22D3EE',
    summary: 'An AI-assisted platform exploring structured recruitment workflows and interview preparation.',
    problemStatement: 'Structuring consistent, skills-focused interview practice and evaluation.',
    objectives: ['Support guided interview preparation workflows.'],
    contributions: ['Backend Python architecture and workflow modeling.'],
    keyFeatures: ['Structured interview flows', 'AI-assisted feedback concepts'],
    technologies: ['Python', 'Full-Stack'],
    challenges: ['Ensuring fair and grounded evaluation criteria.'],
    solutions: ['Rubric-aligned prompt and scoring structure.'],
    testingNotes: 'Private repository.',
    limitations: ['In progress; private repository.'],
    futureImprovements: ['Evaluation benchmarks and sanitized demo.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'tasknova',
    title: 'TaskNova',
    subtitle: 'React + TypeScript productivity app with Kanban & Pomodoro',
    categoryLabel: 'Full-Stack / Productivity',
    filters: ['Full-Stack'],
    featured: false,
    visibility: 'Public',
    status: 'Completed Public Project',
    githubUrl: 'https://github.com/MOHAMMEDSHAZAN/TaskNova',
    accentPrimary: '#2563EB',
    accentSecondary: '#22C55E',
    summary:
      'A modern React + TypeScript productivity app featuring a drag-and-drop task board, Pomodoro timer, templates, analytics, and a lightweight Express API for local persistence.',
    problemStatement: 'Combining daily task boards, focused timers, and lightweight analytics in a single clean interface.',
    objectives: ['Build a fast drag-and-drop board with persistent local storage/API support.'],
    contributions: ['Designed and built the React + TypeScript app and Express persistence layer.'],
    keyFeatures: ['Drag-and-drop task board', 'Pomodoro timer', 'Templates & analytics', 'Express API persistence'],
    technologies: ['React', 'TypeScript', 'Express', 'CSS'],
    challenges: ['Keeping drag-and-drop smooth across keyboard and pointer devices.'],
    solutions: ['Clean React state synchronization with local API persistence.'],
    testingNotes: 'Public repository on GitHub (1 star).',
    limitations: ['Designed for local persistence rather than multi-tenant cloud sync.'],
    futureImprovements: ['Cloud sync and keyboard command palette.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'retinaguard-ai',
    title: 'RetinaGuard AI',
    subtitle: 'Diabetic retinopathy screening research project (SIH 2026)',
    categoryLabel: 'Healthcare AI / Research',
    filters: ['Healthcare', 'Artificial Intelligence', 'Machine Learning'],
    featured: false,
    visibility: 'Source not publicly available',
    status: 'Hackathon / Research Concept',
    disclaimer: 'Research screening concept only; not a clinically approved diagnostic device.',
    accentPrimary: '#22D3EE',
    accentSecondary: '#22C55E',
    summary:
      'Healthcare AI research project developed with Team Blue Shark for Smart India Hackathon 2026 exploring diabetic retinopathy screening workflows.',
    problemStatement: 'Early retinal screening access is limited in underserved areas.',
    objectives: ['Explore computer vision triage concepts to assist human specialists.'],
    contributions: ['Team Blue Shark participant contributing to ML/workflow design.'],
    keyFeatures: ['Retinal image triage workflow', 'Research prototype framing'],
    technologies: ['Python', 'Deep Learning', 'Computer Vision'],
    challenges: ['Handling dataset imbalance and imaging artifacts.'],
    solutions: ['Structured preprocessing and specialist-in-the-loop framing.'],
    testingNotes: 'Academic hackathon concept; no clinical approval.',
    limitations: ['Not a medical device.'],
    futureImprovements: ['External validation on diverse imaging datasets.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'photowise-ai',
    title: 'PhotoWise AI',
    subtitle: 'Intelligent duplicate photo and video detection',
    categoryLabel: 'Machine Learning / Utilities',
    filters: ['Machine Learning', 'Artificial Intelligence'],
    featured: false,
    visibility: 'Source not publicly available',
    status: 'Personal Project',
    accentPrimary: '#F59E0B',
    accentSecondary: '#22D3EE',
    summary: 'Utility exploring perceptual hashing and ML techniques to detect duplicate photos and videos.',
    problemStatement: 'Reclaiming storage by surfacing visually similar media safely.',
    objectives: ['Identify near-duplicate media before manual review.'],
    contributions: ['Concept and prototype pipeline.'],
    keyFeatures: ['Duplicate detection', 'Review-first cleanup'],
    technologies: ['Python', 'Image Processing'],
    challenges: ['Balancing similarity thresholds to prevent false matches.'],
    solutions: ['User-confirmed deletion workflow.'],
    testingNotes: 'Prototype tested on sample local folders.',
    limitations: ['Not yet packaged as a public release.'],
    futureImprovements: ['Cross-platform desktop GUI.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'heartcheck-dl',
    title: 'HeartCheck DL',
    subtitle: 'Heart disease prediction research project',
    categoryLabel: 'Healthcare / Machine Learning',
    filters: ['Healthcare', 'Machine Learning'],
    featured: false,
    visibility: 'Source not publicly available',
    status: 'Academic Research Prototype',
    disclaimer: 'Academic ML experiment only — not medical advice or clinical diagnosis.',
    accentPrimary: '#EF4444',
    accentSecondary: '#6366F1',
    summary: 'Experimental deep learning and classification study exploring heart disease risk features on academic datasets.',
    problemStatement: 'Studying tabular clinical risk modeling and evaluation metrics.',
    objectives: ['Compare neural and classical classifiers on benchmark datasets.'],
    contributions: ['Data preprocessing and model evaluation.'],
    keyFeatures: ['Feature preprocessing', 'Model evaluation comparison'],
    technologies: ['Python', 'Deep Learning', 'scikit-learn'],
    challenges: ['Avoiding overfitting on small tabular datasets.'],
    solutions: ['Cross-validation and regularized architectures.'],
    testingNotes: 'Evaluated on benchmark academic splits.',
    limitations: ['Not clinically validated.'],
    futureImprovements: ['Calibration analysis and interpretability plots.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'als-voice-screening',
    title: 'ALS Voice Screening',
    subtitle: 'Experimental voice-based ML screening',
    categoryLabel: 'Healthcare / Machine Learning',
    filters: ['Healthcare', 'Machine Learning'],
    featured: false,
    visibility: 'Source not publicly available',
    status: 'Experimental Research',
    disclaimer: 'Experimental academic study only — not a medical diagnostic instrument.',
    accentPrimary: '#6366F1',
    accentSecondary: '#22D3EE',
    summary: 'Experimental research investigating acoustic feature extraction and machine learning for voice-based screening.',
    problemStatement: 'Exploring non-invasive acoustic biomarkers in an academic setting.',
    objectives: ['Evaluate audio feature pipelines responsibly.'],
    contributions: ['Acoustic feature extraction and classification experiments.'],
    keyFeatures: ['Acoustic feature pipeline', 'Experimental ML scoring'],
    technologies: ['Python', 'Machine Learning', 'Audio Processing'],
    challenges: ['Background noise sensitivity and limited sample size.'],
    solutions: ['Normalization and conservative academic framing.'],
    testingNotes: 'Exploratory experiments only.',
    limitations: ['Strictly experimental; requires clinical research oversight.'],
    futureImprovements: ['Noise-robust preprocessing and larger benchmark sets.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'smartgig',
    title: 'SmartGig',
    subtitle: 'Gig and job allocation application',
    categoryLabel: 'Full-Stack / Web App',
    filters: ['Full-Stack'],
    featured: false,
    visibility: 'Source not publicly available',
    status: 'Academic / Personal App',
    accentPrimary: '#22C55E',
    accentSecondary: '#2563EB',
    summary: 'Application concept focused on matching workers with short-term gigs and managing allocation workflows.',
    problemStatement: 'Simplifying task discovery and assignment for local gig workflows.',
    objectives: ['Provide clear listing, matching, and status tracking.'],
    contributions: ['Application design and workflow implementation.'],
    keyFeatures: ['Gig listing & matching', 'Allocation tracking'],
    technologies: ['Full-Stack Web', 'Database Design'],
    challenges: ['Keeping allocation status consistent.'],
    solutions: ['Structured state transitions.'],
    testingNotes: 'Academic project walkthrough.',
    limitations: ['Public repository not published.'],
    futureImprovements: ['Deployable sandbox build.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'quran-website',
    title: 'Quran Website',
    subtitle: 'Digital Islamic educational platform',
    categoryLabel: 'Education / Web',
    filters: ['Education', 'Full-Stack'],
    featured: false,
    visibility: 'Source not publicly available',
    status: 'Personal Educational Project',
    accentPrimary: '#10B981',
    accentSecondary: '#F59E0B',
    summary: 'A clean, accessible digital Islamic educational web experience designed for calm reading and learning.',
    problemStatement: 'Providing a distraction-free, responsive reading experience on web and mobile.',
    objectives: ['Prioritize legibility, calm contrast, and straightforward navigation.'],
    contributions: ['Frontend design and responsive layout.'],
    keyFeatures: ['Readable educational layout', 'Mobile-first responsive design'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    challenges: ['Ensuring comfortable reading typography across screen sizes.'],
    solutions: ['Balanced line-height and clean visual hierarchy.'],
    testingNotes: 'Manual responsive verification.',
    limitations: ['No public GitHub link listed yet.'],
    futureImprovements: ['Offline caching and bookmarking.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
  {
    slug: 'advanced-java-eventapp',
    title: 'Advanced Java EventApp',
    subtitle: 'Java Servlets and JDBC event management application',
    categoryLabel: 'Java / Backend',
    filters: ['Java', 'Full-Stack'],
    featured: false,
    visibility: 'Source not publicly available',
    status: 'Academic Coursework Project',
    accentPrimary: '#F59E0B',
    accentSecondary: '#EF4444',
    summary: 'Academic event management web application implemented with Java Servlets, JDBC, and relational SQL storage.',
    problemStatement: 'Learning foundational server-side Java request lifecycle and database connectivity.',
    objectives: ['Build CRUD event workflows using Java Servlets and JDBC.'],
    contributions: ['Servlet controllers, JDBC persistence, and SQL schema.'],
    keyFeatures: ['Event registration & management', 'JDBC relational persistence'],
    technologies: ['Java', 'Servlets', 'JDBC', 'MySQL'],
    challenges: ['Managing connection safety and SQL parameterization.'],
    solutions: ['PreparedStatements and structured DAO layering.'],
    testingNotes: 'Verified during academic lab evaluation.',
    limitations: ['Local Tomcat/academic environment project.'],
    futureImprovements: ['Modern Spring Boot migration option.'],
    architecture: [],
    workflow: [],
    visualType: 'generic',
  },
];

export const ALL_PROJECTS: ProjectItem[] = [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS];
