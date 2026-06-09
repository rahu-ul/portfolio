import { motion } from 'framer-motion';
import { HiCode, HiLightBulb, HiGlobeAlt } from 'react-icons/hi';
import SectionHeader from '@/components/ui/SectionHeader';

const TRAITS = [
  {
    icon: HiCode,
    title: 'Clean Code First',
    desc: 'I write code that teammates — and future me — can read. Architecture over cleverness.',
    color: '#7fffd4',
  },
  {
    icon: HiLightBulb,
    title: 'Problem → Product',
    desc: 'Every project I build addresses a real-world gap. GreenSeva. Anuvaad. Sustainability tools.',
    color: '#ff6b35',
  },
  {
    icon: HiGlobeAlt,
    title: 'Impact-Driven',
    desc: 'I gravitate toward projects with social or environmental significance. Tech as a force for good.',
    color: '#818cf8',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: text */}
          <div>
            <SectionHeader
              tag="// about me"
              title="Building with purpose"
              subtitle="I'm Rahul Sharma, a 4th-year Computer Science student (2023–2027) focused on MERN stack development and core CS fundamentals."
            />

            <div className="space-y-4 text-ink-300 leading-relaxed">
              <p>
                I discovered coding through competitive programming, and what started as
                puzzle-solving quickly evolved into a passion for building MERN stack
                applications that make a difference.
              </p>
              <p>
                I contribute to open source through{' '}
                <span className="text-ink-900 dark:text-white font-medium">GSSOC</span>{' '}
                and have built{' '}
                <span className="text-ink-900 dark:text-white font-medium">Monestry 360</span>{' '}
                for Smart India Hackathon.
              </p>
              <p>
                When I'm not coding, I'm sharpening my DSA skills (500+ problems solved),
                revising DBMS, OOPS, Computer Networks, and Software Engineering, or contributing to open-source repositories.
              </p>
              <p>
                I'm actively seeking{' '}
                <span className="text-acid font-medium">
                  SDE / Full Stack / AI Engineer
                </span>{' '}
                roles where I can grow alongside exceptional engineers and ship products
                that users love.
              </p>
            </div>

            {/* Quick facts */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                ['📍', 'Location', 'India'],
                ['🎓', 'Degree',   'B.Tech CS (AI & DS)'],
                ['🎓', 'Degree',   'B.Tech CS'],
                ['📅', 'Year',     '4th Year (2023–2027)'],
                ['💼', 'Status',   'Open to opportunities'],
              ].map(([emoji, key, value]) => (
                <div key={key} className="card p-3 flex items-start gap-2">
                  <span className="text-base mt-0.5">{emoji}</span>
                  <div>
                    <p className="text-ink-500 text-xs font-mono">{key}</p>
                    <p className="text-ink-200 text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: trait cards */}
          <div className="flex flex-col gap-4">
            {TRAITS.map((trait, i) => (
              <motion.div
                key={trait.title}
                className="card p-5 flex gap-4 hover:border-acid/20 transition-all duration-300 group"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: `${trait.color}15`, border: `1px solid ${trait.color}30` }}
                >
                  <trait.icon className="w-5 h-5" style={{ color: trait.color }} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white mb-1">{trait.title}</h3>
                  <p className="text-ink-400 text-sm leading-relaxed">{trait.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Terminal block */}
            <motion.div
              className="card p-4 font-mono text-xs"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-1.5 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                <span className="ml-2 text-ink-600">rahul@portfolio ~</span>
              </div>
              <p className="text-acid">$ cat goals.txt</p>
              <p className="text-ink-300 mt-1">→ Land an SDE / Full Stack role</p>
              <p className="text-ink-300">→ Contribute to open-source at scale</p>
              <p className="text-ink-300">→ Build AI-powered products</p>
              <p className="text-ink-300">→ Write 1000+ lines of meaningful code daily</p>
              <p className="text-acid mt-2">$ <span className="animate-blink">▌</span></p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
