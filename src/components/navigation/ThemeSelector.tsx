import { useEffect, useId, useRef, useState } from 'react';
import { Check, Moon, Palette, RotateCcw, Search, Sun, X } from 'lucide-react';
import { DEFAULT_PALETTE, PALETTE_FAMILIES, PALETTES, paletteColor, type PaletteId } from '../../data/palettes';
import type { ThemeMode } from '../../hooks/useTheme';

interface ThemeSelectorProps {
  theme: ThemeMode;
  palette: PaletteId;
  customColor: string;
  onPaletteChange: (palette: PaletteId) => void;
  onCustomColor: (color: string) => void;
  onToggleTheme: () => void;
}

export function ThemeSelector({ theme, palette, customColor, onPaletteChange, onCustomColor, onToggleTheme }: ThemeSelectorProps) {
  const [open, setOpen] = useState(false);
  const [family, setFamily] = useState<keyof typeof PALETTE_FAMILIES | 'All'>('All');
  const [query, setQuery] = useState('');
  const activeName = palette === 'custom' ? 'Custom color' : PALETTES.find(item => item.id === palette)?.name;
  const visiblePalettes = PALETTES.filter(item =>
    (family === 'All' || (PALETTE_FAMILIES[family] as readonly string[]).includes(item.id)) &&
    item.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const close = () => { setOpen(false); trigger.current?.focus(); };

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div ref={root} className="theme-selector">
      <button ref={trigger} type="button" className="theme-trigger" title="Choose portfolio theme" aria-label="Choose portfolio theme" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        <Palette size={17} />
        <span className="hidden 2xl:inline">Themes</span>
        <span className="theme-current-dot" style={{ background: paletteColor(palette, customColor) }} />
      </button>
      {open && (
        <section id={panelId} className="theme-popover" aria-label="Appearance settings">
          <div className="theme-panel-heading">
            <div><h2>Personalize your view</h2><p>{PALETTES.length} signature colors · {activeName} selected</p></div>
            <button type="button" className="theme-panel-close" aria-label="Close theme selector" onClick={close}><X size={17} /></button>
          </div>
          <div className="theme-search">
            <Search size={14} aria-hidden="true" />
            <input type="search" aria-label="Search color themes" placeholder="Find a color..." value={query} onChange={event => setQuery(event.target.value)} />
          </div>
          <div className="theme-family-filter" role="group" aria-label="Color families">
            {(['All', ...Object.keys(PALETTE_FAMILIES)] as const).map(name => (
              <button key={name} type="button" aria-pressed={family === name} onClick={() => setFamily(name as typeof family)}>{name}</button>
            ))}
          </div>
          <div className="theme-preset-grid" role="group" aria-label="Color themes">
            {visiblePalettes.map(item => (
              <button key={item.id} type="button" className={`theme-swatch ${palette === item.id ? 'is-selected' : ''}`} aria-pressed={palette === item.id} onClick={() => onPaletteChange(item.id)}>
                <span className="theme-swatch-color" style={{ background: `linear-gradient(140deg, ${item.color}, color-mix(in srgb, ${item.color} 42%, #06060c))` }}>
                  {palette === item.id && <Check size={16} />}
                </span>
                <span>{item.name}</span>
              </button>
            ))}
            {visiblePalettes.length === 0 && <p className="theme-no-results">No matching colors. Try another search.</p>}
          </div>
          <div className="theme-custom-row">
            <label htmlFor={`${panelId}-custom`}><strong>Custom color</strong><small>Pick any color from the spectrum.</small></label>
            <input id={`${panelId}-custom`} type="color" value={customColor} onChange={event => onCustomColor(event.target.value)} aria-label="Custom theme color" className="theme-custom-input" />
            <button type="button" aria-pressed={palette === 'custom'} className="theme-use-custom" onClick={() => onPaletteChange('custom')}>{palette === 'custom' ? 'Active' : 'Use'}</button>
          </div>
          <div className="theme-mode-row">
            <button type="button" className="theme-reset" onClick={() => { onPaletteChange(DEFAULT_PALETTE); setFamily('All'); setQuery(''); }}><RotateCcw size={13} /> Default color</button>
            <button type="button" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} className="theme-mode-button">
              {theme === 'dark' ? <><Moon size={15} /> Dark</> : <><Sun size={15} /> Light</>}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
