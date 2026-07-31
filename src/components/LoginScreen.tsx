import { useState, type FormEvent } from 'react';
import Button from './ui/Button';
import MatrixRain from './MatrixRain';

interface LoginScreenProps {
  onSignIn: (email: string, password: string) => Promise<void>;
}

export default function LoginScreen({ onSignIn }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSignIn(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-bg px-4 text-primary">
      <MatrixRain />
      <form
        onSubmit={handleSubmit}
        className="glass-panel neon-border animate-slide-up relative z-10 w-full max-w-sm rounded-2xl p-8 shadow-[0_0_50px_rgba(0,255,65,0.15)]"
      >
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-lg font-bold text-primary shadow-[0_0_16px_rgba(0,255,65,0.35)]">
            {'</>'}
          </div>
          <h1 className="text-glow text-lg font-bold tracking-wide text-primary">Restricted Access</h1>
          <p className="mt-1 text-xs tracking-widest text-secondary/70">ACM SIGCHI :: ADMIN AUTHENTICATION</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-[10px] uppercase tracking-widest text-secondary/60" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border bg-card/60 px-3 py-2.5 text-sm text-primary outline-none transition-colors focus:border-primary/60 focus:shadow-[0_0_16px_rgba(0,255,65,0.25)]"
              placeholder="admin@sigchi.org"
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase tracking-widest text-secondary/60" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border bg-card/60 px-3 py-2.5 text-sm text-primary outline-none transition-colors focus:border-primary/60 focus:shadow-[0_0_16px_rgba(0,255,65,0.25)]"
              placeholder="********"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">{error}</p>
          )}

          <Button type="submit" variant="primary" className="w-full" disabled={submitting}>
            {submitting ? 'Authenticating…' : '>> Access Terminal'}
          </Button>
        </div>

        <p className="mt-5 text-center text-[10px] tracking-widest text-secondary/40">
          UNAUTHORIZED ACCESS WILL BE LOGGED
        </p>
      </form>
    </div>
  );
}
