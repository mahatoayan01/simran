import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { OWNER_DEMO_CREDENTIALS, SALON_INFO } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const OwnerLoginPage: React.FC = () => {
  const { isOwnerAuthenticated, loginOwner } = useSalon();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (isOwnerAuthenticated) {
    return <Navigate to="/owner/dashboard" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (loginOwner(email, passcode)) {
      navigate('/owner/dashboard');
    } else {
      setError('Invalid demo credentials. Use the demo login details shown below.');
    }
  };

  const fillDemo = () => {
    setEmail(OWNER_DEMO_CREDENTIALS.email);
    setPasscode(OWNER_DEMO_CREDENTIALS.passcode);
    setError(null);
  };

  return (
    <div className="marble-surface min-h-[calc(100vh-140px)] py-16 px-4 flex items-center justify-center">
      <div className="max-w-md w-full rounded-3xl bg-[var(--surface-white)] border border-[var(--border-hairline)] p-7 sm:p-9 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[var(--accent-cobalt)] text-white flex items-center justify-center mx-auto shadow-sm">
            <Lock className="w-5 h-5 text-[var(--accent-mustard)]" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose-deep)]">
            Parlour Management (Demo)
          </p>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[var(--ink-charcoal)]">
            Owner Login
          </h1>
          <p className="text-xs text-[var(--ink-muted)]">
            Sign in to view {SALON_INFO.name} demo appointments, status updates, and payment logs.
          </p>
        </div>

        {/* Visible Demo Credentials Helper */}
        <div className="rounded-2xl bg-[var(--surface-blush)]/45 border border-[var(--accent-rose)]/60 p-4 text-xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-[var(--ink-charcoal)] inline-flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[var(--accent-rose-deep)]" />
              Demo Owner Credentials
            </span>
            <button
              type="button"
              onClick={fillDemo}
              className="rounded-full bg-[var(--ink-charcoal)] text-white px-3 py-1 text-[11px] font-semibold hover:bg-[var(--accent-cobalt)] transition-colors"
            >
              Auto-fill
            </button>
          </div>
          <p className="text-[var(--ink-charcoal)]">
            Email: <code className="font-bold">{OWNER_DEMO_CREDENTIALS.email}</code>
            <br />
            Passcode: <code className="font-bold">{OWNER_DEMO_CREDENTIALS.passcode}</code>
          </p>
          <p className="text-[11px] text-[var(--ink-muted)]">{OWNER_DEMO_CREDENTIALS.note}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
              Owner Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="owner@simranparlour.demo"
              className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--ink-charcoal)] mb-1.5">
              Passcode
            </label>
            <input
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-hairline)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-cobalt)]"
            />
          </div>

          {error && (
            <div className="rounded-xl bg-[#fef3f2] border border-[#fecdca] p-3 text-xs text-[#b42318] font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-deep)] text-white text-sm font-semibold py-3.5 px-6 shadow-md transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-[var(--accent-mustard)]" />
            <span>Access Owner Dashboard</span>
          </button>
        </form>
      </div>
    </div>
  );
};
