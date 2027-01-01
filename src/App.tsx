import './App.css';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ImpactSection } from './components/ImpactSection';
import { PWAStatusBanner } from './components/PWAStatusBanner';
import { SkillsSection } from './components/SkillsSection';
import { usePWA } from './hooks/usePWA';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    canInstall,
    installApp,
    updateReady,
    applyUpdate,
    dismissUpdate,
    isOffline,
  } = usePWA();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        canInstall={canInstall}
        onInstall={installApp}
      />

      <main id="main-content">
        <Hero />
        <SkillsSection />
        <ExperienceSection />
        <ImpactSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />

      <PWAStatusBanner
        updateReady={updateReady}
        isOffline={isOffline}
        onApplyUpdate={applyUpdate}
        onDismissUpdate={dismissUpdate}
      />
    </>
  );
}

export default App;
