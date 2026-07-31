import type { Recruit } from '../types/recruit';
import { formatDomainLabel, normalizeDomain } from './domain';

export interface DomainCounts {
  web: number;
  aiml: number;
  creatives: number;
  events: number;
  corporate: number;
}

function matchesDomain(recruit: Recruit, aliases: string[]): boolean {
  const domains = (recruit.domains ?? []).map(normalizeDomain);
  const normalizedAliases = aliases.map(normalizeDomain);
  return domains.some((d) => normalizedAliases.includes(d));
}

export function getDomainCounts(recruits: Recruit[]): DomainCounts {
  return {
    web: recruits.filter((r) => matchesDomain(r, ['web', 'web development', 'web dev'])).length,
    aiml: recruits.filter((r) => matchesDomain(r, ['ai-ml', 'ai/ml', 'ai', 'ml', 'ai & ml', 'machine learning'])).length,
    creatives: recruits.filter((r) => matchesDomain(r, ['creatives', 'creative', 'design'])).length,
    events: recruits.filter((r) => matchesDomain(r, ['events', 'event'])).length,
    corporate: recruits.filter((r) => matchesDomain(r, ['corporate', 'corp'])).length,
  };
}

export interface RecruitmentInsights {
  totalApplications: number;
  mostPopularDomain: string;
  mostCommonSkill: string;
  averageSkillsPerApplicant: number;
  latestApplicant: string;
}

function topEntry(counts: Map<string, number>): string | null {
  let best: string | null = null;
  let bestCount = -1;
  for (const [key, count] of counts) {
    if (count > bestCount) {
      best = key;
      bestCount = count;
    }
  }
  return best;
}

export function getRecruitmentInsights(recruits: Recruit[]): RecruitmentInsights {
  if (recruits.length === 0) {
    return {
      totalApplications: 0,
      mostPopularDomain: '—',
      mostCommonSkill: '—',
      averageSkillsPerApplicant: 0,
      latestApplicant: '—',
    };
  }

  const domainCounts = new Map<string, number>();
  const skillCounts = new Map<string, number>();
  let totalSkills = 0;
  let latest = recruits[0];

  for (const recruit of recruits) {
    for (const domain of recruit.domains ?? []) {
      const key = domain.trim();
      if (!key) continue;
      domainCounts.set(key, (domainCounts.get(key) ?? 0) + 1);
    }
    for (const skill of recruit.skills ?? []) {
      const key = skill.trim();
      if (!key) continue;
      skillCounts.set(key, (skillCounts.get(key) ?? 0) + 1);
    }
    totalSkills += recruit.skills?.length ?? 0;

    if (new Date(recruit.submitted_at).getTime() > new Date(latest.submitted_at).getTime()) {
      latest = recruit;
    }
  }

  const topDomain = topEntry(domainCounts);
  const topSkill = topEntry(skillCounts);

  return {
    totalApplications: recruits.length,
    mostPopularDomain: topDomain ? formatDomainLabel(topDomain) : '—',
    mostCommonSkill: topSkill ?? '—',
    averageSkillsPerApplicant: Math.round((totalSkills / recruits.length) * 10) / 10,
    latestApplicant: latest.name,
  };
}
