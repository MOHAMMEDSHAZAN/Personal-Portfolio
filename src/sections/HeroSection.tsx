import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const scrollTo = (id: string) => {
    if (location.hash !== '#' + id) navigate('/#' + id);
    else document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="home" className="signature-hero">
      <div className="signature-hero-glow" aria-hidden="true" />
      <div className="signature-orbit" aria-hidden="true"><i /><i /><i /></div>
      <div className="signature-hero-grid">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .7 }}
          className="signature-portrait"
        >
          <div className="signature-portrait-frame violet-portrait-stage">
            <div className="violet-portrait-halo" aria-hidden="true" />
            <span className="violet-portrait-watermark" aria-hidden="true">MS</span>
            <motion.img src={PROFILE.cutoutPath} alt="Mohammed Shazan — professional portrait"
              initial={prefersReduced ? false : { opacity: 0, y: 42, scale: .91 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 105, damping: 18, delay: .25 }} />
            <span className="violet-portrait-tag"><span className="signature-dot" /> CSE · 2027</span>
          </div>
          <div className="signature-photo-caption">
            <span className="signature-dot" />
            <div><strong>9.27 CGPA</strong><small>Through Semester 6 · KSIT</small></div>
          </div>
          <div className="signature-photo-label">BENGALURU · INDIA</div>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7, delay: .12 }}
          className="signature-hero-copy"
        >
          <span className="signature-eyebrow"><span className="signature-dot" /> AVAILABLE FOR 2027 ROLES</span>
          <p className="signature-handwriting">Hello, I'm</p>
          <h1 className="signature-name">
            <span>MOHAMMED</span><span>SHAZAN<span className="signature-period">.</span></span>
          </h1>
          <p className="signature-role" aria-live="polite">{PROFILE.rotatingRoles[roleIndex]} <span aria-hidden="true">/</span> Building intelligent systems</p>
          <p className="signature-hero-description">
            Final-year B.E. <strong>Computer Science and Engineering</strong> student (7th semester completed), building reliable software, full-stack applications, and practical AI/ML solutions using Java, Python, React and FastAPI.
          </p>
          <div className="signature-actions">
            <button type="button" className="signature-primary" onClick={() => scrollTo('projects')}>Explore My Projects <ArrowUpRight size={18} /></button>
            <button type="button" className="signature-secondary" onClick={() => scrollTo('resume')}>View Resume</button>
          </div>
          <div className="signature-socials">
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
            <button type="button" onClick={() => scrollTo('contact')} aria-label="Contact Me"><Mail size={19} /></button>
            <span><MapPin size={14} /> Bengaluru, India</span>
          </div>
        </motion.div>
      </div>
      <div className="signature-hero-footer">
        <span>SOFTWARE ENGINEERING <b>·</b> FULL-STACK <b>·</b> AI / ML</span>
        <button type="button" onClick={() => scrollTo('about')}>Scroll to explore <ArrowDown size={16} /></button>
      </div>
    </section>
  );
}
