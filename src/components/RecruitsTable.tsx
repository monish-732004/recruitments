import type { Recruit, SortColumn, SortState } from '../types/recruit';
import { formatDateTime } from '../utils/date';
import { formatDomainLabel } from '../utils/domain';
import Chip from './ui/Chip';

interface Column {
  key: SortColumn;
  label: string;
}

const COLUMNS: Column[] = [
  { key: 'name', label: 'Name' },
  { key: 'reg_number', label: 'Register Number' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'domains', label: 'Domains' },
  { key: 'skills', label: 'Skills' },
  { key: 'submitted_at', label: 'Submitted At' },
];

interface RecruitsTableProps {
  recruits: Recruit[];
  sort: SortState;
  onSort: (column: SortColumn) => void;
  onViewDetails: (recruit: Recruit) => void;
}

function ChipOverflow({ values, tone }: { values: string[]; tone: 'domain' | 'skill' }) {
  const visible = values.slice(0, 2);
  const remaining = values.length - visible.length;
  if (values.length === 0) return <span className="text-secondary/40">—</span>;
  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((v) => (
        <Chip key={v} tone={tone}>
          {tone === 'domain' ? formatDomainLabel(v) : v}
        </Chip>
      ))}
      {remaining > 0 && <Chip tone={tone}>+{remaining}</Chip>}
    </div>
  );
}

export default function RecruitsTable({ recruits, sort, onSort, onViewDetails }: RecruitsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
        <thead className="sticky top-0 z-10">
          <tr className="bg-gradient-to-b from-[#0f1f14] to-[#061009] shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            {COLUMNS.map((col) => {
              const active = sort.column === col.key;
              return (
                <th
                  key={col.key}
                  onClick={() => onSort(col.key)}
                  className="cursor-pointer select-none whitespace-nowrap border-b border-primary/30 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-secondary/90 transition-colors hover:text-primary"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.label}
                    <span className={`text-[10px] transition-opacity ${active ? 'text-primary opacity-100' : 'opacity-30'}`}>
                      {active && sort.direction === 'desc' ? '▼' : '▲'}
                    </span>
                  </span>
                </th>
              );
            })}
            <th className="whitespace-nowrap border-b border-primary/30 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-secondary/90">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {recruits.map((recruit, i) => (
            <tr
              key={recruit.id}
              className={`animate-slide-up group border-b border-border/50 transition-all duration-200 hover:border-primary/50 hover:bg-primary/5 hover:shadow-[inset_0_0_0_1px_rgba(0,255,65,0.3)] ${
                i % 2 === 0 ? 'bg-white/[0.015]' : 'bg-transparent'
              }`}
              style={{ animationDelay: `${Math.min(i, 20) * 25}ms` }}
            >
              <td className="whitespace-nowrap px-4 py-3.5 font-medium text-primary">{recruit.name}</td>
              <td className="whitespace-nowrap px-4 py-3.5 text-secondary">{recruit.reg_number}</td>
              <td className="whitespace-nowrap px-4 py-3.5 text-secondary">{recruit.email}</td>
              <td className="whitespace-nowrap px-4 py-3.5 text-secondary">{recruit.phone}</td>
              <td className="px-4 py-3.5">
                <ChipOverflow values={recruit.domains ?? []} tone="domain" />
              </td>
              <td className="px-4 py-3.5">
                <ChipOverflow values={recruit.skills ?? []} tone="skill" />
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 text-secondary/80">
                {formatDateTime(recruit.submitted_at)}
              </td>
              <td className="whitespace-nowrap px-4 py-3.5">
                <button
                  onClick={() => onViewDetails(recruit)}
                  className="ripple relative rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-all duration-200 hover:scale-105 hover:bg-primary/20 hover:shadow-[0_0_14px_rgba(0,255,65,0.4)]"
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
