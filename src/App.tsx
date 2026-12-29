import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { BackToTop } from './components/layout/BackToTop';
import { CinematicIntro } from './components/animations/CinematicIntro';
import { AskShazan } from './components/portfolio/AskShazan';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useTheme } from './hooks/useTheme';
import { useUiSound } from './hooks/useUiSound';

const INTRO_SESSION_KEY = 'ms_intro_seen_session';

export function App() {
  const { theme, toggleTheme, palette, setPalette, customColor, chooseCustomColor } = useTheme();
  const { soundEnabled, toggleSound, playSound, startSound } = useUiSound();
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setShowIntro(false);
  }, []);

  const handleReveal = useCallback(() => playSound('reveal'), [playSound]);
  const handleStartSound = useCallback(() => startSound('reveal'), [startSound]);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <div className="min-h-screen bg-midnight-bg text-text-primary">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-accent-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>

          {showIntro && <CinematicIntro onComplete={handleIntroComplete} onReveal={handleReveal} onStartSound={handleStartSound} soundEnabled={soundEnabled} />}

          <ScrollProgress />
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            palette={palette}
            customColor={customColor}
            onPaletteChange={setPalette}
            onCustomColor={chooseCustomColor}
            onReplayIntro={handleReplayIntro}
            soundEnabled={soundEnabled}
            onToggleSound={toggleSound}
          />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>

          <Footer />
          <BackToTop />
          <AskShazan />
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
