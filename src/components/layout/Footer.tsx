import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';

const SOCIALS = [
  { icon: FaGithub,   href: 'https://github.com/rahu-ul',      label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/rahu-ul/', label: 'LinkedIn' },
  { icon: HiMail,     href: 'mailto:rahul.sharma2023@glbajajgroup.org',       label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-800/60 py-8">
      <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-acid text-sm">RS</span>
          <span className="text-ink-500 text-sm">
            Â© {new Date().getFullYear()} Rahul Sharma. Built with React + Vite.
          </span>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-8 h-8 rounded-lg border border-ink-800 flex items-center justify-center
                         text-ink-500 hover:text-acid hover:border-acid/50 transition-all duration-200"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

