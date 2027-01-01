import { useCallback, useEffect, useRef, useState } from 'react';

export type SoundCue = 'tap' | 'select' | 'reveal';
const STORAGE_KEY = 'ms_portfolio_sound';
const cuePaths: Record<SoundCue, string> = {
  tap: '/sounds/tap.mp3',
  select: '/sounds/select.mp3',
  reveal: '/sounds/reveal.mp3',
};
const cueVolumes: Record<SoundCue, number> = { tap: .34, select: .28, reveal: .36 };

export function useUiSound() {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) !== 'off'; }
    catch { return true; }
  });
  const preference = useRef(enabled);
  const unlocked = useRef(false);
  const players = useRef<Partial<Record<SoundCue, HTMLAudioElement>>>({});

  const play = useCallback((cue: SoundCue = 'tap') => {
    if (!preference.current || !unlocked.current || typeof Audio === 'undefined') return;
    const player = players.current[cue] ?? new Audio(cuePaths[cue]);
    players.current[cue] = player;
    player.volume = cueVolumes[cue];
    try {
      player.currentTime = 0;
      void player.play()?.catch(() => { /* sound is optional if browser blocks it */ });
    } catch { /* no supported audio playback */ }
  }, []);

  const startSound = useCallback((cue: SoundCue = 'reveal') => {
    preference.current = true;
    unlocked.current = true;
    setEnabled(true);
    play(cue);
  }, [play]);

  const toggle = useCallback(() => {
    if (preference.current) {
      preference.current = false;
      setEnabled(false);
      Object.values(players.current).forEach(player => { try { player.pause(); } catch { /* optional */ } });
    } else startSound('select');
  }, [startSound]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off'); } catch { /* optional */ }
  }, [enabled]);

  useEffect(() => {
    if (typeof Audio === 'undefined') return;
    // Fetch the compact clips early for immediate playback on the first tap.
    (Object.keys(cuePaths) as SoundCue[]).forEach(cue => {
      const player = players.current[cue] ?? new Audio(cuePaths[cue]);
      player.preload = 'auto';
      players.current[cue] = player;
    });
  }, []);

  useEffect(() => {
    // Arm the first real interaction; browsers cannot guarantee autoplay on arrival.
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>('button, a[href], [role="tab"], [role="button"]');
      if (!control || control.matches(':disabled, [aria-disabled="true"]') || control.dataset.uiSound === 'none') return;
      unlocked.current = true;
      const selection = control.matches('[role="tab"], [aria-pressed], .signature-skill-orbit-card') ||
        !!control.closest('#skills, #projects, nav');
      play(control.dataset.uiSound === 'reveal' ? 'reveal' : selection ? 'select' : 'tap');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [play]);

  return { soundEnabled: enabled, toggleSound: toggle, playSound: play, startSound };
}
