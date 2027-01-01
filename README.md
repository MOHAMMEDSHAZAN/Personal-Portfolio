# Mohammed Shazan — Midnight Intelligence Portfolio

A redesigned, original personal software engineering and AI/ML portfolio for **Mohammed Shazan** (B.E. Computer Science & Engineering, K. S. Institute of Technology, Bengaluru — Class of 2027, **9.27 CGPA** through Semester 6).

Built to replace the previous static Bootstrap template and resolve all legacy README merge conflicts while preserving existing Git history.

## Signature Edition Visual Refresh

A cinematic editorial redesign with the original portrait, an independently composed cobalt/navy hero, a handwritten Caveat greeting, Barlow Condensed display type, layered portrait introduction, 3D multi-card skill carousel, and a wide flagship case study. Technology icons are from Devicon (MIT; see `public/technology/LICENSE.txt`); typefaces are distributed under SIL OFL. The production build creates static case-study entry pages for supported static hosts. Existing verified data, routing, privacy labels, contact handling, and tests are preserved.

## Highlights

- **Midnight Intelligence Design System**: Dark navy & cobalt foundation (`#050914`, `#0B1426`, `#101C30`, `#142238`) with restrained cyan (`#22D3EE`) and indigo (`#6366F1`) highlights, glassmorphism, and light/dark theme toggle.
- **Typography**: `Space Grotesk` (display headings), `Inter` (body/navigation), `JetBrains Mono` (code & technical labels).
- **Cinematic Intro**: Session-persisted fullscreen intro featuring the original `MS` monogram, real portrait reveal, floating technical badges, visible **Skip Intro** button, **Replay Intro** control, and `prefers-reduced-motion` support.
- **Interactive 3D Skills Showcase**: Category filtering, perspective spotlight card, keyboard arrow navigation, optional autoplay with pause control, and honest tiers (`Core`, `Project-Used`, `Currently Learning`) with zero fabricated proficiency percentages.
- **Featured Projects & Dedicated Case Studies**: Routes like `/projects/anesthai-safedose` featuring architecture diagrams, workflows, datasets, challenges, limitations, and strict privacy labeling (private repositories never expose private source code or links).
- **Dynamic Public GitHub Activity**: Fetches live public repository metadata from the GitHub REST API with 15-minute `sessionStorage` caching, loading skeletons, and rate-limit error handling.
- **Ask Shazan Assistant**: Curated, verified knowledge-base FAQ widget that never invents unsupported answers.
- **Validated Contact Form**: Powered by React Hook Form + Zod with honeypot spam protection, rate limiting, and honest fallback `mailto:` link when no backend endpoint is configured.

## Tech Stack

- React 18, TypeScript, Vite
- Tailwind CSS, Framer Motion, Lucide React
- React Router v6, React Hook Form, Zod
- Vitest, React Testing Library, Playwright (dev dependency)
- ESLint, Prettier, GitHub Actions CI

## Architecture

```text
Personal-Portfolio/
├── public/
│   ├── images/          # Real portrait (shazan-portrait.jpg)
│   ├── projects/        # Future real application screenshots
│   ├── certificates/    # Slot for official certificate images/PDFs
│   └── resume/          # Slot for approved ATS resume PDF
├── src/
│   ├── components/
│   │   ├── animations/  # CinematicIntro, Reveal
│   │   ├── layout/      # Footer, ScrollProgress, BackToTop
│   │   ├── navigation/  # Responsive Navbar + Mobile Drawer
│   │   ├── portfolio/   # ProjectCard, ProjectVisual, ArchitectureDiagram, SkillCarousel, AskShazan, CertModal
│   │   └── ui/          # BrandMonogram, Badge, SectionHeader, ErrorBoundary
│   ├── sections/        # Hero, About, Skills, Projects, Timeline, Certifications, GitHub, Resume, Contact
│   ├── pages/           # HomePage, ProjectDetailPage, NotFoundPage
│   ├── data/            # Centralized typed files (profile, skills, projects, experience, certificates, assistantKnowledge)
│   ├── hooks/           # useTheme, useActiveSection, useGitHub
│   ├── services/        # githubApi, contactService
│   ├── styles/          # index.css
│   └── utils/           # cn
├── tests/               # Vitest + React Testing Library suites
└── .github/workflows/   # CI pipeline (typecheck, lint, test, build)
```

## Getting Started

```bash
npm install
npm run dev
```

### Environment Variables (Optional)

Copy `.env.example` to `.env`:

```bash
# Optional Formspree / Web3Forms / serverless endpoint for live email delivery
VITE_CONTACT_ENDPOINT=

# Optional public GitHub username override (defaults to MOHAMMEDSHAZAN)
VITE_GITHUB_USERNAME=MOHAMMEDSHAZAN
```

