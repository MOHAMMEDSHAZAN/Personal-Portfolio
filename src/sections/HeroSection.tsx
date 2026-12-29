import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Badge } from '../components/ui/Badge';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-midnight-bg pb-16 pt-28 sm:pt-32"
    >
      {/* Ambient Midnight Intelligence lighting */}
      <div className="bg-midnight-radial pointer-events-none absolute inset-0" />
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-40 top-16 h-[480px] w-[480px] rounded-full bg-accent-blue/15 blur-[130px]" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-[360px] w-[360px] rounded-full bg-accent-cyan/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <Badge variant="success">
              <span className="h-1.5 w-1.5 rounded-full bg-status-success" />
              {PROFILE.availability}
            </Badge>
            <Badge variant="default">
              <MapPin className="h-3 w-3 text-accent-cyan" />
              {PROFILE.location}
            </Badge>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
            <span className="text-gradient-brand">MOHAMMED</span>
            <br />
            <span>SHAZAN</span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium text-text-secondary sm:text-base">
            <span>{PROFILE.roleHeadline}</span>
          </div>

          <div className="mt-4 flex items-center gap-2.5 font-mono text-sm text-accent-cyan sm:text-base">
            <span className="text-text-secondary">&gt;</span>
            <span aria-live="polite" className="min-h-[1.5rem]">
              {PROFILE.rotatingRoles[roleIndex]}
            </span>
          </div>

          <p className="mt-5 font-display text-xl font-medium text-text-primary sm:text-2xl">
            {PROFILE.tagline}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {PROFILE.heroIntro}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-accent-blue px-6 py-3 text-sm font-semibold text-white shadow-glow-blue transition hover:bg-blue-500"
            >
              Explore My Projects
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('resume')}
              className="inline-flex items-center gap-2 rounded-xl border border-midnight-border bg-midnight-card/80 px-5 py-3 text-sm font-semibold text-text-primary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-accent-cyan/35 bg-accent-cyan/10 px-5 py-3 text-sm font-semibold text-accent-cyan transition hover:bg-accent-cyan/20"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </button>
          </div>

          {/* Social links */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-midnight-border bg-midnight-card/60 px-3.5 py-2 font-mono text-xs text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-midnight-border bg-midnight-card/60 px-3.5 py-2 font-mono text-xs text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>

          {/* Verified academic facts strip */}
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'CGPA (Sem 6)', value: '9.27' },
              { label: 'Degree', value: 'B.E. CSE' },
              { label: 'Graduating Batch', value: '2027' },
              { label: 'Base', value: 'Bengaluru' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-midnight-border bg-midnight-card/70 px-3.5 py-3"
              >
                <p className="font-display text-lg font-bold text-text-primary sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right portrait column */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
            {/* Orbital ring */}
            <motion.div
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2rem] border border-dashed border-accent-cyan/25"
            />
            {/* Glow frame */}
            <div className="pointer-events-none absolute -inset-1 rounded-[1.75rem] bg-gradient-to-br from-accent-blue/40 via-accent-cyan/30 to-accent-indigo/40 blur-md" />

            <div className="glass-panel relative overflow-hidden rounded-[1.6rem] p-2">
              <div className="relative overflow-hidden rounded-[1.25rem]">
                <img
                  src={PROFILE.portraitPath}
                  alt="Portrait of Mohammed Shazan at K. S. Institute of Technology, Bengaluru"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050914] via-[#050914]/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-100">
                      K. S. Institute of Technology
                    </p>
                    <p className="font-mono text-[10px] text-accent-cyan">
                      VTU &middot; Bengaluru, India
                    </p>
                  </div>
                  <span className="rounded-full border border-accent-cyan/40 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-accent-cyan backdrop-blur-md">
                    9.27 CGPA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
