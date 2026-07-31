const DOMAIN_LABEL_OVERRIDES: Record<string, string> = {
  'ai-ml': 'AI/ML',
  aiml: 'AI/ML',
};

export function normalizeDomain(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function formatDomainLabel(rawDomain: string): string {
  const key = rawDomain.trim().toLowerCase();
  if (DOMAIN_LABEL_OVERRIDES[key]) return DOMAIN_LABEL_OVERRIDES[key];
  return key
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
