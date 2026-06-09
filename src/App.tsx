import { useEffect, useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/ui/CustomCursor';
import BackToTop from '@/components/ui/BackToTop';
import LoadingScreen from '@/components/ui/LoadingScreen';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import EducationSection from '@/components/sections/EducationSection';
import AchievementsSection from '@/components/sections/AchievementsSection';
import CurrentFocusSection from '@/components/sections/CurrentFocusSection';
import GitHubSection from '@/components/sections/GitHubSection';
import ContactSection from '@/components/sections/ContactSection';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(true);
  const shellClasses =
    theme === 'dark'
      ? 'bg-ink-950 text-ink-100'
      : 'bg-white text-ink-800';

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <LoadingScreen theme={theme} />;

  return (
    <div className={`relative min-h-screen font-body overflow-x-hidden transition-colors duration-300 ${shellClasses} ${theme}`}>
      {/* Ambient background */}
      <div className="fixed inset-0 grid-bg pointer-events-none" aria-hidden />
      <div className="fixed inset-0 noise-overlay" aria-hidden />
      {/* Radial glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(127,255,212,0.04) 0%, transparent 70%)' }}
        aria-hidden
      />

      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <AchievementsSection />
        <CurrentFocusSection />
        <GitHubSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
