/** Curated accent palettes. Surfaces and text are derived from the accent, not recolored logos. */
export const PALETTES = [
  { id: 'violet', name: 'Royal Violet', color: '#8B5CF6' },
  { id: 'sapphire', name: 'Sapphire', color: '#2563EB' },
  { id: 'ocean', name: 'Glacier Blue', color: '#0EA5E9' },
  { id: 'teal', name: 'Deep Teal', color: '#14B8A6' },
  { id: 'emerald', name: 'Emerald', color: '#10B981' },
  { id: 'lime', name: 'Jade Lime', color: '#84CC16' },
  { id: 'amber', name: 'Champagne Gold', color: '#F59E0B' },
  { id: 'copper', name: 'Burnished Copper', color: '#EA580C' },
  { id: 'ruby', name: 'Ruby', color: '#E11D48' },
  { id: 'rose', name: 'Rose Quartz', color: '#EC4899' },
  { id: 'orchid', name: 'Orchid', color: '#D946EF' },
  { id: 'indigo', name: 'Cosmic Indigo', color: '#6366F1' },
  { id: 'silver', name: 'Platinum', color: '#CBD5E1', chroma: 0.21 },
  { id: 'graphite', name: 'Graphite', color: '#71717A', chroma: 0.08 },
  { id: 'amethyst', name: 'Amethyst', color: '#A855F7', chroma: 0.8 },
  { id: 'lavender', name: 'Lavender Mist', color: '#B4A0ED', chroma: 0.48 },
  { id: 'plum', name: 'Velvet Plum', color: '#782E83', chroma: 0.64 },
  { id: 'periwinkle', name: 'Periwinkle', color: '#818CF8', chroma: 0.68 },
  { id: 'arctic', name: 'Arctic Cyan', color: '#22D3EE', chroma: 0.82 },
  { id: 'azure', name: 'Azure', color: '#3B82F6', chroma: 0.78 },
  { id: 'navy', name: 'Midnight Navy', color: '#385878', chroma: 0.46 },
  { id: 'turquoise', name: 'Turquoise', color: '#2DD4BF', chroma: 0.72 },
  { id: 'mint', name: 'Mint Crystal', color: '#6EE7B7', chroma: 0.56 },
  { id: 'forest', name: 'Forest Jade', color: '#15803D', chroma: 0.85 },
  { id: 'olive', name: 'Olive Silk', color: '#8A9348', chroma: 0.49 },
  { id: 'chartreuse', name: 'Electric Lime', color: '#A3E635', chroma: 0.88 },
  { id: 'sunflower', name: 'Solar Yellow', color: '#EAB308', chroma: 0.9 },
  { id: 'bronze', name: 'Antique Bronze', color: '#B4854A', chroma: 0.54 },
  { id: 'peach', name: 'Peach Pearl', color: '#F6A77A', chroma: 0.57 },
  { id: 'coral', name: 'Coral Ember', color: '#F97066', chroma: 0.82 },
  { id: 'crimson', name: 'Crimson', color: '#C81E1E', chroma: 0.87 },
  { id: 'burgundy', name: 'Burgundy', color: '#8F2848', chroma: 0.6 },
  { id: 'magenta', name: 'Electric Magenta', color: '#E600A9', chroma: 0.95 },
  { id: 'blush', name: 'Blush Silk', color: '#DB9BB8', chroma: 0.47 },
  { id: 'sand', name: 'Ivory Sand', color: '#D0B99B', chroma: 0.26 },
  { id: 'obsidian', name: 'Obsidian', color: '#45454B', chroma: 0.035 },
] as const;

export type PaletteId = (typeof PALETTES)[number]['id'] | 'custom';
export const DEFAULT_PALETTE: PaletteId = 'sapphire';
export const DEFAULT_CUSTOM_COLOR = '#A78BFA';

