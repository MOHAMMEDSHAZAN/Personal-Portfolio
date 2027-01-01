import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 left-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-midnight-border bg-midnight-card/90 text-text-primary shadow-glass backdrop-blur-md transition hover:border-accent-cyan/60 hover:text-accent-cyan"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
