import type { ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
  tone?: 'domain' | 'skill';
}

export default function Chip({ children, tone = 'domain' }: ChipProps) {
  const toneClasses =
    tone === 'domain'
      ? 'border-primary/40 bg-primary/10 text-primary shadow-[0_0_10px_rgba(0,255,65,0.15)]'
      : 'border-accent/40 bg-accent/10 text-accent shadow-[0_0_10px_rgba(124,255,158,0.15)]';

  return (
    <span
      className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium tracking-wide transition-transform duration-200 hover:scale-105 ${toneClasses}`}
    >
      {children}
    </span>
  );
}
