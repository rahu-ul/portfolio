import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useCountUp } from '@/hooks/useCountUp';
import type { Stat } from '@/types';

export default function StatCard({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(stat.value, 1500, inView);

  return (
    <div
      ref={ref}
      className="card p-4 flex flex-col gap-1 hover:border-acid/30 transition-all duration-300"
    >
      <span className="font-display text-2xl font-bold text-acid">
        {count}{stat.suffix}
      </span>
      <span className="text-ink-400 text-xs">{stat.label}</span>
    </div>
  );
}
