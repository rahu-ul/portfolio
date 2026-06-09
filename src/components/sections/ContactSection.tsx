import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMail, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi';
import SectionHeader from '@/components/ui/SectionHeader';

const SOCIALS = [
  { icon: FaGithub,   href: 'https://github.com/rahu-ul',      label: 'GitHub',   handle: 'rahu-ul' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/rahu-ul/', label: 'LinkedIn', handle: '/in/rahu-ul/' },
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Simulated submission — wire up to EmailJS / Formspree in production
    await new Promise(r => setTimeout(r, 1200));
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="section-container">
        <SectionHeader
          tag="// contact"
          title="Let's build something"
          subtitle="Actively seeking SDE, Full Stack, and AI Engineer opportunities. Open to full-time and freelance work."
          align="center"
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">

          {/* ── Left info (2/5) ── */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-acid/10 border border-acid/30 flex items-center justify-center">
                  <HiMail className="w-4 h-4 text-acid" />
                </div>
                <div>
                  <p className="text-xs text-ink-500">Email</p>
                  <a href="mailto:rahul.sharma2023@glbajajgroup.org" className="text-sm text-white hover:text-acid transition-colors">
                    rahul.sharma2023@glbajajgroup.org
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-acid/10 border border-acid/30 flex items-center justify-center">
                  <HiLocationMarker className="w-4 h-4 text-acid" />
                </div>
                <div>
                  <p className="text-xs text-ink-500">Location</p>
                  <p className="text-sm text-white">India (open to remote)</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="space-y-2">
              {SOCIALS.map(({ icon: Icon, href, label, handle }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card flex items-center gap-3 p-3 hover:border-acid/30 transition-all duration-200 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-ink-800 border border-ink-700 flex items-center justify-center
                                  group-hover:border-acid/50 transition-colors">
                    <Icon className="w-3.5 h-3.5 text-ink-400 group-hover:text-acid transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-500">{label}</p>
                    <p className="text-sm text-ink-300 group-hover:text-acid transition-colors">{handle}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Resume download */}
            <a
              href="/resume.pdf"
              download
              className="btn-primary w-full flex items-center justify-center gap-2 text-center"
            >
              Download Resume
            </a>
          </div>

          {/* ── Right form (3/5) ── */}
          <motion.form
            onSubmit={handleSubmit}
            className="lg:col-span-3 card p-6 space-y-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-ink-500 font-mono mb-1.5">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  required
                  placeholder="Your name"
                  className="w-full px-3 py-2.5 rounded-lg bg-ink-800 border border-ink-700 text-sm text-white
                             placeholder:text-ink-600 focus:border-acid focus:ring-1 focus:ring-acid
                             outline-none transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-xs text-ink-500 font-mono mb-1.5">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  required
                  placeholder="your@email.com"
                  className="w-full px-3 py-2.5 rounded-lg bg-ink-800 border border-ink-700 text-sm text-white
                             placeholder:text-ink-600 focus:border-acid focus:ring-1 focus:ring-acid
                             outline-none transition-all duration-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-ink-500 font-mono mb-1.5">Subject *</label>
              <input
                type="text"
                value={form.subject}
                onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                required
                  placeholder="Collaboration / Project / Job opportunity / ..."
                className="w-full px-3 py-2.5 rounded-lg bg-ink-800 border border-ink-700 text-sm text-white
                           placeholder:text-ink-600 focus:border-acid focus:ring-1 focus:ring-acid
                           outline-none transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-xs text-ink-500 font-mono mb-1.5">Message *</label>
              <textarea
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                required
                rows={5}
                placeholder="Tell me about the opportunity or project..."
                className="w-full px-3 py-2.5 rounded-lg bg-ink-800 border border-ink-700 text-sm text-white
                           placeholder:text-ink-600 focus:border-acid focus:ring-1 focus:ring-acid
                           outline-none transition-all duration-200 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary w-full flex items-center justify-center gap-2
                         disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>
                  <div className="w-4 h-4 border-2 border-ink-900/30 border-t-ink-900 rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <HiPaperAirplane className="w-4 h-4" />
                  Send Message
                </>
              )}
            </button>

            {status === 'success' && (
              <motion.p
                className="text-center text-sm text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg py-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                ✓ Message sent! I'll get back to you soon.
              </motion.p>
            )}
            {status === 'error' && (
              <p className="text-center text-sm text-red-400">
                Something went wrong. Please email directly at rahul.sharma2023@glbajajgroup.org
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
