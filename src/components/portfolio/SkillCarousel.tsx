import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory } from '../../data/skills';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';

export function SkillCarousel() {
  const [category, setCategory] = useState<SkillCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);

  const filtered = useMemo(
    () => (category === 'All' ? SKILLS : SKILLS.filter((s) => s.category === category)),
    [category],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [category]);

  useEffect(() => {
    if (!autoplay || filtered.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [autoplay, filtered.length]);

  const safeIndex = activeIndex % Math.max(filtered.length, 1);
  const activeSkill = filtered[safeIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % filtered.length);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
  };

  return (
    <div onKeyDown={onKeyDown} tabIndex={0} className="outline-none">
      {/* Category filter bar */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 font-mono text-xs transition',
              category === cat
                ? 'border-accent-cyan bg-accent-cyan/15 text-accent-cyan'
                : 'border-midnight-border bg-midnight-card/70 text-text-secondary hover:border-accent-cyan/40 hover:text-text-primary',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Interactive 3D spotlight stage */}
      {activeSkill && (
        <div className="glass-panel relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[110px]"
            style={{ backgroundColor: `${activeSkill.accent}28` }}
          />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Perspective 3D Card */}
            <div className="perspective-1200 flex justify-center lg:col-span-5">
              <div
                className="preserve-3d relative flex h-56 w-56 flex-col items-center justify-center rounded-2xl border bg-midnight-secondary/95 p-6 shadow-2xl transition-transform duration-500 hover:rotate-y-0 sm:h-64 sm:w-64"
                style={{
                  borderColor: `${activeSkill.accent}66`,
                  transform: 'rotateY(-10deg) rotateX(6deg)',
                  boxShadow: `0 20px 60px -15px ${activeSkill.accent}44`,
                }}
              >
                <span
                  className="font-display text-5xl font-bold tracking-tight sm:text-6xl"
                  style={{ color: activeSkill.accent }}
                >
                  {activeSkill.symbol}
                </span>
                <p className="mt-4 font-display text-lg font-semibold text-text-primary text-center">
                  {activeSkill.name}
                </p>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-widest text-text-secondary">
                  {safeIndex + 1} / {filtered.length}
                </span>
              </div>
            </div>

            {/* Active Spotlight Details */}
            <div className="relative z-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="cyan">{activeSkill.category}</Badge>
                <Badge
                  variant={
                    activeSkill.tier === 'Core'
                      ? 'success'
                      : activeSkill.tier === 'Project-Used'
                        ? 'blue'
                        : 'warning'
                  }
                >
                  {activeSkill.tier}
                </Badge>
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold text-text-primary">
                {activeSkill.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                {activeSkill.purpose}
              </p>

              <div className="mt-5 rounded-xl border border-midnight-border bg-midnight-secondary/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan">
                  Supporting Evidence
                </p>
                <p className="mt-1.5 text-sm text-text-primary">{activeSkill.evidence}</p>
              </div>

              <div className="mt-5">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                  Associated Projects
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeSkill.projects.map((proj) => (
                    <span
                      key={proj}
                      className="rounded-lg border border-midnight-border bg-midnight-elevated px-3 py-1 text-xs text-text-primary"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>

              {/* Controls */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous skill"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-midnight-border bg-midnight-card text-text-primary transition hover:border-accent-cyan hover:text-accent-cyan"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next skill"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-midnight-border bg-midnight-card text-text-primary transition hover:border-accent-cyan hover:text-accent-cyan"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setAutoplay((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-midnight-border bg-midnight-card px-3.5 py-2 font-mono text-xs text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
                >
                  {autoplay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {autoplay ? 'Pause Cycle' : 'Autoplay'}
                </button>
                <span className="ml-auto hidden font-mono text-[11px] text-text-secondary sm:inline">
                  Tip: use &larr; &rarr; arrow keys
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Selectable grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filtered.map((skill, idx) => (
          <button
            key={skill.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={cn(
              'rounded-xl border p-3 text-left transition',
              idx === safeIndex
                ? 'border-accent-cyan bg-accent-cyan/10 shadow-glow-cyan'
                : 'border-midnight-border bg-midnight-card/60 hover:border-accent-cyan/40',
            )}
          >
            <div className="flex items-center justify-between">
              <span
                className="font-mono text-xs font-bold"
                style={{ color: skill.accent }}
              >
                {skill.symbol}
              </span>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: skill.accent }} />
            </div>
            <p className="mt-2 truncate text-xs font-medium text-text-primary">{skill.name}</p>
            <p className="mt-0.5 truncate font-mono text-[10px] text-text-secondary">{skill.tier}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
