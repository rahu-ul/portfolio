import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiStar } from 'react-icons/hi';
import SectionHeader from '@/components/ui/SectionHeader';
import { PROJECTS } from '@/data';
import type { ProjectCategory } from '@/types';

const FILTERS: { label: string; value: ProjectCategory }[] = [
  { label: 'All',        value: 'all' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Frontend',   value: 'frontend' },
  { label: 'Backend',    value: 'backend' },
  { label: 'Java',       value: 'java' },
  { label: 'AI',         value: 'ai' },
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const filtered = PROJECTS.filter(p => filter === 'all' || p.category === filter);

  return (
    <section id="projects" className="py-24">
      <div className="section-container">
        <SectionHeader
          tag="// projects"
          title="Things I've built"
          subtitle="Selected work spanning full-stack products, streaming experiences, and Java systems — built end-to-end."
        />

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === f.value
                  ? 'bg-acid text-ink-900'
                  : 'card text-ink-400 hover:text-white hover:border-acid/30'
              }`}
            >
              {f.label}
              {f.value !== 'all' && (
                <span className="ml-1.5 text-xs opacity-60">
                  ({PROJECTS.filter(p => p.category === f.value).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                className="card group flex flex-col overflow-hidden
                           hover:border-acid/25 hover:shadow-card-hover transition-all duration-300"
              >
                {/* Project image / color banner */}
                <div
                  className="relative h-40 overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${project.color}18 0%, ${project.color}06 100%)` }}
                >
                  {/* Decorative grid */}
                  <div className="absolute inset-0 grid-bg opacity-50" />
                  {/* Project icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl
                                 border border-white/10"
                      style={{ backgroundColor: `${project.color}20` }}
                    >
                      {project.id === 'playhub' ? '▶️' :
                       project.id === 'rapidkv' ? '🗄️' :
                       project.id === 'anuvaad-india' ? '🎨' :
                       project.id === 'shopora' ? '🛍️' :
                       project.id === 'rideflow' ? '🚗' :
                       project.id === 'golden-knot-display' ? '💍' : '♻️'}
                    </div>
                  </div>
                  {/* Featured badge */}
                  {project.featured && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5
                                    rounded-full bg-acid/15 border border-acid/30 text-acid text-xs font-mono">
                      <HiStar className="w-3 h-3" />
                      featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1 gap-3">
                  <div>
                    <h3 className="font-display font-bold text-white text-lg leading-tight group-hover:text-acid transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-acid/70 text-xs font-mono mt-0.5">{project.tagline}</p>
                  </div>

                  <p className="text-ink-400 text-sm leading-relaxed flex-1">{project.description}</p>

                  {/* Features */}
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map(f => (
                      <li key={f} className="flex items-start gap-2 text-xs text-ink-500">
                        <span className="text-acid mt-0.5">›</span>
                        {f}
                      </li>
                    ))}
                    {project.features.length > 3 && (
                      <li className="text-xs text-ink-600 pl-4">+{project.features.length - 3} more</li>
                    )}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map(tag => (
                      <span key={tag} className="badge text-xs py-0.5">{tag}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-2 mt-auto border-t border-ink-800/40">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-ink-400 hover:text-acid transition-colors"
                      aria-label={`${project.title} GitHub`}
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-ink-400 hover:text-acid transition-colors"
                      aria-label={`${project.title} Live Demo`}
                    >
                      <FaExternalLinkAlt className="w-3 h-3" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-ink-500 text-sm mb-3">More projects on GitHub</p>
          <a
            href="https://github.com/rahu-ul"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2"
          >
            <FaGithub className="w-4 h-4" />
            View GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
