import {
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  IdCard,
  Landmark,
  LockOpen,
  LogOut,
  QrCode,
  Save,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { AppFooter } from '../components/AppFooter';
import { AppHeader } from '../components/AppHeader';
import { useApp } from '../context/AppContext';
import { PROFILE_I18N } from '../data/investLaoData';
import type { PaymentMethodId, UserState } from '../types';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'IL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function ProfilePage() {
  const { lang, user, updateUser, invoices, addInvoice, navigate } = useApp();
  const t = PROFILE_I18N[lang];

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [role, setRole] = useState<UserState['role']>(user.role);
  const [comp, setComp] = useState(user.comp);
  const [prov, setProv] = useState<UserState['prov']>(user.prov);

  const [savedVisible, setSavedVisible] = useState(false);
  const [pm, setPm] = useState<PaymentMethodId>('bcel');
  const [paySuccessVisible, setPaySuccessVisible] = useState(false);

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setRole(user.role);
    setComp(user.comp);
    setProv(user.prov);
  }, [user]);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    updateUser({
      name: name.trim() || user.name,
      email: email.trim() || user.email,
      phone: phone.trim(),
      role,
      comp: comp.trim(),
      prov,
    });
    setSavedVisible(true);
  };

  const handlePayNow = () => {
    const methodLabel =
      pm === 'bcel' ? 'BCEL One QR' : pm === 'card' ? 'Visa •••• 4821' : 'Bank Transfer';
    updateUser({ unlocked: true });
    addInvoice({
      id: `INV-2026-0${15 + invoices.length}`,
      item: {
        lo: 'ປົດລັອກບົດວິເຄາະເຊີງລຶກ 5 ປີ',
        en: 'In-Depth Business Analysis Unlock',
        zh: '解锁 5 年深度商业分析',
      },
      method: methodLabel,
      amt: '$50.00',
    });
    setPaySuccessVisible(true);
  };

  const handleSignOut = () => {
    updateUser({ signedIn: false });
    navigate('login');
  };

  return (
    <div className="min-h-screen bg-light-surface-subtle text-light-on-surface flex flex-col font-body">
      <AppHeader>
        <section className="bg-navy text-on-navy pt-gutter-lg pb-gutter-xl">
          <div className="max-w-6xl mx-auto px-gutter-md sm:px-page-margin flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
            <div className="flex items-center gap-gutter-md">
              <div className="w-16 h-16 rounded-full bg-emerald text-on-emerald grid place-items-center font-display text-headline-md shrink-0">
                {getInitials(user.name)}
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <h1 className="font-display text-headline-lg text-on-navy">{user.name}</h1>
                  <span className="inline-flex items-center gap-gutter-xs bg-emerald-tint text-emerald-text rounded-full px-gutter-sm py-0.5 font-label text-label-sm">
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.verified}</span>
                  </span>
                </div>
                <p className="font-body text-body-md text-navy-muted">
                  {user.email} · {user.comp}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-gutter-xs border border-navy-muted/40 hover:border-on-navy text-on-navy font-label text-label-sm rounded px-gutter-md py-2 self-start sm:self-center transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{t.signOut}</span>
            </button>
          </div>
        </section>
      </AppHeader>

      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-xl grid lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Account Owner Profile */}
        <section className="lg:col-span-5 bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded bg-royal-tint text-royal grid place-items-center shrink-0">
              <IdCard className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">{t.profT}</h2>
              <p className="font-body text-label-sm text-light-on-surface-muted">{t.profS}</p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="pName" className="font-label text-label-lg text-light-on-surface">
                {t.fName}
              </label>
              <input
                id="pName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md text-light-on-surface"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="pEmail" className="font-label text-label-lg text-light-on-surface">
                {t.fEmail}
              </label>
              <input
                id="pEmail"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md text-light-on-surface"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="pPhone" className="font-label text-label-lg text-light-on-surface">
                  {t.fPhone}
                </label>
                <input
                  id="pPhone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md text-light-on-surface tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="pRole" className="font-label text-label-lg text-light-on-surface">
                  {t.fRole}
                </label>
                <select
                  id="pRole"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserState['role'])}
                  className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md text-light-on-surface"
                >
                  {(Object.entries(t.roles) as [UserState['role'], string][]).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="pComp" className="font-label text-label-lg text-light-on-surface">
                {t.fComp}
              </label>
              <input
                id="pComp"
                type="text"
                value={comp}
                onChange={(e) => setComp(e.target.value)}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md text-light-on-surface"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="pProv" className="font-label text-label-lg text-light-on-surface">
                {t.fProv}
              </label>
              <select
                id="pProv"
                value={prov}
                onChange={(e) => setProv(e.target.value as UserState['prov'])}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md text-light-on-surface"
              >
                {(Object.entries(t.provs) as [UserState['prov'], string][]).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {savedVisible && (
              <div
                role="status"
                className="rounded p-gutter-sm bg-emerald-tint text-emerald-text font-label text-label-sm flex items-center gap-gutter-xs"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.savedMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-royal hover:bg-royal-hover text-on-royal font-label text-label-lg rounded py-2.5 px-gutter-md inline-flex items-center justify-center gap-gutter-sm transition-colors duration-150 cursor-pointer"
            >
              <Save className="w-5 h-5" aria-hidden="true" />
              <span>{t.saveBtn}</span>
            </button>
          </form>
        </section>

        {/* Right Column: Payment & Billing */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          {/* Active Plan */}
          <section className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-muted">{t.planL}</span>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {user.unlocked ? t.planPro : t.planFree}
                </h2>
                <span
                  className={`font-label text-label-sm rounded-full px-gutter-sm py-0.5 whitespace-nowrap ${
                    user.unlocked
                      ? 'bg-emerald-tint text-emerald-text'
                      : 'bg-warning-tint text-warning-text'
                  }`}
                >
                  {user.unlocked ? t.badgeUnlocked : t.badgePending}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-muted">
                {user.unlocked ? t.planSubPro : t.planSubFree}
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-start sm:items-end gap-gutter-xs">
              <span className="font-display text-headline-lg text-royal tabular-nums">$50.00</span>
              <span className="font-label text-label-sm text-light-on-surface-muted">
                {t.oneTime}
              </span>
            </div>
          </section>

          {/* Payment Checkout */}
          <section className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded bg-emerald-tint text-emerald-text grid place-items-center shrink-0">
                <CreditCard className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">{t.payT}</h2>
                <p className="font-body text-label-sm text-light-on-surface-muted">{t.payS}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-gutter-sm" role="radiogroup" aria-label="Payment Method">
              <button
                type="button"
                onClick={() => setPm('bcel')}
                className={`border rounded p-gutter-md flex flex-col items-start gap-gutter-xs text-left transition-colors duration-150 cursor-pointer ${
                  pm === 'bcel'
                    ? 'border-royal bg-royal-tint text-light-on-surface'
                    : 'border-light-outline-subtle bg-light-surface text-light-on-surface hover:border-royal'
                }`}
              >
                <QrCode
                  className={`w-5 h-5 ${pm === 'bcel' ? 'text-royal' : 'text-light-on-surface-muted'}`}
                  aria-hidden="true"
                />
                <span className="font-label text-label-lg">{t.pm1}</span>
                <span className="font-body text-label-sm text-light-on-surface-muted">
                  Lao QR Pay
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPm('card')}
                className={`border rounded p-gutter-md flex flex-col items-start gap-gutter-xs text-left transition-colors duration-150 cursor-pointer ${
                  pm === 'card'
                    ? 'border-royal bg-royal-tint text-light-on-surface'
                    : 'border-light-outline-subtle bg-light-surface text-light-on-surface hover:border-royal'
                }`}
              >
                <CreditCard
                  className={`w-5 h-5 ${pm === 'card' ? 'text-royal' : 'text-light-on-surface-muted'}`}
                  aria-hidden="true"
                />
                <span className="font-label text-label-lg">{t.pm2}</span>
                <span className="font-body text-label-sm text-light-on-surface-muted tabular-nums">
                  •••• 4821
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPm('bank')}
                className={`border rounded p-gutter-md flex flex-col items-start gap-gutter-xs text-left transition-colors duration-150 cursor-pointer ${
                  pm === 'bank'
                    ? 'border-royal bg-royal-tint text-light-on-surface'
                    : 'border-light-outline-subtle bg-light-surface text-light-on-surface hover:border-royal'
                }`}
              >
                <Landmark
                  className={`w-5 h-5 ${pm === 'bank' ? 'text-royal' : 'text-light-on-surface-muted'}`}
                  aria-hidden="true"
                />
                <span className="font-label text-label-lg">{t.pm3}</span>
                <span className="font-body text-label-sm text-light-on-surface-muted">
                  BCEL / LDB / JDB
                </span>
              </button>
            </div>

            {/* Method Detail Panel */}
            <div className="bg-light-surface-subtle border border-light-outline-subtle rounded p-gutter-md">
              {pm === 'bcel' && (
                <div className="flex flex-col sm:flex-row items-center gap-gutter-md">
                  <div className="w-24 h-24 rounded bg-light-surface border border-light-outline-subtle grid place-items-center shrink-0">
                    <QrCode className="w-16 h-16 text-navy" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-light-on-surface">
                      InvestLao AI · BCEL OnePay
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-muted">{t.qrHint}</p>
                    <span className="font-label text-label-sm text-royal tabular-nums">
                      MERCHANT ID: LAO-INV-88201
                    </span>
                  </div>
                </div>
              )}

              {pm === 'card' && (
                <div className="grid sm:grid-cols-3 gap-gutter-md">
                  <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                    <label className="font-label text-label-sm text-light-on-surface-muted">
                      {t.cardNumL}
                    </label>
                    <input
                      type="text"
                      value="4532 •••• •••• 4821"
                      readOnly
                      className="border border-light-outline rounded p-2 bg-light-surface font-body text-body-md tabular-nums"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <label className="font-label text-label-sm text-light-on-surface-muted">
                        {t.cardExpL}
                      </label>
                      <input
                        type="text"
                        value="09/28"
                        readOnly
                        className="border border-light-outline rounded p-2 bg-light-surface font-body text-body-md tabular-nums"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label className="font-label text-label-sm text-light-on-surface-muted">
                        {t.cardCvcL}
                      </label>
                      <input
                        type="text"
                        value="•••"
                        readOnly
                        className="border border-light-outline rounded p-2 bg-light-surface font-body text-body-md tabular-nums"
                      />
                    </div>
                  </div>
                </div>
              )}

              {pm === 'bank' && (
                <div className="flex flex-col gap-gutter-xs font-body text-body-md">
                  <div className="flex justify-between gap-gutter-sm flex-wrap">
                    <span className="text-light-on-surface-muted">{t.bankNameL}</span>
                    <span className="font-label text-light-on-surface">
                      BCEL (Banque Pour Le Commerce Exterieur Lao)
                    </span>
                  </div>
                  <div className="flex justify-between gap-gutter-sm flex-wrap">
                    <span className="text-light-on-surface-muted">{t.bankAccL}</span>
                    <span className="font-label text-royal tabular-nums">
                      010-12-00-089142-001 (USD)
                    </span>
                  </div>
                  <div className="flex justify-between gap-gutter-sm flex-wrap">
                    <span className="text-light-on-surface-muted">{t.bankRefL}</span>
                    <span className="font-label text-light-on-surface tabular-nums">
                      INV-{(user.email.split('@')[0] || 'USER').toUpperCase()}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {paySuccessVisible && (
              <div
                role="status"
                className="rounded p-gutter-sm bg-emerald-tint text-emerald-text font-label text-label-sm flex items-center gap-gutter-xs"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.payDoneMsg}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handlePayNow}
              className="w-full bg-emerald hover:opacity-95 text-on-emerald font-label text-label-lg rounded py-3 px-gutter-md inline-flex items-center justify-center gap-gutter-sm transition-opacity duration-150 cursor-pointer"
            >
              <LockOpen className="w-5 h-5" aria-hidden="true" />
              <span>{user.unlocked ? t.payBtnDone : t.payBtn}</span>
            </button>
          </section>

          {/* Billing History Table */}
          <section className="bg-light-surface border border-light-outline-subtle rounded-md overflow-hidden">
            <div className="p-gutter-lg border-b border-light-outline-subtle flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">{t.histT}</h2>
              <span className="font-label text-label-sm text-light-on-surface-muted">
                {t.histSub}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface-subtle border-b border-light-outline-subtle font-label text-label-sm text-light-on-surface-muted">
                    <th className="py-gutter-sm px-gutter-md">{t.hCol1}</th>
                    <th className="py-gutter-sm px-gutter-md">{t.hCol2}</th>
                    <th className="py-gutter-sm px-gutter-md">{t.hCol3}</th>
                    <th className="py-gutter-sm px-gutter-md text-right">{t.hCol4}</th>
                    <th className="py-gutter-sm px-gutter-md text-right">{t.hCol5}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-subtle font-body text-body-md">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-light-surface-subtle">
                      <td className="py-gutter-sm px-gutter-md font-label text-light-on-surface tabular-nums whitespace-nowrap">
                        {inv.id}
                      </td>
                      <td className="py-gutter-sm px-gutter-md text-light-on-surface">
                        {inv.item[lang]}
                      </td>
                      <td className="py-gutter-sm px-gutter-md text-light-on-surface-muted whitespace-nowrap">
                        {inv.method}
                      </td>
                      <td className="py-gutter-sm px-gutter-md text-right font-label text-light-on-surface tabular-nums whitespace-nowrap">
                        {inv.amt}
                      </td>
                      <td className="py-gutter-sm px-gutter-md text-right whitespace-nowrap">
                        <span className="inline-block bg-emerald-tint text-emerald-text font-label text-label-sm rounded-full px-gutter-sm py-0.5">
                          {t.paid}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      <AppFooter lightSurface />
    </div>
  );
}
