import { motion } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi';
import SectionHeader from '@/components/ui/SectionHeader';
import { EDUCATION } from '@/data';

export default function EducationSection() {
  return (
    <section id="education" className="py-24">
      <div className="section-container">
        <SectionHeader
          tag="// education"
          title="Academic background"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.id}
              className="card p-6 hover:border-acid/25 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-acid/10 border border-acid/30
                                flex items-center justify-center shrink-0">
                  <HiAcademicCap className="w-5 h-5 text-acid" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-white text-base leading-tight">{edu.degree}</h3>
                  <p className="text-acid text-sm font-medium mt-0.5">{edu.institution}</p>

                  <div className="flex items-center gap-4 mt-2 text-xs text-ink-500">
                    <span>📅 {edu.duration}</span>
                    <span className="px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                      {edu.grade}
                    </span>
                  </div>

                  <p className="text-ink-400 text-sm mt-3 leading-relaxed">{edu.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Relevant courses */}
        <motion.div
          className="mt-8 card p-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-xs font-mono text-ink-500 mb-3">// relevant coursework</p>
          <div className="flex flex-wrap gap-2">
            {[
              'Data Structures & Algorithms',
              'Object-Oriented Programming',
              'Database Management Systems',
              'Operating Systems',
              'Computer Networks',
              'Machine Learning',
              'Artificial Intelligence',
              'Software Engineering',
              'Web Technologies',
              'Discrete Mathematics',
            ].map(course => (
              <span key={course} className="badge">{course}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
