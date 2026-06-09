import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';
import { HiArrowDown, HiMail } from 'react-icons/hi';
import { useTypingEffect } from '@/hooks/useTypingEffect';
import { TYPING_STRINGS, STATS } from '@/data';
import { scrollToSection } from '@/utils';
import StatCard from '@/components/ui/StatCard';

const SOCIALS = [
  { icon: FaGithub,   href: 'https://github.com/rahu-ul',      label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/rahu-ul/', label: 'LinkedIn' },
  { icon: HiMail,     href: 'mailto:rahul.sharma2023@glbajajgroup.org',       label: 'Email' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function HeroSection() {
  const typed = useTypingEffect(TYPING_STRINGS);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-16"
      aria-label="Hero section"
    >
      {/* Glow blob behind avatar */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(127,255,212,0.07) 0%, transparent 65%)' }}
        aria-hidden
      />

      <div className="section-container w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)]">

          {/* ── Left ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Status badge */}
            <motion.div variants={item} className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono
                               bg-green-500/10 border border-green-600/40 text-green-700
                               dark:border-green-500/30 dark:text-green-400">
                <span className="w-1.5 h-1.5 rounded-full bg-green-600 dark:bg-green-400 animate-pulse" />
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.div variants={item}>
              <p className="font-mono text-teal-700 dark:text-acid text-sm tracking-widest mb-2">Hello, I'm</p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-ink-900 dark:text-white leading-tight">
                Rahul
                <br />
                <span className="bg-gradient-to-r from-teal-700 to-cyan-600 dark:from-acid dark:to-cyan-300 bg-clip-text text-transparent">
                  Sharma
                </span>
              </h1>
            </motion.div>

            {/* Typed role */}
            <motion.div variants={item} className="font-display text-xl sm:text-2xl text-ink-300 font-medium h-8">
              <span>{typed}</span>
              <span className="inline-block w-0.5 h-6 bg-acid ml-0.5 animate-blink align-middle" />
            </motion.div>

            {/* Bio */}
            <motion.p variants={item} className="text-ink-400 text-base leading-relaxed max-w-lg">
              4th-year B.Tech CS student from India (2023–2027), building{' '}
              <span className="text-white">full-stack web applications</span> that solve real problems.
              Passionate about clean code, scalable architecture, and{' '}
              <span className="text-white">impactful software</span>.
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection('#projects')}
                className="btn-primary flex items-center gap-2"
              >
                View My Work
                <HiArrowDown className="w-4 h-4" />
              </button>
              <a
                href="/resume.pdf"
                download
                className="btn-ghost flex items-center gap-2"
              >
                <FaDownload className="w-4 h-4" />
                Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={item} className="flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-ink-700 flex items-center justify-center
                             text-ink-400 hover:text-acid hover:border-acid hover:bg-acid/5
                             transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <span className="text-ink-700 text-sm font-mono">/ rahu-ul</span>
            </motion.div>
          </motion.div>

          {/* ── Right — Avatar ── */}
          <motion.div
            className="flex flex-col items-center gap-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Avatar container */}
            <div className="relative">
              {/* Spinning ring */}
              <motion.div
                className="absolute -inset-4 rounded-full border border-dashed border-acid/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              {/* Outer glow ring */}
              <div className="absolute -inset-2 rounded-full border border-acid/10" />

              {/* Avatar */}
              <div
                className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden
                           border-2 border-acid/40 shadow-acid animate-float"
              >
                {/* Placeholder avatar — replace with real image */}
                <div className="w-full h-full bg-gradient-to-br from-ink-800 via-ink-700 to-ink-800
                                flex items-center justify-center">
                  <span className="font-display text-6xl font-bold text-acid/60">RS</span>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                className="absolute -bottom-4 -left-8 card px-3 py-2 flex items-center gap-2"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                <div>
                  <p className="text-xs font-mono text-acid">500+</p>
                  <p className="text-xs text-ink-400">DSA Solved</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -right-8 card px-3 py-2 flex items-center gap-2"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <div>
                  <p className="text-xs font-mono text-acid">10+</p>
                  <p className="text-xs text-ink-400">Projects</p>
                </div>
              </motion.div>
            </div>

            {/* Location & year */}
            <div className="flex items-center gap-4 text-sm text-ink-500">
              <span className="flex items-center gap-1.5">
                <span>📍</span> India
              </span>
              <span className="w-px h-4 bg-ink-700" />
              <span className="flex items-center gap-1.5">
                <span>🎓</span> 4th Year, B.Tech CS (2023–2027)
              </span>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          {STATS.map(stat => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1
                   text-ink-600 hover:text-acid transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        aria-label="Scroll to about"
      >
        <span className="font-mono text-xs tracking-widest">scroll</span>
        <HiArrowDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}
