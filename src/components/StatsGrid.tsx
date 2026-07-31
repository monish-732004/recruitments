import StatCard from './StatCard';
import type { DomainCounts } from '../utils/insights';

interface StatsGridProps {
  total: number;
  domainCounts: DomainCounts;
}

export default function StatsGrid({ total, domainCounts }: StatsGridProps) {
  const stats = [
    { icon: 'USR', label: 'Total Applicants', value: total, glow: true },
    { icon: 'AI', label: 'AI/ML Applicants', value: domainCounts.aiml },
    { icon: 'WEB', label: 'Web Applicants', value: domainCounts.web },
    { icon: 'ART', label: 'Creatives', value: domainCounts.creatives },
    { icon: 'EVT', label: 'Events', value: domainCounts.events },
    { icon: 'ORG', label: 'Corporate', value: domainCounts.corporate },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {stats.map((stat, i) => (
        <StatCard key={stat.label} {...stat} delay={i * 60} />
      ))}
    </div>
  );
}
