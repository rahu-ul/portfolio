import { motion } from 'framer-motion';

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({ tag, title, subtitle, align = 'left' }: SectionHeaderProps) {
  return (
    <motion.div
      className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-ink-400 text-base max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
      {/* Decorative line */}
      <div className={`mt-4 flex gap-1.5 ${align === 'center' ? 'justify-center' : ''}`}>
        <div className="w-8 h-0.5 bg-acid rounded-full" />
        <div className="w-4 h-0.5 bg-acid/40 rounded-full" />
        <div className="w-2 h-0.5 bg-acid/20 rounded-full" />
      </div>
    </motion.div>
  );
}
