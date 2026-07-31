import MultiSelect from './ui/MultiSelect';
import { formatDomainLabel } from '../utils/domain';

interface FiltersBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  availableDomains: string[];
  selectedDomains: string[];
  onDomainsChange: (domains: string[]) => void;
  availableSkills: string[];
  selectedSkills: string[];
  onSkillsChange: (skills: string[]) => void;
  dateOrder: 'newest' | 'oldest';
  onDateOrderChange: (order: 'newest' | 'oldest') => void;
}

export default function FiltersBar({
  searchTerm,
  onSearchChange,
  availableDomains,
  selectedDomains,
  onDomainsChange,
  availableSkills,
  selectedSkills,
  onSkillsChange,
  dateOrder,
  onDateOrderChange,
}: FiltersBarProps) {
  return (
    <div className="glass-panel neon-border animate-slide-up flex flex-col gap-3 rounded-xl p-4">
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-secondary/60">
          &gt;
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, register number, email, phone, skills, or domains..."
          className="w-full rounded-xl border border-border bg-card/60 py-3 pl-10 pr-4 text-sm text-primary placeholder:text-secondary/40 outline-none transition-colors focus:border-primary/60 focus:shadow-[0_0_16px_rgba(0,255,65,0.25)]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <MultiSelect
          label="Domain"
          options={availableDomains}
          selected={selectedDomains}
          onChange={onDomainsChange}
          labelFor={formatDomainLabel}
        />
        <MultiSelect
          label="Skills"
          options={availableSkills}
          selected={selectedSkills}
          onChange={onSkillsChange}
        />

        <select
          value={dateOrder}
          onChange={(e) => onDateOrderChange(e.target.value as 'newest' | 'oldest')}
          className="neon-border-hover rounded-xl border border-border bg-card/60 px-3 py-2.5 text-sm text-secondary outline-none transition-colors hover:text-primary focus:border-primary/60"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>
    </div>
  );
}
