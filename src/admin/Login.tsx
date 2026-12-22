import { useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import BrandLogo from '../components/BrandLogo';

export default function Login({ notAdminEmail }: { notAdminEmail?: string }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) setError(error.message === 'Invalid login credentials' ? 'Incorrect email or password.' : error.message);
  }

  return (
    <div className="admin-center admin-login-bg">
      <form className="admin-panel login-panel" onSubmit={onSubmit}>
        <BrandLogo />
        <h1>Admin Login</h1>
        <p className="login-sub">Sign in to manage products and enquiries.</p>

        {notAdminEmail && (
          <div className="admin-alert admin-alert-warn">
            <strong>{notAdminEmail}</strong> is signed in but does not have admin access.
            <button type="button" className="admin-link" onClick={() => supabase?.auth.signOut()}>Sign out</button>
          </div>
        )}

        <label className="admin-field">
          <span>Email</span>
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="admin-field">
          <span>Password</span>
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}

        <button className="admin-btn admin-btn-primary admin-btn-block" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
        <a href="/" className="admin-link login-back">← Back to website</a>
      </form>
    </div>
  );
}
