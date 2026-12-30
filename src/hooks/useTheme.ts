import { useLayoutEffect, useState } from 'react';
import { DEFAULT_CUSTOM_COLOR, DEFAULT_PALETTE, isPaletteId, themeVariables, validHex, type PaletteId } from '../data/palettes';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'ms_portfolio_theme';
const PALETTE_KEY = 'ms_portfolio_palette';
const CUSTOM_KEY = 'ms_portfolio_custom_color';

function saved(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => saved(STORAGE_KEY) === 'light' ? 'light' : 'dark');
  const [palette, setPalette] = useState<PaletteId>(() => {
    const value = saved(PALETTE_KEY);
    return isPaletteId(value) ? value : DEFAULT_PALETTE;
  });
  const [customColor, setCustomColor] = useState(() => {
    const value = saved(CUSTOM_KEY);
    return validHex(value) ? value : DEFAULT_CUSTOM_COLOR;
  });

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.palette = palette;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    Object.entries(themeVariables(palette, customColor, theme)).forEach(([key, value]) => root.style.setProperty(key, value));
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name=theme-color]');
    if (themeColor) themeColor.content = getComputedStyle(root).backgroundColor;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
      localStorage.setItem(PALETTE_KEY, palette);
      localStorage.setItem(CUSTOM_KEY, customColor);
    } catch { /* preferences still work for this visit */ }
  }, [theme, palette, customColor]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const chooseCustomColor = (color: string) => {
    if (!validHex(color)) return;
    setCustomColor(color);
    setPalette('custom');
  };
  return { theme, setTheme, toggleTheme, palette, setPalette, customColor, chooseCustomColor };
}
