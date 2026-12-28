import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, LogIn } from 'lucide-react';
import { login, DEMO_CREDENTIALS } from '../../services/adminAuth.js';
import './AdminLogin.css';

export default function AdminLogin({ onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = e => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    const res = login(username.trim(), password);
    setBusy(false);
    if (res.ok) {
      onSuccess();
    } else {
      setError(res.error || 'Could not sign in.');
    }
  };

  return (
    <div className="admin-login-wrap">
      <div className="admin-page" style={{ maxWidth: 420 }}>
        <form className="admin-login" onSubmit={onSubmit} noValidate>
          <p className="eyebrow">Admin</p>
          <h1 className="admin-login__title">Sign in</h1>
          <p className="admin-login__sub">
            Local demo mode. This login is not production-secure — it exists so you can
            manage projects in your browser until Supabase is configured.
          </p>
          {error ? <div className="admin-login__error">{error}</div> : null}
          <div className="admin-login__field">
            <label htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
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
          <button className="admin-login__submit" type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'} <LogIn size={16} style={{ marginLeft: 6, verticalAlign: '-2px' }} />
          </button>
          <div className="admin-login__hint">
            <strong>Demo credentials</strong><br />
            Username: <code>{DEMO_CREDENTIALS.username}</code><br />
            Password: <code>{DEMO_CREDENTIALS.password}</code>
          </div>
          <Link to="/" className="admin-login__back">
            <ArrowLeft size={14} /> Back to site
          </Link>
        </form>
      </div>
    </div>
  );
}