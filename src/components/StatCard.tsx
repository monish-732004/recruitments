import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  glow?: boolean;
  delay?: number;
}

export default function StatCard({ icon, label, value, glow = false, delay = 0 }: StatCardProps) {
  return (
    <div
      className="glass-panel neon-border-hover animate-slide-up group rounded-xl p-4"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/5 text-[10px] font-bold tracking-widest text-primary transition-transform duration-300 group-hover:scale-110 ${
            glow ? 'animate-glow-pulse' : ''
          }`}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <p className="truncate text-[11px] uppercase tracking-widest text-secondary/70">{label}</p>
          <p className="text-glow truncate text-xl font-bold text-primary">{value}</p>
        </div>
      </div>
    </div>
  );
}
