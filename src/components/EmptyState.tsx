export default function EmptyState() {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center gap-3 px-6 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/5 text-3xl font-bold">
        ∅
      </div>
      <p className="text-glow font-semibold tracking-wide text-primary">No recruits detected.</p>
      <p className="max-w-xs text-xs text-secondary/60">
        Adjust your search or filters, or check back after the next transmission.
      </p>
    </div>
  );
}
