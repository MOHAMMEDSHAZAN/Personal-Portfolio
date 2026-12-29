import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BrandMonogram } from '../ui/BrandMonogram';

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<'monogram' | 'portrait' | 'exit'>('monogram');

  useEffect(() => {
    if (prefersReduced) {
      const t = window.setTimeout(onComplete, 100);
      return () => window.clearTimeout(t);
    }
    const t1 = window.setTimeout(() => setStage('portrait'), 700);
    const t2 = window.setTimeout(() => setStage('exit'), 3500);
    const t3 = window.setTimeout(onComplete, 4000);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); window.clearTimeout(t3); };
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {stage !== 'exit' && (
        <motion.div key="cinematic-intro" role="dialog" aria-modal="true"
          aria-label="Portfolio Introduction" exit={{ opacity: 0, scale: 1.025 }}
          transition={{ duration: .48 }} className="signature-intro">
          <div className="signature-intro-ring" aria-hidden="true" />
          <div className="signature-intro-brand"><BrandMonogram size="sm" /><span>MOHAMMED SHAZAN</span></div>
          <button type="button" onClick={onComplete} className="signature-skip">Skip Intro <ArrowUpRight size={15} /></button>
          <AnimatePresence mode="wait">
            {stage === 'monogram' ? (
              <motion.div key="opening" initial={{ opacity: 0, scale: .93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="signature-opening">
                <BrandMonogram size="lg" />
                <span>ENGINEERING PORTFOLIO</span>
              </motion.div>
            ) : (
              <motion.div key="identity" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="signature-intro-content">
                <div className="signature-intro-portrait"><img src={PROFILE.portraitPath} alt={PROFILE.name} /></div>
                <div className="signature-intro-copy">
                  <p className="signature-handwriting">Welcome to my world.</p>
                  <h1>MOHAMMED<br /><span>SHAZAN</span></h1>
                  <p className="signature-intro-role">Software Engineering · Full-Stack · AI/ML</p>
                  <div className="signature-intro-tech">{['Java','Python','React','FastAPI'].map(tech => <span key={tech}>{tech}</span>)}</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="signature-intro-progress"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.85, ease: 'linear' }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
