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
    const t1 = window.setTimeout(() => { setStage('portrait'); onReveal(); }, 1450);
    const t2 = window.setTimeout(() => setStage('exit'), 5400);
    const t3 = window.setTimeout(onComplete, 5850);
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
              <motion.div key="opening" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.08, y: -65 }} transition={{ duration: .35 }} className="violet-opening">
                <BrandMonogram size="lg" />
                <div className="violet-opening-title" aria-label="Portfolio">
                  {'PORTFOLIO'.split('').map((letter, i) => <motion.span key={i} initial={{ opacity: 0, y: 52, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: .10 + i * .06, duration: .42 }}>{letter}</motion.span>)}
                </div>
                <span className="violet-opening-subtitle">SOFTWARE ENGINEERING · AI / ML</span>
              </motion.div>
            ) : (
              <motion.div key="identity" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .3 }} className="cinematic-portrait-scene">
                <motion.div className="cinematic-scene-title" aria-hidden="true" initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7 }}>SOFTWARE ENGINEER</motion.div>
                <div className="violet-intro-portrait">
                  <div className="violet-intro-aura" aria-hidden="true" />
                  <motion.img src={PROFILE.cutoutPath} alt={PROFILE.name} initial={{ opacity: 0, y: 180, scale: .78 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 105, damping: 15 }} />
                </div>
                <motion.div className="cinematic-nameplate" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .38, duration: .55 }}>
                  <p className="signature-handwriting">Hello, I'm</p>
                  <h1>MOHAMMED <span>SHAZAN.</span></h1>
                  <p>Software Engineer · Full-Stack Developer · AI/ML</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="signature-intro-progress"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5.7, ease: 'linear' }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
