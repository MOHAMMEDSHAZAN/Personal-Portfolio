import { useState } from 'react';
import { ArrowUpRight, HeartPulse, LayoutDashboard, Monitor } from 'lucide-react';

const SCREENS = [
  { label: 'Home page', icon: Monitor, path: '/projects/anesthai-landing.webp', alt: 'Actual AnesthAI SafeDose home page showing the clinical decision-support application landing screen', caption: 'Landing experience · Academic demo (synthetic content)' },
  { label: 'Dashboard', icon: LayoutDashboard, path: '/projects/anesthai-dashboard.webp', alt: 'Actual AnesthAI SafeDose perioperative command center demonstration with synthetic data', caption: 'Clinical command center · Synthetic demonstration data' },
] as const;

export function AnesthAIScreenshots({ detail = false }: { detail?: boolean }) {
  const [selected, setSelected] = useState(0);
  const screen = SCREENS[selected];
  return (
    <figure className={`anesthai-screenshot-gallery ${detail ? 'anesthai-screenshot-detail' : 'project-major-preview'}`}>
      <div className="anesthai-screen-controls" role="group" aria-label="AnesthAI application screenshots">
        {SCREENS.map(({ label, icon: Icon }, index) =>
          <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}><Icon size={15} />{label}</button>
        )}
      </div>
      <div className="project-preview-device">
        <div className="project-preview-topbar"><span/><span/><span/><strong><HeartPulse size={12} /> AnesthAI SafeDose</strong></div>
        <img src={screen.path} alt={screen.alt} width={1400} height={788} loading="lazy" decoding="async" />
      </div>
      <figcaption className="anesthai-preview-caption">
        <span>{screen.caption}</span>
        <a href={screen.path} target="_blank" rel="noreferrer" aria-label={`Open full-size AnesthAI ${screen.label.toLowerCase()} screenshot`}>Enlarge <ArrowUpRight size={13} /></a>
      </figcaption>
    </figure>
  );
}
