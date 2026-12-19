import { Eye, EyeOff, Lock, LogIn, Mail, UserCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AppFooter } from '../components/AppFooter';
import { AppHeader } from '../components/AppHeader';
import { useApp } from '../context/AppContext';
import { LOGIN_I18N } from '../data/investLaoData';

export function LoginPage() {
  const { lang, user, updateUser, navigate, authNotice, clearAuthNotice } = useApp();
  const t = LOGIN_I18N[lang];

  const [mode, setMode] = useState<'login' | 'reg'>('login');
  const [fullName, setFullName] = useState(user.name);
  const [email, setEmail] = useState(user.email || 'somchai@mekongventures.la');
  const [password, setPassword] = useState('InvestLao2026');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const isReg = mode === 'reg';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextEmail = email.trim() || 'somchai@mekongventures.la';
    const nextName = fullName.trim() || user.name || 'ສົມຊາຍ ແກ້ວມະນີ';
    clearAuthNotice();
    updateUser({ email: nextEmail, name: nextName, signedIn: true });
    setAlertMsg(nextEmail);
  };

  const handleDemoEnter = () => {
    clearAuthNotice();
    updateUser({
      email: email.trim() || user.email || 'somchai@mekongventures.la',
      signedIn: true,
    });
    navigate('profile');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-subtle text-light-on-surface font-body">
      <AppHeader />

      <main className="flex-1 bg-navy text-on-navy flex items-center justify-center px-gutter-md sm:px-page-margin py-section">
        <div className="w-full max-w-lg">
          <div className="bg-light-surface text-light-on-surface rounded-md p-gutter-lg sm:p-gutter-xl shadow-xl flex flex-col gap-gutter-lg w-full">
            {/* Mode Toggle */}
            <div className="grid grid-cols-2 bg-light-surface-muted p-1 rounded" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={!isReg}
                onClick={() => {
                  setMode('login');
                  setAlertMsg(null);
                }}
                className={`py-2 rounded font-label text-label-lg cursor-pointer transition-colors duration-150 ${
                  !isReg
                    ? 'bg-light-surface text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-muted hover:text-light-on-surface'
                }`}
              >
                {t.tabIn}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isReg}
                onClick={() => {
                  setMode('reg');
                  setAlertMsg(null);
                }}
                className={`py-2 rounded font-label text-label-lg cursor-pointer transition-colors duration-150 ${
                  isReg
                    ? 'bg-light-surface text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-muted hover:text-light-on-surface'
                }`}
              >
                {t.tabUp}
              </button>
            </div>

            {authNotice && (
              <div
                role="status"
                className="rounded p-gutter-sm font-body text-label-sm bg-royal-tint text-royal border border-royal/20"
              >
                {t.authNeededMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              {isReg && (
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="fullName" className="font-label text-label-lg text-light-on-surface">
                    {t.nameL}
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.namePh}
                    className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md text-light-on-surface"
                  />
                </div>
              )}

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="email" className="font-label text-label-lg text-light-on-surface">
                  {t.emailL}
                </label>
                <div className="relative">
                  <Mail
                    className="w-5 h-5 text-light-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full border border-light-outline rounded py-2.5 pl-10 pr-3 bg-light-surface font-body text-body-md text-light-on-surface"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <label htmlFor="pw" className="font-label text-label-lg text-light-on-surface">
                    {t.pwL}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      clearAuthNotice();
                      setAlertMsg(t.forgotMsg);
                    }}
                    className="font-label text-label-sm text-royal hover:underline cursor-pointer"
                  >
                    {t.forgot}
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className="w-5 h-5 text-light-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="pw"
                    type={showPw ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-light-outline rounded py-2.5 pl-10 pr-10 bg-light-surface font-body text-body-md text-light-on-surface"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((prev) => !prev)}
                    aria-label="Toggle password"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted hover:text-light-on-surface cursor-pointer"
                  >
                    {showPw ? (
                      <EyeOff className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Eye className="w-5 h-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-royal rounded"
                />
                <span>{t.rem}</span>
              </label>

              {alertMsg && (
                <div
                  role="status"
                  className="rounded p-gutter-sm font-body text-label-sm bg-emerald-tint text-emerald-text border border-emerald/30"
                >
                  {alertMsg === t.forgotMsg ? (
                    <span>{alertMsg}</span>
                  ) : (
                    <span>
                      {alertMsg} —{' '}
                      <button
                        type="button"
                        onClick={() => navigate('profile')}
                        className="underline font-label cursor-pointer"
                      >
                        {t.demoBtn} →
                      </button>
                    </span>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-royal hover:bg-royal-hover text-on-royal font-label text-label-lg rounded py-3 px-gutter-md inline-flex items-center justify-center gap-gutter-sm transition-colors duration-150 cursor-pointer"
              >
                <LogIn className="w-5 h-5" aria-hidden="true" />
                <span>{isReg ? t.regBtn : t.signBtn}</span>
              </button>
            </form>

            <div className="relative flex items-center justify-center">
              <span className="w-full border-t border-light-outline-subtle" />
              <span className="bg-light-surface px-gutter-sm font-label text-label-sm text-light-on-surface-muted absolute">
                {t.or}
              </span>
            </div>

            <button
              type="button"
              onClick={handleDemoEnter}
              className="w-full border border-light-outline hover:border-royal text-light-on-surface font-label text-label-lg rounded py-2.5 px-gutter-md inline-flex items-center justify-center gap-gutter-sm transition-colors duration-150 cursor-pointer"
            >
              <UserCircle2 className="w-5 h-5 text-emerald-text shrink-0" aria-hidden="true" />
              <span>{t.demoBtn}</span>
            </button>
          </div>
        </div>
      </main>

      <AppFooter compact lightSurface />
    </div>
  );
}
