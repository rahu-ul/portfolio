import { motion } from 'framer-motion';
import { FaCode, FaGithub, FaTrophy, FaBriefcase } from 'react-icons/fa';
import SectionHeader from '@/components/ui/SectionHeader';
import { ACHIEVEMENTS } from '@/data';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  FaCode, FaGithub, FaTrophy, FaBriefcase,
};

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 bg-ink-900/20">
      <div className="section-container">
        <SectionHeader
          tag="// achievements"
          title="Milestones & highlights"
          align="center"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACHIEVEMENTS.map((ach, i) => {
            const Icon = ICON_MAP[ach.icon] ?? FaCode;
            return (
              <motion.div
                key={ach.id}
                className="card p-5 text-center hover:border-acid/25 transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center
                               transition-all duration-300"
                  style={{
                    backgroundColor: `${ach.color}15`,
                    border: `1px solid ${ach.color}30`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: ach.color }} />
                </div>
                <h3 className="font-display font-semibold text-white text-sm leading-tight mb-2">
                  {ach.title}
                </h3>
                <p className="text-ink-400 text-xs leading-relaxed">{ach.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
