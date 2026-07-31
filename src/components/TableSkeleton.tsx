const WIDTHS = ['w-28', 'w-40', 'w-48', 'w-32', 'w-36', 'w-36', 'w-28', 'w-20'];

export default function TableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div className="divide-y divide-border/60">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-6 px-4 py-3.5">
          {WIDTHS.map((w, j) => (
            <span
              key={j}
              className={`h-3.5 shrink-0 animate-pulse rounded bg-primary/10 ${w}`}
              style={{ animationDelay: `${(i * WIDTHS.length + j) * 15}ms` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
