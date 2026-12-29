import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BrandMonogram } from '../ui/BrandMonogram';

export function Footer() {
  return (
    <footer className="border-t border-midnight-border bg-midnight-secondary/70 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <BrandMonogram size="sm" />
            <div>
              <p className="font-display text-base font-bold text-text-primary">{PROFILE.name}</p>
              <p className="text-xs text-text-secondary">
                Software Engineering &middot; Full-Stack &middot; AI/ML
              </p>
            </div>
          </div>
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-text-secondary">
            <MapPin className="h-3.5 w-3.5 text-accent-cyan" />
            {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:items-end">
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-midnight-border bg-midnight-card text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-midnight-border bg-midnight-card text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-midnight-border bg-midnight-card text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
          <p className="font-mono text-[11px] text-text-secondary">
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
