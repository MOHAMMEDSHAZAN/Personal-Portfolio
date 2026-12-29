import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BrandMonogram } from '../ui/BrandMonogram';

interface CinematicIntroProps {
  onComplete: () => void;
}

const FLOATING_BADGES = [
  { label: 'Java', pos: 'top-[18%] left-[8%] sm:left-[16%]', delay: 0.9 },
  { label: 'Python', pos: 'top-[22%] right-[8%] sm:right-[16%]', delay: 1.05 },
  { label: 'React', pos: 'bottom-[26%] left-[10%] sm:left-[18%]', delay: 1.2 },
  { label: 'FastAPI', pos: 'bottom-[22%] right-[10%] sm:right-[18%]', delay: 1.35 },
  { label: 'AI / ML', pos: 'top-[48%] left-[4%] sm:left-[10%]', delay: 1.5 },
];

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<'monogram' | 'portrait' | 'exit'>('monogram');

  useEffect(() => {
    if (prefersReduced) {
      const t = window.setTimeout(onComplete, 400);
      return () => window.clearTimeout(t);
    }

    const t1 = window.setTimeout(() => setStage('portrait'), 1100);
    const t2 = window.setTimeout(() => setStage('exit'), 3400);
    const t3 = window.setTimeout(onComplete, 4000);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {stage !== 'exit' && (
        <motion.div
          key="cinematic-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050914] px-6 text-center"
        >
          {/* Ambient moving glow */}
          <motion.div
            animate={{
              x: [-40, 40, -40],
              y: [-20, 20, -20],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-accent-blue/20 blur-[120px]"
          />
          <motion.div
            animate={{
              x: [40, -40, 40],
              y: [30, -30, 30],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-accent-cyan/15 blur-[110px]"
          />
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />

          {/* Skip Intro */}
          <button
            type="button"
            onClick={onComplete}
            className="absolute right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-200 backdrop-blur-md transition hover:border-accent-cyan/50 hover:text-accent-cyan sm:right-8 sm:top-8"
          >
            Skip Intro
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          {/* Floating technology pills */}
          {!prefersReduced &&
            stage === 'portrait' &&
            FLOATING_BADGES.map((badge) => (
              <motion.span
                key={badge.label}
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 0.85, y: 0, scale: 1 }}
                transition={{ delay: badge.delay - 0.8, duration: 0.5 }}
                className={`pointer-events-none absolute hidden rounded-full border border-accent-cyan/30 bg-[#101c30]/80 px-3.5 py-1.5 font-mono text-xs text-accent-cyan shadow-glow-cyan backdrop-blur-md sm:inline-flex ${badge.pos}`}
              >
                {badge.label}
              </motion.span>
            ))}

          {/* Centerpiece */}
          <div className="relative z-10 flex flex-col items-center">
            {stage === 'monogram' ? (
              <motion.div
                key="intro-monogram"
                initial={{ scale: 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <div className="relative rounded-2xl p-1 shadow-glow-cyan">
                  <BrandMonogram size="lg" />
                </div>
                <motion.p
                  initial={{ opacity: 0, letterSpacing: '0.45em' }}
                  animate={{ opacity: 1, letterSpacing: '0.28em' }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="mt-6 font-mono text-xs uppercase text-accent-cyan"
                >
                  Initializing Portfolio
                </motion.p>
              </motion.div>
            ) : (
              <motion.div
                key="intro-portrait"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <div className="relative mb-6">
                  <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-accent-blue via-accent-cyan to-accent-indigo opacity-75 blur-sm" />
                  <img
                    src={PROFILE.portraitPath}
                    alt={PROFILE.name}
                    className="relative h-28 w-28 rounded-full border-2 border-accent-cyan/60 object-cover object-top shadow-2xl sm:h-36 sm:w-36"
                  />
                </div>
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  className="font-display text-3xl font-bold tracking-[0.06em] text-slate-100 sm:text-5xl"
                >
                  {PROFILE.name.toUpperCase()}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan sm:text-sm"
                >
                  Software Engineer &amp; AI/ML Developer
                </motion.p>
                {/* Progress bar */}
                <div className="mt-8 h-0.5 w-48 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2.1, ease: 'easeInOut' }}
                    style={{ originX: 0 }}
                    className="h-full w-full bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-indigo"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
