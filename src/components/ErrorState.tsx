import Button from './ui/Button';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-danger/40 bg-danger/10 text-2xl font-bold shadow-[0_0_20px_rgba(255,68,68,0.35)]">
        !
      </div>
      <div className="space-y-1">
        <p className="font-semibold tracking-widest text-danger">CONNECTION FAULT</p>
        <p className="max-w-md text-xs text-secondary/70">{message}</p>
      </div>
      <Button variant="danger" onClick={onRetry}>
        ↻ Retry Connection
      </Button>
    </div>
  );
}