> Never put private GitHub tokens or secret API keys inside `VITE_*` variables.

## Scripts & Verification

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint
npm test            # Vitest + React Testing Library
npm run build       # Production Vite build
npm run preview     # Preview production bundle locally
```

## Updating Content & Assets

- **Profile & Bio**: `src/data/profile.ts`
- **Skills**: `src/data/skills.ts`
- **Projects & Case Studies**: `src/data/projects.ts`
- **Education / Internship / Hackathons**: `src/data/experience.ts`
- **Certificates & Research**: `src/data/certificates.ts` (add images/PDFs into `public/certificates/`)
- **Resume PDF**: The supplied original resume is available at `public/resume/Mohammed_Shazan_Resume.pdf` with a one-page preview in the website.

## Deployment

Compatible with both **Vercel** (includes `vercel.json` SPA rewrites and security headers) and **GitHub Pages**.

## License & Integrity Note

Personal portfolio content belongs to Mohammed Shazan. Conceptual architecture visuals are explicitly labeled and are never misrepresented as live screenshots. Academic healthcare prototypes (including AnesthAI SafeDose) are strictly educational and not approved medical devices.

### Violet Signature edition
The original premium violet visual system includes a background-removed portrait derived from the existing campus photo, a kinetic title and portrait entrance, locally hosted fonts, and original compact interface sound cues. The portrait is preserved as an edited WebP asset; the original photo remains available for the biography. UI sound defaults on after a visitor's first interaction, can be muted from the navigation, and never forces browser autoplay. Select **Play sound** during the intro to hear its cue. Reduced-motion preferences bypass the intro. Sound effects are original generated assets, not recordings from any reference site.

### Signature color studio
Choose **Themes** in the navigation to select 36 curated palettes or any custom accent from the native color picker. Appearance mode and the selected palette persist locally. Surfaces, navigation, portrait lighting, typography, skills, project controls, buttons and intro share the palette; technology logos and semantic success/warning/error colors retain their identity. The intro opens with animated PORTFOLIO lettering, then brings the cutout portrait up in the center against the SOFTWARE ENGINEER title. Use Replay Intro to see the selected color immediately.

### Project exhibition

The portfolio highlights AnesthAI SafeDose with actual landing-page and application-dashboard screenshots from its public repository QA/report (synthetic demonstration data). All other projects use original domain-specific graphic emblems rather than pretending to display actual screenshots. Search, category filters, gallery/list views, direct case study routes and public repository/demo links are retained. The theme selector offers searchable palettes grouped by color family and a custom color picker.

### Signature typography and résumé

The original portfolio type system is restored: Caveat for handwritten greetings, Barlow Condensed for expressive display headings, Space Grotesk for supporting headings, Inter for readable interface text, and JetBrains Mono for technical labels. The original PDF and application screenshots retain their own typography. The résumé PDF is the supplied original file, downloadable directly with an accessible image preview. The project gallery uses a theme-tinted pale exhibition canvas, dark illustrated cards, and an interactive AnesthAI home/dashboard selector.

### Interactive project gallery
- All 13 repository-backed projects use a responsive visual-first gallery and compact list mode. AnesthAI's actual home/dashboard capture is preserved; OpsSentinel AI and CrisisVerse AI show selectable real public-repository screenshots, also present in their case studies.
- Other projects use interactive, data-driven capability explorers and (where documented) workflow steps derived from `src/data/projects.ts`. These are illustrations, not running apps or screenshots. Private case studies never expose source links, code, or real user data; selected sanitized demonstration screenshots are provided only where available.
- Public screenshot provenance: OpsSentinel AI `5f6b2489dc4c7a7f313e5c3248791d4065d8706b` (`docs/screenshots/final/01-dashboard.png`, `05-incidents.png`); CrisisVerse AI `4d2380164c2279c17f8875c5d3d67bc732c94272` (`docs/screenshots/main-menu.png`, `algorithm-lab.png`). Converted to WebP for the portfolio; demo data is identified in captions.
- Caveat handwritten eyebrow labels and animated hero underline retain the original font family; reduced-motion users receive static lettering.

### Credential and project evidence update
The gallery publishes 13 relevant original learning and achievement certificates from the supplied certificate archive, with a modal viewer, zoom, and full-size rendering. Unsubstantiated internship and credential claims are omitted. Actual sanitized screenshots are shown for available projects; other home-page presentations are explicitly portfolio illustrations. Profile and education follow the supplied résumé.

The catalog includes Veloura (a private-source fashion prototype with a public demo), availability filtering, a three-column desktop layout, two-column tablet layout and one-column mobile layout. The résumé preview has a reversible 3D flip to a labeled recruiter summary, with the original PDF unchanged.
