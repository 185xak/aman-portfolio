import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, LogIn } from 'lucide-react';
import { login } from '../../services/adminAuth.js';
import { isSupabaseConfigured } from '../../services/supabase.js';
import './AdminLogin.css';

export default function AdminLogin({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async e => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const res = await login(email.trim(), password);
      if (res.ok) onSuccess();
      else setError(res.error || 'Could not sign in.');
    } catch (err) {
      setError(err.message || 'Could not sign in.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-login-wrap">
      <div className="admin-page" style={{ maxWidth: 420 }}>
        <form className="admin-login" onSubmit={onSubmit} noValidate>
          <p className="eyebrow">Admin</p>
          <h1 className="admin-login__title">Sign in</h1>
          <p className="admin-login__sub">
            Sign in with your Supabase admin account.
          </p>
          {!isSupabaseConfigured ? (
            <div className="admin-login__error">
              Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
            </div>
          ) : null}
          {error ? <div className="admin-login__error">{error}</div> : null}
          <div className="admin-login__field">
            <label htmlFor="admin-email">Email</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
              autoFocus
            />
          </div>
          <div className="admin-login__field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <button
            className="admin-login__submit"
            type="submit"
            disabled={busy || !isSupabaseConfigured}
          >
            {busy ? 'Signing in…' : 'Sign in'}
            <LogIn size={16} style={{ marginLeft: 6, verticalAlign: '-2px' }} />
          </button>
          <Link to="/" className="admin-login__back">
            <ArrowLeft size={14} /> Back to site
          </Link>
        </form>
      </div>
    </div>
  );
}