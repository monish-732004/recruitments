import type { RecruitmentInsights } from '../utils/insights';

interface InsightsSectionProps {
  insights: RecruitmentInsights;
}

export default function InsightsSection({ insights }: InsightsSectionProps) {
  const items = [
    { tag: 'TOT', label: 'Total Applications', value: insights.totalApplications },
    { tag: 'TOP', label: 'Most Popular Domain', value: insights.mostPopularDomain },
    { tag: 'SKL', label: 'Most Common Skill', value: insights.mostCommonSkill },
    { tag: 'AVG', label: 'Avg. Skills / Applicant', value: insights.averageSkillsPerApplicant },
    { tag: 'NEW', label: 'Latest Applicant', value: insights.latestApplicant },
  ];

  return (
    <section className="animate-slide-up">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-glow text-sm font-semibold uppercase tracking-widest text-primary">
          :: AI Recruitment Insights
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item, i) => (
          <div
            key={item.label}
            className="glass-panel neon-border-hover animate-slide-up relative overflow-hidden rounded-xl p-4"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-secondary/70">
              <span className="text-[10px] font-bold text-accent/70">[{item.tag}]</span>
              {item.label}
            </div>
            <p className="text-glow mt-2 truncate text-lg font-bold text-accent">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
