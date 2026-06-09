import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiMoon, HiSun } from 'react-icons/hi';
import { NAV_ITEMS } from '@/data';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { scrollToSection } from '@/utils';
import type { Theme } from '@/types';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
}

const sectionIds = NAV_ITEMS.map(item => item.href.replace('#', ''));

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (href: string) => {
    scrollToSection(href);
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-ink-950/80 backdrop-blur-md border-b border-ink-800/60 shadow-card'
            : 'bg-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 group"
              aria-label="Back to top"
            >
              <div className="w-8 h-8 rounded-lg border border-acid/50 flex items-center justify-center
                              group-hover:bg-acid/10 group-hover:border-acid transition-all duration-200">
                <span className="font-display font-bold text-sm text-acid">RS</span>
              </div>
              <span
                className={`font-display font-semibold hidden sm:block transition-colors duration-300 ${
                  theme === 'dark' ? 'text-white' : 'text-ink-900'
                }`}
              >
                Rahul<span className="text-acid">.</span>
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map(item => {
                const isActive = activeId === item.href.replace('#', '');
                return (
                  <button
                    key={item.href}
                    onClick={() => handleNav(item.href)}
                    className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'text-acid'
                        : 'text-ink-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-lg bg-acid/10 border border-acid/20"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Resume btn */}
              <a
                href="/resume.pdf"
                download
                className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-lg border border-acid/50
                           text-acid text-sm font-medium hover:bg-acid hover:text-ink-900
                           transition-all duration-200"
              >
                Resume
              </a>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-lg border border-ink-700 flex items-center justify-center
                           text-ink-400 hover:text-acid hover:border-acid transition-all duration-200"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <HiSun className="w-4 h-4" /> : <HiMoon className="w-4 h-4" />}
              </button>

              {/* Hamburger */}
              <button
                className="lg:hidden w-9 h-9 rounded-lg border border-ink-700 flex items-center justify-center
                           text-ink-400 hover:text-acid hover:border-acid transition-all duration-200"
                onClick={() => setMenuOpen(v => !v)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink-950/95 backdrop-blur-lg" onClick={() => setMenuOpen(false)} />
            <motion.nav
              className="relative z-10 flex flex-col items-center justify-center h-full gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.05 }}
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className="text-2xl font-display font-semibold text-ink-300 hover:text-acid transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.a
                href="/resume.pdf"
                download
                className="mt-4 btn-primary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Download Resume
              </motion.a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
