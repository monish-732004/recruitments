import { useMemo, useState } from 'react';
import type { Recruit, SortColumn, SortState } from '../types/recruit';

const PAGE_SIZE = 20;

function getSortValue(recruit: Recruit, column: SortColumn): string {
  const value = recruit[column];
  if (Array.isArray(value)) return value.join(', ').toLowerCase();
  return String(value ?? '').toLowerCase();
}

export function useFilteredRecruits(recruits: Recruit[]) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [sort, setSort] = useState<SortState>({ column: 'submitted_at', direction: 'desc' });
  const [page, setPage] = useState(1);

  const availableSkills = useMemo(() => {
    const set = new Set<string>();
    recruits.forEach((r) => (r.skills ?? []).forEach((s) => s.trim() && set.add(s.trim())));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [recruits]);

  const availableDomains = useMemo(() => {
    const set = new Set<string>();
    recruits.forEach((r) => (r.domains ?? []).forEach((d) => d.trim() && set.add(d.trim())));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [recruits]);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    let result = recruits.filter((recruit) => {
      if (selectedDomains.length > 0) {
        const domains = (recruit.domains ?? []).map((d) => d.toLowerCase());
        const hasDomain = selectedDomains.some((d) => domains.includes(d.toLowerCase()));
        if (!hasDomain) return false;
      }

      if (selectedSkills.length > 0) {
        const skills = (recruit.skills ?? []).map((s) => s.toLowerCase());
        const hasSkill = selectedSkills.some((s) => skills.includes(s.toLowerCase()));
        if (!hasSkill) return false;
      }

      if (term) {
        const haystack = [
          recruit.name,
          recruit.reg_number,
          recruit.email,
          recruit.phone,
          ...(recruit.skills ?? []),
          ...(recruit.domains ?? []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }

      return true;
    });

    result = [...result].sort((a, b) => {
      if (sort.column === 'submitted_at') {
        const diff = new Date(a.submitted_at).getTime() - new Date(b.submitted_at).getTime();
        return sort.direction === 'asc' ? diff : -diff;
      }
      const cmp = getSortValue(a, sort.column).localeCompare(getSortValue(b, sort.column));
      return sort.direction === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [recruits, searchTerm, selectedDomains, selectedSkills, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage],
  );

  function updateSearch(value: string) {
    setSearchTerm(value);
    setPage(1);
  }
  function updateDomains(domains: string[]) {
    setSelectedDomains(domains);
    setPage(1);
  }
  function updateSkills(skills: string[]) {
    setSelectedSkills(skills);
    setPage(1);
  }
  function toggleSort(column: SortColumn) {
    setSort((prev) => {
      if (prev.column === column) {
        return { column, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { column, direction: 'asc' };
    });
    setPage(1);
  }
  function setDateOrder(order: 'newest' | 'oldest') {
    setSort({ column: 'submitted_at', direction: order === 'newest' ? 'desc' : 'asc' });
    setPage(1);
  }

  const dateOrder: 'newest' | 'oldest' =
    sort.column === 'submitted_at' && sort.direction === 'asc' ? 'oldest' : 'newest';

  return {
    searchTerm,
    setSearchTerm: updateSearch,
    selectedDomains,
    setSelectedDomains: updateDomains,
    availableDomains,
    selectedSkills,
    setSelectedSkills: updateSkills,
    availableSkills,
    sort,
    toggleSort,
    dateOrder,
    setDateOrder,
    filteredCount: filtered.length,
    filtered,
    paginated,
    page: safePage,
    setPage,
    totalPages,
    pageSize: PAGE_SIZE,
  };
}
