import { useEffect, useState, type ReactNode } from 'react';
import { Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { BoxIcon, EyeIcon, InboxIcon, LogoutIcon } from '../components/Icons';
import Login from './Login';
import BrandLogo from '../components/BrandLogo';
import ProductsList from './ProductsList';
import ProductEditor from './ProductEditor';
import Enquiries from './Enquiries';
import '../styles/admin.css';

type AuthState =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | { status: 'not-admin'; session: Session }
  | { status: 'admin'; session: Session };

function useAdminAuth(): AuthState {
  const [state, setState] = useState<AuthState>({ status: 'loading' });

  useEffect(() => {
    if (!supabase) return;
    let alive = true;

    async function resolve(session: Session | null) {
      if (!session) return alive && setState({ status: 'signed-out' });
      const { data, error } = await supabase!.rpc('is_admin');
      if (!alive) return;
      setState(!error && data === true ? { status: 'admin', session } : { status: 'not-admin', session });
    }

    supabase.auth.getSession().then(({ data }) => resolve(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      // Defer to avoid calling Supabase inside the auth callback.
      setTimeout(() => resolve(session), 0);
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return state;
}

function SetupNotice() {
  return (
    <div className="admin-center">
      <div className="admin-panel setup-notice">
        <img src="/logo-mark-transparent.png" alt="" width="89" height="64" />
        <h1>Connect the database</h1>
        <p>The admin dashboard needs a Supabase project. Add these environment variables and restart / redeploy:</p>
        <pre>VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co{'\n'}VITE_SUPABASE_ANON_KEY=your-anon-public-key</pre>
        <p>Then run <code>supabase/schema.sql</code> in the Supabase SQL editor. Full steps are in <code>README.md</code>.</p>
      </div>
    </div>
  );
}

function Shell({ email, children }: { email: string; children: ReactNode }) {
  const navigate = useNavigate();
  async function signOut() {
    await supabase?.auth.signOut();
    navigate('/admin/login');
  }
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <BrandLogo tone="light" />
          <span className="admin-brand-label">Admin Panel</span>
        </div>
        <nav className="admin-nav">
          <NavLink to="/admin/products"><BoxIcon size={18} /> Products</NavLink>
          <NavLink to="/admin/enquiries"><InboxIcon size={18} /> Enquiries</NavLink>
          <a href="/" target="_blank" rel="noopener noreferrer"><EyeIcon size={18} /> View Website</a>
        </nav>
        <div className="admin-user">
          <span title={email}>{email}</span>
          <button className="admin-btn admin-btn-ghost" onClick={signOut}><LogoutIcon size={16} /> Sign out</button>
        </div>
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}

export default function AdminApp() {
  useEffect(() => {
    document.title = 'Admin | Elemark Impex LLP';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const auth = useAdminAuth();

  if (!isSupabaseConfigured) return <SetupNotice />;
  if (auth.status === 'loading') return <div className="admin-center"><div className="admin-spinner" aria-label="Loading" /></div>;

  if (auth.status !== 'admin') {
    return (
      <Routes>
        <Route path="login" element={<Login notAdminEmail={auth.status === 'not-admin' ? auth.session.user.email : undefined} />} />
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    );
  }

  return (
    <Shell email={auth.session.user.email ?? ''}>
      <Routes>
        <Route index element={<Navigate to="products" replace />} />
        <Route path="login" element={<Navigate to="/admin/products" replace />} />
        <Route path="products" element={<ProductsList />} />
        <Route path="products/new" element={<ProductEditor />} />
        <Route path="products/:id" element={<ProductEditor />} />
        <Route path="enquiries" element={<Enquiries />} />
        <Route path="*" element={<Navigate to="products" replace />} />
      </Routes>
    </Shell>
  );
}
