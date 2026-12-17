import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Mail, ShieldCheck, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { loginAdmin } from '../lib/api';

export function AdminLoginModal() {
  const {
    lang,
    adminLoginOpen,
    closeAdminLogin,
    setAdminSession,
    backendHealth,
    refreshBackendHealth,
  } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!adminLoginOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await refreshBackendHealth();
    const res = await loginAdmin(email, password);
    setLoading(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }

    setAdminSession(res.session);
    setPassword('');
    closeAdminLogin();
    navigate('/admin');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030916]/75 p-4 backdrop-blur-md"
      onClick={closeAdminLogin}
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Admin Panel Login' : 'অ্যাডমিন প্যানেল লগইন'}
    >
      <div
        className="liquid-glass relative w-full max-w-md rounded-[28px] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAdminLogin}
          aria-label="Close admin login"
          className="liquid-pill absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#0b162c] dark:text-[#f0f7ff]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0b162c] dark:text-[#f0f7ff]">
              {lang === 'en' ? 'Creator Admin Access' : 'অ্যাডমিন প্যানেল লগইন'}
            </h2>
            <p className="text-xs text-[#4a5d7a] dark:text-[#98aecb]">
              {lang === 'en'
                ? 'Sign in once with your Gmail & Password'
                : 'আপনার Gmail ও পাসওয়ার্ড দিয়ে লগইন করুন'}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-sky-500/15 bg-white/70 px-3.5 py-2 text-xs dark:bg-[#081326]/70">
          <span className="font-medium text-[#4a5d7a] dark:text-[#98aecb]">
            Cloudflare Edge API
          </span>
          {backendHealth.reachable ? (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {backendHealth.adminConfigured ? 'Ready (D1 + Auth)' : 'Secrets Pending'}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
              <AlertCircle className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Worker Offline' : 'Worker অফলাইন'}
            </span>
          )}
        </div>

        {!backendHealth.reachable && (
          <div className="mt-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
            {lang === 'en'
              ? 'Cloudflare Worker is not running on /api. Run `npm run cf:dev` locally with `.dev.vars`, or deploy the Worker to Cloudflare.'
              : 'Cloudflare Worker চালু নেই। লোকাল টেস্টের জন্য `.dev.vars` সেট করে `npm run cf:dev` চালান অথবা Cloudflare-এ ডিপ্লয় করুন।'}
          </div>
        )}

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="admin-gmail"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]"
            >
              {lang === 'en' ? 'Admin Gmail' : 'অ্যাডমিন Gmail'}
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500" />
              <input
                id="admin-gmail"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your-gmail@gmail.com"
                className="w-full rounded-2xl border border-sky-500/20 bg-white/85 py-2.5 pl-10 pr-4 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/85 dark:text-[#f0f7ff]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4a5d7a] dark:text-[#98aecb]"
            >
              {lang === 'en' ? 'Password' : 'পাসওয়ার্ড'}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500" />
              <input
                id="admin-password"
                type={showPass ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-sky-500/20 bg-white/85 py-2.5 pl-10 pr-10 text-sm text-[#0b162c] outline-hidden focus:border-sky-500 dark:bg-[#071226]/85 dark:text-[#f0f7ff]"
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4a5d7a] hover:text-[#0b162c] dark:text-[#98aecb]"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {loading
              ? lang === 'en'
                ? 'Verifying...'
                : 'যাচাই করা হচ্ছে...'
              : lang === 'en'
              ? 'Login to Admin Panel'
              : 'অ্যাডমিন প্যানেলে প্রবেশ করুন'}
          </button>
        </form>
      </div>
    </div>
  );
}
