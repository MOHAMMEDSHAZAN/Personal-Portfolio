# Personal Portfolio — WebStudio redesign

## Design directions
1. Editorial engineering portfolio (selected): warm neutral field, forest-green accent, expressive serif heading, actual author portrait, evidence-first repository cards.
2. Dark technical workspace: higher density and less human-centered than desired. Available as an optional dark theme, not a competing homepage.
3. Project-first gallery: strong for browsing but weaker for first-time recruiter context.

## Application of all five skills
- UI system (Astryx-inspired): semantic native components, centralized tokens, responsive type, consistent buttons, cards and focus states. No Astryx package installed because this project is buildless HTML/CSS/JS.
- Interactive motion (Hairline-inspired): short hover transitions, active navigation, theme and project filter interactions; respect reduced-motion preferences. Hairline not installed.
- Design audit (Unslop-inspired): remove generic template testimonials, experience claims, counters and invented example projects; prioritize the real public repository evidence. No Unslop external tool execution.
- Design directions (Hallmark-inspired): evaluated editorial, technical and gallery approaches. No Hallmark external tool execution.
- Responsive engineering (21st.dev-inspired): component patterns adapted as original native HTML/CSS, responsive layouts, keyboard navigation, real repository links. 21st.dev integration not installed or invoked.

## Evidence & scope
Selected public repositories: CrisisVerse-AI, OpsSentinel-AI, TaskNova, TradeSphere. Screenshots sourced from the author's own public repositories (CrisisVerse-AI docs/screenshots/algorithm-lab.png; OpsSentinel-AI docs/screenshots/final-audit/01-dashboard.png). TaskNova and TradeSphere illustrations are explicitly labeled concept art. Existing portrait retained. Generic sample credentials and testimonials have been removed from the new home page rather than asserted as facts. The contact section opens a genuine mailto link rather than simulating message delivery; no backend or third-party tracking has been added.

## Run
Open index.html from the repository root or run python -m http.server 8000. No build or external dependency necessary.

## Verification
Desktop browser: all three images loaded, theme switching and enterprise filtering worked, and document width did not exceed the viewport. Static checks: all fragment links and local asset paths resolve, IDs are unique, JavaScript parses. Responsive CSS breakpoints are included; narrow-screen browser and automated accessibility audits are not yet verified.
