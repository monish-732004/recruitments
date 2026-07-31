import { useEffect, type ReactNode } from 'react';
import type { Recruit } from '../types/recruit';
import { formatDateTime } from '../utils/date';
import { formatDomainLabel } from '../utils/domain';
import Chip from './ui/Chip';

interface RecruitDetailsModalProps {
  recruit: Recruit | null;
  onClose: () => void;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-black/30 p-4">
      <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-secondary/80">
        <span className="text-primary/70">::</span> {title}
      </h3>
      {children}
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-widest text-secondary/50">{label}</p>
      <p className="truncate text-sm text-primary">{value}</p>
    </div>
  );
}

export default function RecruitDetailsModal({ recruit, onClose }: RecruitDetailsModalProps) {
  useEffect(() => {
    if (!recruit) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [recruit, onClose]);

  if (!recruit) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel neon-border animate-slide-up relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-[0_0_50px_rgba(0,255,65,0.15)]"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-border text-secondary transition-all hover:border-danger/60 hover:text-danger"
        >
          &times;
        </button>

        <div className="mb-5 pr-10">
          <p className="text-[10px] uppercase tracking-widest text-secondary/50">Recruit Profile</p>
          <h2 className="text-glow text-xl font-bold text-primary">{recruit.name}</h2>
        </div>

        <div className="space-y-4">
          <Section title="Basic Information">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Name" value={recruit.name} />
              <Field label="Register Number" value={recruit.reg_number} />
              <Field label="Email" value={recruit.email} />
              <Field label="Phone" value={recruit.phone} />
            </div>
          </Section>

          <Section title="Preferred Domains">
            <div className="flex flex-wrap gap-2">
              {recruit.domains?.length ? (
                recruit.domains.map((d) => (
                  <Chip key={d} tone="domain">
                    {formatDomainLabel(d)}
                  </Chip>
                ))
              ) : (
                <span className="text-sm text-secondary/40">—</span>
              )}
            </div>
          </Section>

          <Section title="Skills">
            <div className="flex flex-wrap gap-2">
              {recruit.skills?.length ? (
                recruit.skills.map((s) => (
                  <Chip key={s} tone="skill">
                    {s}
                  </Chip>
                ))
              ) : (
                <span className="text-sm text-secondary/40">—</span>
              )}
            </div>
          </Section>

          <Section title="Why do you want to join?">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-secondary/90">
              {recruit.why_join || '—'}
            </p>
          </Section>

          <Section title="Why should we choose you?">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-secondary/90">
              {recruit.why_you || '—'}
            </p>
          </Section>

          <Section title="Projects">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-secondary/90">
              {recruit.projects || '—'}
            </p>
          </Section>

          <Section title="Submission Time">
            <p className="text-sm text-accent">{formatDateTime(recruit.submitted_at)}</p>
          </Section>
        </div>
      </div>
    </div>
  );
}
