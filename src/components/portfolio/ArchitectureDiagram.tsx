import { ArrowRight } from 'lucide-react';
import type { ArchitectureLayer } from '../../data/projects';

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
  workflow?: string[];
}

export function ArchitectureDiagram({ layers, workflow = [] }: ArchitectureDiagramProps) {
  if (layers.length === 0) return null;

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8">
      <div className="grid gap-4 md:grid-cols-3">
        {layers.map((layer, index) => (
          <div key={layer.label} className="relative flex flex-col">
            <div
              className="h-full rounded-xl border bg-midnight-secondary/90 p-5"
              style={{ borderColor: `${layer.accent}55` }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                  Layer 0{index + 1}
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: layer.accent }}
                />
              </div>
              <h4 className="font-display text-lg font-semibold text-text-primary">
                {layer.label}
              </h4>
              <ul className="mt-3 space-y-2">
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-midnight-border bg-midnight-card/70 px-3 py-2 font-mono text-xs text-text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {index < layers.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="mx-auto my-2 h-4 w-4 rotate-90 text-accent-cyan md:absolute md:-right-3 md:top-1/2 md:z-10 md:my-0 md:-translate-y-1/2 md:rotate-0"
              />
            )}
          </div>
        ))}
      </div>

      {workflow.length > 0 && (
        <div className="mt-8 border-t border-midnight-border pt-6">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent-cyan">
            System Workflow
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {workflow.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-midnight-border bg-midnight-card px-3.5 py-1.5 text-xs font-medium text-text-primary">
                  <span className="mr-1.5 font-mono text-accent-cyan">{i + 1}.</span>
                  {step}
                </span>
                {i < workflow.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
