import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Play, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BrandMonogram } from '../ui/BrandMonogram';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn } from '../../utils/cn';
import type { ThemeMode } from '../../hooks/useTheme';
import type { PaletteId } from '../../data/palettes';
import { ThemeSelector } from './ThemeSelector';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];
const NAV_IDS = NAV_ITEMS.map(item => item.id);

interface NavbarProps {
  theme: ThemeMode;
  palette: PaletteId;
  customColor: string;
  onPaletteChange: (palette: PaletteId) => void;
  onCustomColor: (color: string) => void;
  onToggleTheme: () => void;
  onReplayIntro: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function Navbar({ theme, onToggleTheme, palette, customColor, onPaletteChange, onCustomColor, onReplayIntro, soundEnabled, onToggleSound }: NavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const handleNavClick = (sectionId: string) => {
    setDrawerOpen(false);
    const hash = '#' + sectionId;
    if (location.pathname === '/' && location.hash === hash) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } else {
      navigate('/' + hash);
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed left-0 right-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'border-b border-midnight-border bg-midnight-bg/90 backdrop-blur-xl'
            : 'border-b border-midnight-border bg-midnight-bg/75 backdrop-blur-md',
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            to="/#home"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-2.5 text-text-primary transition hover:opacity-90"
            aria-label="Mohammed Shazan Home"
          >
            <BrandMonogram size="sm" />
            <span className="signature-navbar-brand text-base sm:text-2xl">
              {PROFILE.name}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'rounded-lg px-2.5 py-2 text-sm font-medium transition',
                    isActive
                      ? 'bg-accent-cyan/10 text-accent-cyan'
                      : 'text-text-secondary hover:bg-midnight-elevated/70 hover:text-text-primary',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay cinematic intro"
              aria-label="Replay cinematic intro"
              className="hidden h-9 items-center gap-1.5 rounded-lg border border-midnight-border bg-midnight-card/70 px-2.5 font-mono text-[11px] text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan sm:inline-flex"
            >
              <Play className="h-3 w-3" />
              <span className="hidden 2xl:inline">Intro</span>
            </button>

            <button
              type="button"
              data-ui-sound="none"
              onClick={onToggleSound}
              title={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
              aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
              aria-pressed={soundEnabled}
              className={cn('inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition', soundEnabled ? 'border-accent-cyan/50 bg-accent-blue/15 text-accent-cyan' : 'border-midnight-border bg-midnight-card/70 text-text-secondary')}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <ThemeSelector theme={theme} palette={palette} customColor={customColor} onPaletteChange={onPaletteChange} onCustomColor={onCustomColor} onToggleTheme={onToggleTheme} />

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden items-center rounded-full border border-accent-cyan/60 bg-accent-blue/10 px-4 py-2 text-sm font-semibold text-accent-cyan transition hover:bg-accent-blue/30 sm:inline-flex"
            >
              Hire Me
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-midnight-border bg-midnight-card/70 text-text-primary xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[70] xl:hidden"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute bottom-0 right-0 top-0 flex w-72 max-w-[85vw] flex-col border-l border-midnight-border bg-midnight-secondary p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BrandMonogram size="sm" />
                <span className="font-display text-base font-bold text-text-primary">Menu</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-midnight-border text-text-secondary hover:text-text-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1" aria-label="Mobile links">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === '/' && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition',
                      isActive
                        ? 'bg-accent-cyan/10 text-accent-cyan'
                        : 'text-text-secondary hover:bg-midnight-elevated hover:text-text-primary',
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 flex flex-col gap-3 border-t border-midnight-border pt-6">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onReplayIntro();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-midnight-border px-4 py-2.5 font-mono text-xs text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
              >
                <Play className="h-3.5 w-3.5" />
                Replay Intro
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full rounded-lg bg-accent-blue px-4 py-3 text-sm font-semibold text-white transition hover:bg-accent-blue/80"
              >
                Hire Me
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
