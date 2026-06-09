import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCode, FaJava, FaReact, FaNodeJs, FaGitAlt, FaGithub,
  FaDatabase, FaServer, FaBrain, FaTools, FaBook,
} from 'react-icons/fa';
import {
  SiJavascript, SiHtml5, SiCss, SiVite,
  SiTailwindcss, SiFramer, SiExpress, SiMongodb, SiFirebase,
  SiTensorflow, SiPandas,
} from 'react-icons/si';
import { HiDesktopComputer } from 'react-icons/hi';
import SectionHeader from '@/components/ui/SectionHeader';
import { SKILL_CATEGORIES } from '@/data';
import type { Skill } from '@/types';

// Icon resolver
const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  FaCode, FaJava, FaReact, FaNodeJs, FaGitAlt, FaGithub,
  FaDatabase, FaServer, FaBrain, FaTools,
  FaBook,
  SiJavascript, SiHtml5, SiCss, SiVite,
  SiTailwindcss, SiFramer, SiExpress, SiMongodb, SiFirebase,
  SiTensorflow, SiPandas,
  HiDesktopComputer,
};

function SkillPill({ skill }: { skill: Skill }) {
  const Icon = ICON_MAP[skill.icon] ?? FaCode;
  return (
    <motion.div
      className="group flex items-center gap-3 card p-3 hover:border-acid/30
                 hover:bg-ink-800/60 transition-all duration-200 cursor-default"
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${skill.color}18` }}
      >
        <Icon className="w-4 h-4" style={{ color: skill.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-ink-200 text-sm font-medium truncate">{skill.name}</span>
          <span className="text-ink-500 text-xs font-mono ml-2 shrink-0">{skill.level}%</span>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-ink-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: skill.color }}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const CategoryIcon = (iconName: string) => ICON_MAP[iconName] ?? FaCode;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="py-24 bg-ink-900/20">
      <div className="section-container">
        <SectionHeader
          tag="// skills"
          title="What I work with"
          subtitle="A curated stack built through real projects, coursework, and relentless tinkering."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SKILL_CATEGORIES.map((cat, i) => {
            const Icon = CategoryIcon(cat.icon);
            return (
              <button
                key={cat.label}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeTab === i
                    ? 'bg-acid text-ink-900 shadow-acid-sm'
                    : 'card text-ink-400 hover:text-white hover:border-acid/30'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skill grid */}
        <motion.div
          key={activeTab}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {SKILL_CATEGORIES[activeTab].skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <SkillPill skill={skill} />
            </motion.div>
          ))}
        </motion.div>

        {/* All skills cloud */}
        <div className="mt-12 pt-8 border-t border-ink-800/50">
          <p className="text-ink-500 text-xs font-mono mb-4">// all technologies</p>
          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.flatMap(cat => cat.skills).map(skill => (
              <span key={skill.name} className="badge">{skill.name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
