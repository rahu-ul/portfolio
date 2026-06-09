import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import SectionHeader from '@/components/ui/SectionHeader';

const GITHUB_USERNAME = 'rahu-ul';
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const CONTRIBUTION_CHART_URL = `https://ghchart.rshah.org/7fffd4/${GITHUB_USERNAME}`;

const PINNED_REPOS = [
  {
    name: 'PlayHub',
    desc: 'MERN video streaming platform with content discovery, creator interactions, and Gemini-powered features.',
    lang: 'JavaScript',
    href: GITHUB_PROFILE_URL,
  },
  {
    name: 'Shopora',
    desc: 'Full-stack e-commerce platform with product discovery, cart management, and order workflows.',
    lang: 'JavaScript',
    href: GITHUB_PROFILE_URL,
  },
  {
    name: 'RapidKV',
    desc: 'High-performance Java key-value storage system focused on fast in-memory data access.',
    lang: 'Java',
    href: GITHUB_PROFILE_URL,
  },
];

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f7df1e',
  Java: '#f89820',
};

export default function GitHubSection() {
  return (
    <section id="github" className="py-24 bg-ink-900/20">
      <div className="section-container">
        <SectionHeader
          tag="// github"
          title="Contribution activity"
          subtitle="A live view of my public GitHub activity and featured repositories."
        />

        {/* Contribution graph */}
        <motion.div
          className="card p-5 mb-8 overflow-x-auto hide-scrollbar"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-ink-400">Contributions in the last year</p>
            <span className="font-mono text-xs text-acid">@{GITHUB_USERNAME}</span>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${GITHUB_USERNAME}'s GitHub contribution activity`}
          >
            <img
              src={CONTRIBUTION_CHART_URL}
              alt={`${GITHUB_USERNAME}'s GitHub contributions in the last year`}
              className="w-full min-w-[700px]"
              loading="lazy"
            />
          </a>
        </motion.div>

        {/* Pinned repos */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PINNED_REPOS.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-4 flex flex-col gap-3 hover:border-acid/30 transition-all duration-300 group"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center gap-2">
                <FaGithub className="w-4 h-4 text-ink-500" />
                <span className="font-mono text-sm font-medium text-acid group-hover:underline">
                  {repo.name}
                </span>
              </div>
              <p className="text-ink-400 text-xs leading-relaxed">{repo.desc}</p>
              <div className="flex items-center gap-4 mt-auto text-xs text-ink-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: LANG_COLORS[repo.lang] }} />
                  {repo.lang}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Profile CTA */}
        <div className="text-center mt-8">
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2"
          >
            <FaGithub className="w-4 h-4" />
            View full profile
          </a>
        </div>
      </div>
    </section>
  );
}
