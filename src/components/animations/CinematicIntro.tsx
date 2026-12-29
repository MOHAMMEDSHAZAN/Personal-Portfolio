import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BrandMonogram } from '../ui/BrandMonogram';

interface CinematicIntroProps {
  onComplete: () => void;
  onReveal: () => void;
  onStartSound: () => void;
  soundEnabled: boolean;
}

export function CinematicIntro({ onComplete, onReveal, onStartSound, soundEnabled }: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<'title' | 'portrait' | 'exit'>('title');

  useEffect(() => {
    if (prefersReduced) {
      const t = window.setTimeout(onComplete, 100);
      return () => window.clearTimeout(t);
    }
    const t1 = window.setTimeout(() => { setStage('portrait'); onReveal(); }, 1050);
    const t2 = window.setTimeout(() => setStage('exit'), 4750);
    const t3 = window.setTimeout(onComplete, 5200);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); window.clearTimeout(t3); };
  }, [onComplete, onReveal, prefersReduced]);

  return (
    <AnimatePresence>
      {stage !== 'exit' && (
        <motion.div key="cinematic-intro" role="dialog" aria-modal="true"
          aria-label="Portfolio Introduction" exit={{ opacity: 0, scale: 1.025 }}
          transition={{ duration: .45 }} className="signature-intro violet-intro">
          <div className="violet-intro-grid" aria-hidden="true" />
          <div className="signature-intro-ring" aria-hidden="true" />
          <div className="signature-intro-brand"><BrandMonogram size="sm" /><span>MOHAMMED SHAZAN</span></div>
          <div className="violet-intro-controls">
            <button type="button" data-ui-sound="none" onClick={onStartSound} className="violet-sound-start" aria-label="Play intro with sound">
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />} Play sound
            </button>
            <button type="button" onClick={onComplete} className="signature-skip">Skip Intro <ArrowUpRight size={15} /></button>
          </div>
          <AnimatePresence mode="wait">
            {stage === 'title' ? (
              <motion.div key="opening" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -36 }} className="violet-opening">
                <BrandMonogram size="lg" />
                <div className="violet-opening-title" aria-label="Engineering portfolio">
                  {'ENGINEER'.split('').map((letter, i) => <motion.span key={i} initial={{ opacity: 0, y: 44, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: .09 + i * .045, duration: .34 }}>{letter}</motion.span>)}
                </div>
                <span className="violet-opening-subtitle">DESIGN · BUILD · INTELLIGENCE</span>
              </motion.div>
            ) : (
              <motion.div key="identity" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .30 }} className="signature-intro-content violet-intro-layout">
                <div className="violet-intro-portrait">
                  <div className="violet-intro-aura" aria-hidden="true" />
                  <span className="violet-intro-initials" aria-hidden="true">MS</span>
                  <motion.img src={PROFILE.cutoutPath} alt={PROFILE.name} initial={{ opacity: 0, y: 130, scale: .82 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 112, damping: 15 }} />
                </div>
                <motion.div className="signature-intro-copy" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .28, duration: .55 }}>
                  <p className="signature-handwriting">Hello, I'm</p>
                  <h1>MOHAMMED<br /><span>SHAZAN</span></h1>
                  <p className="signature-intro-role">Software Engineering · Full-Stack · AI/ML</p>
                  <div className="signature-intro-tech">{['Java','Python','React','FastAPI'].map(tech => <span key={tech}>{tech}</span>)}</div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="signature-intro-progress"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5.1, ease: 'linear' }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
