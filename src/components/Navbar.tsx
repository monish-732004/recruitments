import Button from './ui/Button';
import { formatRelativeTime } from '../utils/date';

interface NavbarProps {
  recruitCount: number;
  lastUpdated: Date | null;
  loading: boolean;
  onRefresh: () => void;
  onExport: () => void;
  exportDisabled: boolean;
  userEmail: string | null;
  onSignOut: () => void;
}

export default function Navbar({
  recruitCount,
  lastUpdated,
  loading,
  onRefresh,
  onExport,
  exportDisabled,
  userEmail,
  onSignOut,
}: NavbarProps) {
  return (
    <header className="glass-panel sticky top-0 z-30 animate-fade-in border-b border-border">
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-lg font-bold text-primary shadow-[0_0_16px_rgba(0,255,65,0.35)]">
            {'</>'}
          </div>
          <div>
            <h1 className="text-glow text-lg font-bold leading-tight tracking-wide text-primary sm:text-xl">
              Recruitment Dashboard
            </h1>
            <p className="text-xs tracking-wide text-secondary/80">ACM SIGCHI :: Recruitment Portal</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-xs font-semibold tracking-widest text-primary">SYSTEM ONLINE</span>
          </div>

          <div className="hidden items-center gap-1.5 rounded-lg border border-border bg-card/60 px-3 py-1.5 text-xs text-secondary sm:flex">
            <span className="text-accent">{recruitCount}</span>
            <span>recruits loaded</span>
            {lastUpdated && <span className="text-secondary/50">· updated {formatRelativeTime(lastUpdated)}</span>}
          </div>

          <Button variant="ghost" onClick={onRefresh} disabled={loading}>
            <span className={loading ? 'animate-spin' : ''}>&#8635;</span>
            Refresh
          </Button>
          <Button variant="primary" onClick={onExport} disabled={exportDisabled}>
            &#8615; Export CSV
          </Button>

          {userEmail && (
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-1.5 text-xs text-secondary">
              <span className="hidden text-secondary/70 sm:inline">{userEmail}</span>
              <button
                onClick={onSignOut}
                className="font-semibold text-danger/80 transition-colors hover:text-danger"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
