interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  pageSize: number;
}

export default function Pagination({ page, totalPages, onPageChange, totalItems, pageSize }: PaginationProps) {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-4 py-3 sm:flex-row">
      <p className="text-xs text-secondary/70">
        Showing <span className="text-primary">{start}</span>–<span className="text-primary">{end}</span> of{' '}
        <span className="text-primary">{totalItems}</span> recruits
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="rounded-lg border border-border px-3 py-1.5 text-xs text-secondary transition-all hover:border-primary/60 hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
        >
          Prev
        </button>
        {pageNumbers.map((n, i) =>
          n === '…' ? (
            <span key={`ellipsis-${i}`} className="px-2 text-xs text-secondary/50">
              …
            </span>
          ) : (
            <button
              key={n}
              onClick={() => onPageChange(n as number)}
              className={`min-w-[32px] rounded-lg border px-2.5 py-1.5 text-xs transition-all ${
                n === page
                  ? 'border-primary bg-primary/15 text-primary shadow-[0_0_10px_rgba(0,255,65,0.35)]'
                  : 'border-border text-secondary hover:border-primary/60 hover:text-primary'
              }`}
            >
              {n}
            </button>
          ),
        )}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="rounded-lg border border-border px-3 py-1.5 text-xs text-secondary transition-all hover:border-primary/60 hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function getPageNumbers(page: number, totalPages: number): (number | '…')[] {
  const pages: (number | '…')[] = [];
  const windowSize = 1;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - windowSize && i <= page + windowSize)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '…') {
      pages.push('…');
    }
  }
  return pages;
}
