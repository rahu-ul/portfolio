import { motion } from 'framer-motion';
import type { Theme } from '@/types';

interface LoadingScreenProps {
  theme: Theme;
}

export default function LoadingScreen({ theme }: LoadingScreenProps) {
  return (
    <motion.div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-colors duration-300 ${
        theme === 'dark' ? 'bg-ink-950 text-ink-100' : 'bg-white text-ink-800'
      }`}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Logo mark */}
      <motion.div
        className="relative w-16 h-16 mb-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <rect x="2" y="2" width="60" height="60" rx="14" stroke="#7fffd4" strokeWidth="2" />
          <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
            fill="#7fffd4" fontSize="28" fontFamily="Space Grotesk" fontWeight="700">
            RS
          </text>
        </svg>
        <motion.div
          className="absolute inset-0 rounded-[14px] border border-acid/40"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Progress bar */}
      <div className={`w-48 h-0.5 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-ink-800' : 'bg-ink-200'}`}>
        <motion.div
          className="h-full bg-acid rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
      </div>

      <motion.p
        className={`mt-4 font-mono text-xs tracking-widest ${theme === 'dark' ? 'text-ink-500' : 'text-ink-400'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        initialising...
      </motion.p>
    </motion.div>
  );
}
