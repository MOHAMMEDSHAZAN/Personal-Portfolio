import { useState, type CSSProperties } from 'react';
import { Activity, ArrowDown, ArrowUpRight, Blocks, CheckCircle2, ChevronLeft, ChevronRight, Code2, Cpu, Eye, Gamepad2, HeartPulse, Layers3, Network, ShieldCheck, Wallet, Workflow } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

type Screen = { label: string; path: string; caption: string; width: number; height: number };
const PUBLIC_SCREENS: Record<string, Screen[]> = {
  'opssentinel-ai': [
    { label: 'Executive overview', path: '/projects/ops-overview.webp', caption: 'Public demo workspace · Demonstration telemetry', width: 1200, height: 675 },
    { label: 'Incident management', path: '/projects/ops-incidents.webp', caption: 'Incident management & root-cause analysis · Demo workspace', width: 1200, height: 675 },
  ],
  'crisisverse-ai': [
    { label: 'Mission menu', path: '/projects/crisis-menu.webp', caption: 'Main menu · Fictional emergency-response simulation', width: 1200, height: 750 },
    { label: 'Algorithm lab', path: '/projects/crisis-lab.webp', caption: 'Algorithm visualization lab · Educational simulation', width: 1200, height: 750 },
  ],
};
const ICONS = {
  anesthai: HeartPulse, opssentinel: Activity, codeimpact: Network, testpilot: ShieldCheck,
  crisisverse: Gamepad2, fintech: Wallet, tradesphere: Activity, generic: Blocks,
};

export function ProjectExperience({ project, detail = false }: { project: ProjectItem; detail?: boolean }) {
  const screens = project.visibility === 'Public' ? PUBLIC_SCREENS[project.slug] ?? [] : [];
  const [view, setView] = useState<'screens' | 'capabilities' | 'workflow'>(screens.length ? 'screens' : 'capabilities');
  const [screenIndex, setScreenIndex] = useState(0);
  const [featureIndex, setFeatureIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const screen = screens[screenIndex];
  const Icon = ICONS[project.visualType];
  const features = project.keyFeatures;
  const workflow = project.workflow;
  const hasFlow = workflow.length > 0;
  const moveFeature = (direction: number) => setFeatureIndex((index) => (index + direction + features.length) % features.length);
  return (
    <section className={`product-experience ${detail ? 'product-experience-detail' : ''}`}
      style={{ '--product-tint': project.accentSecondary } as CSSProperties}
      aria-label={`${project.title} interactive project preview`}>
      <div className="product-preview-header">
        <div className="product-preview-brand"><Icon size={16} /><span>{project.title}</span></div>
        <span className="product-preview-kind">{view === 'screens' ? 'Real screenshots' : 'Capability explorer'}</span>
      </div>
      <div className="product-preview-tabs" role="group" aria-label={`${project.title} preview type`}>
        {screens.length > 0 && <button type="button" aria-pressed={view === 'screens'} onClick={() => setView('screens')}><Eye size={13} /> Screens</button>}
        <button type="button" aria-pressed={view === 'capabilities'} onClick={() => setView('capabilities')}><Layers3 size={13} /> Features</button>
        {hasFlow && <button type="button" aria-pressed={view === 'workflow'} onClick={() => setView('workflow')}><Workflow size={13} /> Workflow</button>}
      </div>
      {view === 'screens' && screen ? (
        <figure className="product-screenshot">
          <img key={screen.path} src={screen.path} alt={`Actual ${project.title} ${screen.label} screenshot`} width={screen.width} height={screen.height} loading="lazy" decoding="async" />
          <figcaption>
            <div className="product-screen-buttons" role="group" aria-label={`${project.title} screenshots`}>
              {screens.map((s, i) => <button key={s.path} type="button" aria-pressed={screenIndex === i} onClick={() => setScreenIndex(i)}>{s.label}</button>)}
            </div>
            <div className="product-screen-caption"><span>{screen.caption}</span><a href={screen.path} target="_blank" rel="noreferrer" aria-label={`Enlarge ${project.title} ${screen.label} screenshot`}>Enlarge <ArrowUpRight size={12} /></a></div>
          </figcaption>
        </figure>
      ) : view === 'workflow' && hasFlow ? (
        <div className="product-flow-view">
          <div className="product-flow-track" role="group" aria-label={`${project.title} workflow steps`}>
            {workflow.map((step, i) => <button key={step} type="button" aria-pressed={stepIndex === i} onClick={() => setStepIndex(i)} aria-label={`Step ${i + 1}: ${step}`}>{i + 1}</button>)}
          </div>
          <div className="product-feature-stage" aria-live="polite" key={stepIndex}>
            <Workflow size={27} /><div><small>Step {stepIndex + 1} of {workflow.length}</small><strong>{workflow[stepIndex]}</strong></div>
          </div>
          {stepIndex + 1 < workflow.length && <div className="product-next-step"><ArrowDown size={13} /> Next: {workflow[stepIndex + 1]}</div>}
          <div className="product-preview-note">Illustrated workflow · Not a running application</div>
        </div>
      ) : (
        <div className="product-feature-view">
          <div className="product-feature-stage" aria-live="polite" key={featureIndex}>
            <Icon size={30} /><div><small>Capability {featureIndex + 1} of {features.length}</small><strong>{features[featureIndex]}</strong></div>
          </div>
          <div className="product-capability-controls">
            <button type="button" aria-label={`Previous ${project.title} capability`} onClick={() => moveFeature(-1)}><ChevronLeft size={17} /></button>
            <div role="group" aria-label={`${project.title} capabilities`}>
              {features.map((feature, index) => <button key={feature} type="button" aria-label={feature} aria-pressed={featureIndex === index} onClick={() => setFeatureIndex(index)}><CheckCircle2 size={14} /></button>)}
            </div>
            <button type="button" aria-label={`Next ${project.title} capability`} onClick={() => moveFeature(1)}><ChevronRight size={17} /></button>
          </div>
          <div className="product-mini-stack"><Code2 size={13} />{project.technologies.slice(0, 2).join(' · ')}<Cpu size={13} /></div>
          <div className="product-preview-note">Illustrated features · Not an application screenshot</div>
        </div>
      )}
    </section>
  );
}
