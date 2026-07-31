import type { Recruit } from '../types/recruit';

const COLUMNS: { key: keyof Recruit; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'reg_number', label: 'Register Number' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'domains', label: 'Domains' },
  { key: 'skills', label: 'Skills' },
  { key: 'why_join', label: 'Why Join' },
  { key: 'why_you', label: 'Why You' },
  { key: 'projects', label: 'Projects' },
  { key: 'submitted_at', label: 'Submitted At' },
];

function escapeCell(value: unknown): string {
  let text: string;
  if (Array.isArray(value)) {
    text = value.join('; ');
  } else if (value == null) {
    text = '';
  } else {
    text = String(value);
  }
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function exportRecruitsToCsv(recruits: Recruit[], filename = 'recruits-export.csv'): void {
  const header = COLUMNS.map((c) => c.label).join(',');
  const rows = recruits.map((recruit) => COLUMNS.map((c) => escapeCell(recruit[c.key])).join(','));
  const csvContent = [header, ...rows].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
