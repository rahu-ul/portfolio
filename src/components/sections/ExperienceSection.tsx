import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import { HiLocationMarker, HiCalendar } from 'react-icons/hi';
import SectionHeader from '@/components/ui/SectionHeader';
import { EXPERIENCE } from '@/data';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-ink-900/20">
      <div className="section-container">
        <SectionHeader
          tag="// experience"
          title="Open source & builds"
          subtitle="Contributions, hackathon work, and products I’ve built with the MERN stack."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-acid/50 via-acid/20 to-transparent" />

          <div className="space-y-8">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={exp.id}
                className="relative pl-14"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 w-10 h-10 rounded-xl bg-acid/10 border border-acid/30
                                flex items-center justify-center">
                  <FaBriefcase className="w-4 h-4 text-acid" />
                </div>

                <div className="card p-6 hover:border-acid/25 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display font-bold text-white text-lg">{exp.role}</h3>
                      <p className="text-acid font-medium text-sm mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-xs text-ink-500">
                      <span className="flex items-center gap-1">
                        <HiCalendar className="w-3.5 h-3.5" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <HiLocationMarker className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2 mb-4">
                    {exp.description.map((point, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-ink-300">
                        <span className="text-acid mt-1 shrink-0">›</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Skills used */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-ink-800/40">
                    {exp.skills.map(s => (
                      <span key={s} className="badge">{s}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Future marker */}
            <motion.div
              className="relative pl-14"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="absolute left-0 w-10 h-10 rounded-xl border border-dashed border-acid/30
                              flex items-center justify-center">
                <span className="text-acid text-lg">?</span>
              </div>
              <div className="card p-4 border-dashed">
                <p className="text-ink-500 text-sm font-mono">
                  <span className="text-acid">→</span> Your company name here?{' '}
                  <a href="mailto:rahul.sharma2023@glbajajgroup.org" className="text-acid hover:underline">
                    Let's talk.
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
