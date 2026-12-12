import { useState, type FormEvent } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';

export function AuthScreen() {
  const { signIn, signUp } = useAuth();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setNotice('');
    setBusy(true);

    try {
      if (mode === 'login') {
        await signIn(email.trim(), password);
      } else {
        const hasSession = await signUp(email.trim(), password);
        if (!hasSession) {
          setNotice('Inscription reçue. Vérifiez votre boîte mail pour confirmer votre adresse avant de vous connecter.');
        } else {
          setNotice('Votre compte a été créé.');
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
    } finally {
      setBusy(false);
    }
  }

  const inputStyle = {
    width: '100%',
    boxSizing: 'border-box' as const,
    padding: '13px 14px',
    borderRadius: 8,
    border: '1px solid #303746',
    background: '#111722',
    color: '#f1f5f9',
    fontSize: 14,
    outline: 'none',
  };

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      background: '#080d16',
      color: '#f1f5f9',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>
      <section style={{
        width: '100%',
        maxWidth: 420,
        padding: 32,
        border: '1px solid #263142',
        borderRadius: 16,
        background: '#101722',
        boxShadow: '0 20px 70px rgba(0,0,0,.35)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <div style={{
            fontSize: 12,
            letterSpacing: 4,
            color: '#8da9d8',
            marginBottom: 14,
          }}>
            SOVEREIGN MIND
          </div>
          <h1 style={{ fontSize: 25, margin: 0, fontWeight: 600 }}>
            {mode === 'login' ? 'Bienvenue' : 'Créer un compte'}
          </h1>
          <p style={{ color: '#98a5b8', fontSize: 14, marginTop: 10 }}>
            {mode === 'login'
              ? 'Connectez-vous pour accéder à votre espace.'
              : 'Créez votre compte pour commencer.'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', fontSize: 13, marginBottom: 8 }}>
            Adresse e-mail
          </label>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nom@exemple.com"
            style={{ ...inputStyle, marginBottom: 20 }}
          />

          <label style={{ display: 'block', fontSize: 13, marginBottom: 8 }}>
            Mot de passe
          </label>
          <input
            type="password"
            required
            minLength={6}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="6 caractères minimum"
            style={{ ...inputStyle, marginBottom: 20 }}
          />

          {error && (
            <p role="alert" style={{
              color: '#ff9292',
              fontSize: 13,
              lineHeight: 1.5,
              margin: '0 0 16px',
            }}>
              {error}
            </p>
          )}

          {notice && (
            <p role="status" style={{
              color: '#9bc9ad',
              fontSize: 13,
              lineHeight: 1.5,
              margin: '0 0 16px',
            }}>
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            style={{
              width: '100%',
              padding: 14,
              border: 0,
              borderRadius: 8,
              background: busy ? '#52647d' : '#7898c7',
              color: '#08111e',
              fontWeight: 700,
              cursor: busy ? 'wait' : 'pointer',
              fontSize: 14,
            }}
          >
            {busy
              ? 'Veuillez patienter...'
              : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
          </button>
        </form>

        <div style={{
          textAlign: 'center',
          marginTop: 24,
          color: '#a4afbf',
          fontSize: 13,
        }}>
          {mode === 'login' ? 'Pas encore de compte ? ' : 'Déjà inscrit ? '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setError('');
              setNotice('');
            }}
            style={{
              border: 0,
              background: 'transparent',
              color: '#9dbce8',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            {mode === 'login' ? 'Créer un compte' : 'Se connecter'}
          </button>
        </div>
      </section>
    </main>
  );
}
