import type { ProjectItem } from '../../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Bespoke conceptual visuals matching each project's domain identity.
 * Explicitly labeled so visitors never confuse conceptual artwork with live screenshots.
 */
export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-midnight-border bg-midnight-secondary ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${project.accentPrimary}33, transparent 55%), radial-gradient(circle at 80% 80%, ${project.accentSecondary}2b, transparent 55%)`,
        }}
      />
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 flex h-full min-h-[190px] flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accentSecondary }}
            />
            Conceptual Visual
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
            {project.visibility === 'Public' ? 'Public' : 'Private'}
          </span>
        </div>

        <div className="my-3 flex flex-1 items-center justify-center">
          {project.visualType === 'anesthai' && (
            <svg viewBox="0 0 360 100" className="h-24 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="ecgGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(calc(var(--theme-hue) + 0.4deg) calc(83.2% * var(--theme-chroma)) 53.3%)" />
                  <stop offset="50%" stopColor="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)" />
                  <stop offset="100%" stopColor="hsl(calc(var(--theme-hue) + 1.2deg) calc(83.5% * var(--theme-chroma)) 66.7%)" />
                </linearGradient>
              </defs>
              <path
                d="M0 55 L60 55 L75 45 L88 55 L110 55 L122 18 L136 86 L150 40 L164 55 L210 55 L224 46 L236 55 L265 55 L278 14 L292 84 L306 42 L320 55 L360 55"
                fill="none"
                stroke="url(#ecgGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="12" y="20" fill="hsl(calc(var(--theme-hue) + 0.0deg) calc(20.2% * var(--theme-chroma)) 65.1%)" fontSize="10" fontFamily="JetBrains Mono">
                CLINICAL DECISION SUPPORT · PERIOPERATIVE VIEW
              </text>
            </svg>
          )}

          {project.visualType === 'opssentinel' && (
            <svg viewBox="0 0 360 100" className="h-24 w-full" aria-hidden="true">
              <rect x="20" y="34" width="66" height="32" rx="6" fill="hsl(calc(var(--theme-hue) - 0.9deg) calc(50.8% * var(--theme-chroma)) 12.0%)" stroke="#14b8a6" />
              <text x="53" y="54" textAnchor="middle" fill="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)" fontSize="9" fontFamily="JetBrains Mono">
                METRICS
              </text>
              <line x1="86" y1="50" x2="132" y2="50" stroke="#14b8a6" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="132" y="22" width="96" height="56" rx="8" fill="hsl(calc(var(--theme-hue) + 0.1deg) calc(50.0% * var(--theme-chroma)) 12.5%)" stroke="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)" />
              <text x="180" y="47" textAnchor="middle" fill="hsl(calc(var(--theme-hue) + 0.6deg) calc(40.0% * var(--theme-chroma)) 96.1%)" fontSize="10" fontFamily="JetBrains Mono">
                AIOPS CORE
              </text>
              <text x="180" y="62" textAnchor="middle" fill="hsl(calc(var(--theme-hue) + 0.0deg) calc(20.2% * var(--theme-chroma)) 65.1%)" fontSize="8" fontFamily="JetBrains Mono">
                RCA + SLO
              </text>
              <line x1="228" y1="50" x2="274" y2="50" stroke="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="274" y="34" width="66" height="32" rx="6" fill="hsl(calc(var(--theme-hue) + 0.3deg) calc(58.9% * var(--theme-chroma)) 14.3%)" stroke="hsl(calc(var(--theme-hue) + 0.4deg) calc(83.2% * var(--theme-chroma)) 53.3%)" />
              <text x="307" y="54" textAnchor="middle" fill="hsl(calc(var(--theme-hue) - 0.1deg) calc(96.4% * var(--theme-chroma)) 78.4%)" fontSize="9" fontFamily="JetBrains Mono">
                APPROVE
              </text>
            </svg>
          )}

          {project.visualType === 'codeimpact' && (
            <svg viewBox="0 0 360 100" className="h-24 w-full" aria-hidden="true">
              <line x1="70" y1="50" x2="160" y2="26" stroke="hsl(calc(var(--theme-hue) + 1.2deg) calc(83.5% * var(--theme-chroma)) 66.7%)" strokeWidth="1.8" />
              <line x1="70" y1="50" x2="160" y2="74" stroke="hsl(calc(var(--theme-hue) + 1.2deg) calc(83.5% * var(--theme-chroma)) 66.7%)" strokeWidth="1.8" />
              <line x1="160" y1="26" x2="275" y2="50" stroke="hsl(calc(var(--theme-hue) - 0.9deg) calc(91.0% * var(--theme-chroma)) 65.1%)" strokeWidth="1.8" />
              <line x1="160" y1="74" x2="275" y2="50" stroke="hsl(calc(var(--theme-hue) - 0.9deg) calc(91.0% * var(--theme-chroma)) 65.1%)" strokeWidth="1.8" />
              <circle cx="70" cy="50" r="16" fill="hsl(calc(var(--theme-hue) + 1.4deg) calc(47.1% * var(--theme-chroma)) 20.0%)" stroke="hsl(calc(var(--theme-hue) + 1.2deg) calc(83.5% * var(--theme-chroma)) 66.7%)" strokeWidth="2" />
              <text x="70" y="53" textAnchor="middle" fill="hsl(calc(var(--theme-hue) + 0.8deg) calc(100.0% * var(--theme-chroma)) 93.9%)" fontSize="8" fontFamily="JetBrains Mono">DIFF</text>
              <circle cx="160" cy="26" r="14" fill="hsl(calc(var(--theme-hue) + 1.4deg) calc(47.1% * var(--theme-chroma)) 20.0%)" stroke="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)" strokeWidth="2" />
              <text x="160" y="29" textAnchor="middle" fill="hsl(calc(var(--theme-hue) - 1.5deg) calc(95.9% * var(--theme-chroma)) 90.4%)" fontSize="7" fontFamily="JetBrains Mono">AST</text>
              <circle cx="160" cy="74" r="14" fill="hsl(calc(var(--theme-hue) + 1.4deg) calc(47.1% * var(--theme-chroma)) 20.0%)" stroke="hsl(calc(var(--theme-hue) - 0.9deg) calc(91.0% * var(--theme-chroma)) 65.1%)" strokeWidth="2" />
              <text x="160" y="77" textAnchor="middle" fill="hsl(calc(var(--theme-hue) - 1.4deg) calc(100.0% * var(--theme-chroma)) 95.5%)" fontSize="7" fontFamily="JetBrains Mono">DEP</text>
              <circle cx="275" cy="50" r="18" fill="hsl(calc(var(--theme-hue) + 1.4deg) calc(47.1% * var(--theme-chroma)) 20.0%)" stroke="hsl(calc(var(--theme-hue) - 0.9deg) calc(91.0% * var(--theme-chroma)) 65.1%)" strokeWidth="2" />
              <text x="275" y="53" textAnchor="middle" fill="hsl(calc(var(--theme-hue) - 1.4deg) calc(100.0% * var(--theme-chroma)) 95.5%)" fontSize="8" fontFamily="JetBrains Mono">TEST</text>
            </svg>
          )}

          {project.visualType === 'testpilot' && (
            <div className="flex w-full flex-col items-stretch justify-between gap-2 font-mono text-[11px] sm:flex-row sm:items-center">
              <div className="flex-1 rounded-lg border border-accent-cyan/35 bg-midnight-card/70 p-3 text-center">
                <div className="text-accent-cyan">PR TRIGGER</div>
                <div className="mt-1 text-[10px] text-slate-400">Orchestrator</div>
              </div>
              <span className="text-emerald-400">&rarr;</span>
              <div className="flex-1 rounded-lg border border-emerald-500/35 bg-emerald-950/30 p-3 text-center">
                <div className="text-emerald-300">WORKERS</div>
                <div className="mt-1 text-[10px] text-slate-400">Isolated QA</div>
              </div>
              <span className="text-accent-cyan">&rarr;</span>
              <div className="flex-1 rounded-lg border border-accent-cyan/35 bg-midnight-card/70 p-3 text-center">
                <div className="text-accent-cyan">EVIDENCE</div>
                <div className="mt-1 text-[10px] text-slate-400">Fingerprints</div>
              </div>
            </div>
          )}

          {project.visualType === 'crisisverse' && (
            <svg viewBox="0 0 360 100" className="h-24 w-full" aria-hidden="true">
              <polygon points="180,14 290,48 180,86 70,48" fill="#1c1917" stroke="#f59e0b" strokeWidth="1.8" />
              <polygon points="180,28 245,48 180,70 115,48" fill="#78350f33" stroke="#ef4444" strokeWidth="1.4" strokeDasharray="4 3" />
              <circle cx="180" cy="48" r="6" fill="#f59e0b" />
              <circle cx="130" cy="42" r="4" fill="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)" />
              <circle cx="230" cy="54" r="4" fill="#22c55e" />
              <text x="180" y="96" textAnchor="middle" fill="#fcd34d" fontSize="9" fontFamily="JetBrains Mono">
                3D DIGITAL TWIN · RESOURCE DISPATCH
              </text>
            </svg>
          )}

          {project.visualType === 'fintech' && (
            <svg viewBox="0 0 360 100" className="h-24 w-full" aria-hidden="true">
              {[36, 58, 44, 72, 64, 84, 52, 76].map((h, i) => (
                <rect
                  key={i}
                  x={28 + i * 38}
                  y={90 - h}
                  width="22"
                  height={h}
                  rx="4"
                  fill={i === 5 ? '#10b981' : i === 6 ? 'hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)' : 'hsl(calc(var(--theme-hue) + 0.4deg) calc(83.2% * var(--theme-chroma)) 53.3%)'}
                  fillOpacity={0.75}
                />
              ))}
              <polyline
                points="39,58 77,38 115,48 153,24 191,32 229,14 267,42 305,22"
                fill="none"
                stroke="hsl(calc(var(--theme-hue) - 1.3deg) calc(85.7% * var(--theme-chroma)) 53.3%)"
                strokeWidth="2.2"
              />
            </svg>
          )}

          {project.visualType === 'tradesphere' && (
            <svg viewBox="0 0 360 100" className="h-24 w-full" aria-hidden="true">
              <polyline
                points="10,74 55,66 95,70 135,48 175,56 215,34 255,40 295,24 350,18"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2.6"
              />
              <polyline
                points="215,34 255,32 295,28 350,26"
                fill="none"
                stroke="hsl(calc(var(--theme-hue) + 0.4deg) calc(83.2% * var(--theme-chroma)) 53.3%)"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <text x="14" y="18" fill="hsl(calc(var(--theme-hue) + 0.0deg) calc(20.2% * var(--theme-chroma)) 65.1%)" fontSize="9" fontFamily="JetBrains Mono">
                EXPERIMENTAL LSTM vs LINEAR BASELINE
              </text>
            </svg>
          )}

          {project.visualType === 'generic' && (
            <div className="text-center">
              <p
                className="font-display text-2xl font-bold tracking-tight"
                style={{ color: project.accentSecondary }}
              >
                {project.title}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">{project.categoryLabel}</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
