import { useState } from 'react';
import MatrixRain from './MatrixRain';
import Navbar from './Navbar';
import StatsGrid from './StatsGrid';
import InsightsSection from './InsightsSection';
import FiltersBar from './FiltersBar';
import RecruitsTable from './RecruitsTable';
import Pagination from './Pagination';
import TableSkeleton from './TableSkeleton';
import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import RecruitDetailsModal from './RecruitDetailsModal';
import { useRecruits } from '../hooks/useRecruits';
import { useFilteredRecruits } from '../hooks/useFilteredRecruits';
import { getDomainCounts, getRecruitmentInsights } from '../utils/insights';
import { exportRecruitsToCsv } from '../utils/csvExport';
import type { Recruit } from '../types/recruit';

interface DashboardProps {
  userEmail: string | null;
  onSignOut: () => void;
}

export default function Dashboard({ userEmail, onSignOut }: DashboardProps) {
  const { recruits, loading, error, lastUpdated, refresh } = useRecruits();
  const {
    searchTerm,
    setSearchTerm,
    selectedDomains,
    setSelectedDomains,
    availableDomains,
    selectedSkills,
    setSelectedSkills,
    availableSkills,
    sort,
    toggleSort,
    dateOrder,
    setDateOrder,
    filteredCount,
    filtered,
    paginated,
    page,
    setPage,
    totalPages,
    pageSize,
  } = useFilteredRecruits(recruits);

  const [selectedRecruit, setSelectedRecruit] = useState<Recruit | null>(null);

  const domainCounts = getDomainCounts(recruits);
  const insights = getRecruitmentInsights(recruits);

  return (
    <div className="relative min-h-screen bg-bg text-primary">
      <MatrixRain />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          recruitCount={recruits.length}
          lastUpdated={lastUpdated}
          loading={loading}
          onRefresh={refresh}
          onExport={() => exportRecruitsToCsv(filtered)}
          exportDisabled={loading || filtered.length === 0}
          userEmail={userEmail}
          onSignOut={onSignOut}
        />

        <main className="mx-auto w-full max-w-[1500px] flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <StatsGrid total={recruits.length} domainCounts={domainCounts} />
          </div>

          <InsightsSection insights={insights} />

          <FiltersBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            availableDomains={availableDomains}
            selectedDomains={selectedDomains}
            onDomainsChange={setSelectedDomains}
            availableSkills={availableSkills}
            selectedSkills={selectedSkills}
            onSkillsChange={setSelectedSkills}
            dateOrder={dateOrder}
            onDateOrderChange={setDateOrder}
          />

          <div className="glass-panel neon-border animate-slide-up overflow-hidden rounded-2xl">
            {loading ? (
              <TableSkeleton />
            ) : error ? (
              <ErrorState message={error} onRetry={refresh} />
            ) : filteredCount === 0 ? (
              <EmptyState />
            ) : (
              <>
                <RecruitsTable
                  recruits={paginated}
                  sort={sort}
                  onSort={toggleSort}
                  onViewDetails={setSelectedRecruit}
                />
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  totalItems={filteredCount}
                  pageSize={pageSize}
                />
              </>
            )}
          </div>
        </main>

        <footer className="border-t border-border py-4 text-center text-[11px] tracking-widest text-secondary/40">
          ACM SIGCHI RECRUITMENT TERMINAL // SECURE CONNECTION ESTABLISHED
        </footer>
      </div>

      <RecruitDetailsModal recruit={selectedRecruit} onClose={() => setSelectedRecruit(null)} />
    </div>
  );
}
