import Dashboard from './components/Dashboard';
import LoginScreen from './components/LoginScreen';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user, initializing, signIn, signOut } = useAuth();

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg text-sm tracking-widest text-primary/70">
        Establishing secure connection...
      </div>
    );
  }

  if (!user) {
    return <LoginScreen onSignIn={signIn} />;
  }

  return <Dashboard userEmail={user.email ?? null} onSignOut={signOut} />;
}
