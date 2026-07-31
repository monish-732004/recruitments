import type { Recruit } from '../types/recruit';

export function dedupeByRegNumber(recruits: Recruit[]): Recruit[] {
  const seen = new Set<string>();
  const result: Recruit[] = [];

  for (const recruit of recruits) {
    const key = recruit.reg_number.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(recruit);
  }

  return result;
}
