import { motion } from 'framer-motion';
import { FaGithub, FaJava, FaLayerGroup } from 'react-icons/fa';
import SectionHeader from '@/components/ui/SectionHeader';

const FOCUS_AREAS = [
  {
    title: 'Scalable MERN Products',
    description: 'Building complete product experiences with React, Node.js, Express, and MongoDB, from responsive interfaces to reliable backend APIs.',
    detail: 'PlayHub · Shopora · RideFlow',
    icon: FaLayerGroup,
    color: '#7fffd4',
  },
  {
    title: 'Java Systems',
    description: 'Deepening my understanding of Java, data structures, multithreading, networking, and performance-focused backend development.',
    detail: 'RapidKV · DSA · Core Java',
    icon: FaJava,
    color: '#f89820',
  },
  {
    title: 'Open Source',
    description: 'Contributing fixes and improvements through collaborative development, pull requests, code reviews, and community feedback.',
    detail: '3 contributions · GSSOC · GitHub',
    icon: FaGithub,
    color: '#ffffff',
  },
];

export default function CurrentFocusSection() {
  return (
    <section id="current-focus" className="py-24">
      <div className="section-container">
        <SectionHeader
          tag="// current focus"
          title="What I'm working toward"
          subtitle="The technologies and engineering areas I am actively exploring through real projects."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FOCUS_AREAS.map((focus, i) => {
            const Icon = focus.icon;
            return (
              <motion.div
                key={focus.title}
                className="card p-6 hover:border-acid/30 transition-all duration-300 group"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: `${focus.color}15`,
                    border: `1px solid ${focus.color}30`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: focus.color }} />
                </div>

                <h3 className="font-display font-semibold text-white group-hover:text-acid transition-colors">
                  {focus.title}
                </h3>
                <p className="text-ink-400 text-sm leading-relaxed mt-2">{focus.description}</p>
                <p className="text-xs font-mono text-acid/70 mt-4">{focus.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
