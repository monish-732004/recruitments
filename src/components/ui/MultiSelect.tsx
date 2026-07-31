import { useEffect, useRef, useState } from 'react';

interface MultiSelectProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  labelFor?: (value: string) => string;
}

export default function MultiSelect({
  label,
  options,
  selected,
  onChange,
  placeholder,
  labelFor = (value) => value,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function toggle(option: string) {
    if (selected.includes(option)) {
      onChange(selected.filter((o) => o !== option));
    } else {
      onChange([...selected, option]);
    }
  }

  const summary = selected.length === 0 ? placeholder ?? `All ${label}` : `${selected.length} selected`;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="neon-border-hover flex w-full min-w-[160px] items-center justify-between gap-2 rounded-xl border border-border bg-card/60 px-3 py-2.5 text-left text-sm text-secondary transition-colors hover:text-primary"
      >
        <span className="truncate">
          <span className="mr-1 text-[10px] uppercase tracking-widest text-secondary/60">{label}</span>
          <span className={selected.length ? 'text-primary' : ''}>{summary}</span>
        </span>
        <span className={`text-xs transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="glass-panel neon-border animate-fade-in absolute left-0 top-full z-40 mt-2 max-h-64 w-56 overflow-y-auto rounded-xl p-2 shadow-[0_0_24px_rgba(0,255,65,0.15)]">
          {options.length === 0 && <p className="px-2 py-1.5 text-xs text-secondary/60">No options available</p>}
          {options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-secondary transition-colors hover:bg-primary/10 hover:text-primary"
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => toggle(option)}
                className="accent-primary"
              />
              {labelFor(option)}
            </label>
          ))}
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="mt-1 w-full rounded-lg px-2 py-1.5 text-left text-xs text-danger/80 transition-colors hover:bg-danger/10 hover:text-danger"
            >
              Clear selection
            </button>
          )}
        </div>
      )}
    </div>
  );
}