export const PALETTE_FAMILIES = {
  'Violet & pink': ['violet', 'amethyst', 'lavender', 'plum', 'periwinkle', 'indigo', 'rose', 'orchid', 'magenta', 'blush'],
  'Blue & cyan': ['sapphire', 'ocean', 'arctic', 'azure', 'navy', 'teal', 'turquoise'],
  'Green': ['emerald', 'lime', 'mint', 'forest', 'olive', 'chartreuse'],
  'Warm & metallic': ['amber', 'copper', 'ruby', 'sunflower', 'bronze', 'peach', 'coral', 'crimson', 'burgundy'],
  'Neutral': ['silver', 'graphite', 'sand', 'obsidian'],
} as const;

export function isPaletteId(value: string | null): value is PaletteId {
  return value === 'custom' || PALETTES.some(palette => palette.id === value);
}

export function validHex(value: string | null): value is string {
  return /^#[0-9a-f]{6}$/i.test(value ?? '');
}

export function paletteColor(id: PaletteId, customColor: string): string {
  return id === 'custom' ? customColor : PALETTES.find(palette => palette.id === id)?.color ?? PALETTES[0].color;
}

function hueFromHex(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const lightness = (max + min) / 2;
  const saturation = delta ? delta / (1 - Math.abs(2 * lightness - 1)) : 0;
  let hue = 265;
  if (delta) {
    hue = (max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4) * 60;
    hue = (hue + 360) % 360;
  }
  return { hue, saturation };
}

function hslToRgb(hue: number, saturation: number, lightness: number): string {
  const c = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lightness - c / 2;
  const rgb = hue < 60 ? [c, x, 0] : hue < 120 ? [x, c, 0] : hue < 180 ? [0, c, x] : hue < 240 ? [0, x, c] : hue < 300 ? [x, 0, c] : [c, 0, x];
  return rgb.map(value => Math.round((value + m) * 255)).join(' ');
}

// Keep white labels legible on every accent, including bright custom hues.
function whiteContrast(rgb: string): number {
  const [r, g, b] = rgb.split(' ').map(value => {
    const v = Number(value) / 255;
    return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
  });
  return 1.05 / (.2126 * r + .7152 * g + .0722 * b + .05);
}

export function themeVariables(id: PaletteId, customColor: string, mode: 'dark' | 'light') {
  const color = paletteColor(id, customColor);
  const { hue, saturation } = hueFromHex(color);
  const preset = PALETTES.find(item => item.id === id);
  const chroma = preset && 'chroma' in preset ? preset.chroma : id === 'custom' ? Math.max(.04, Math.min(1, saturation / .75)) : 1;
  let primaryLightness = hue >= 35 && hue <= 175 ? .33 : .43;
  while (Math.min(
    whiteContrast(hslToRgb(hue, .8 * chroma, primaryLightness)),
    whiteContrast(hslToRgb(hue, .75 * chroma, primaryLightness)),
    whiteContrast(hslToRgb((hue + 12) % 360, .82 * chroma, primaryLightness + .04)),
  ) < 4.6) primaryLightness -= .01;
  const primary = hslToRgb(hue, .8 * chroma, primaryLightness);
  const secondary = hslToRgb(hue, .82 * chroma, mode === 'dark' ? .83 : .31);
  const tertiary = hslToRgb(hue, .7 * chroma, mode === 'dark' ? .72 : .38);
  return {
    '--theme-hue': `${hue.toFixed(2)}deg`,
    '--theme-chroma': String(chroma),
    '--accent-primary': primary,
    '--accent-secondary': secondary,
    '--accent-on-light': hslToRgb(hue, .82 * chroma, .31),
    '--accent-tertiary': tertiary,
    '--theme-swatch': color,
    '--theme-button-start': `hsl(${hue}deg ${75 * chroma}% ${primaryLightness * 100}%)`,
    '--theme-button-end': `hsl(${(hue + 12) % 360}deg ${82 * chroma}% ${(primaryLightness + .04) * 100}%)`,
  };
}
