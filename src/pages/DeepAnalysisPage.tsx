import {
  BarChart3,
  CheckCircle2,
  CreditCard,
  Eye,
  Lock,
  LockOpen,
  ReceiptText,
  Shield,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AppFooter } from '../components/AppFooter';
import { AppHeader } from '../components/AppHeader';
import { useApp } from '../context/AppContext';
import { BASE_CAP, DEEP_DATA, DEEP_I18N } from '../data/investLaoData';
import type { LocationId, SectorId } from '../types';

function formatUsd(n: number): string {
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : n > 0 ? '+' : '';
  if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2).replace(/\.00$/, '')}M`;
  return `${sign}$${Math.round(abs / 1e3)}K`;
}

function parseMoney(s: string): number {
  const sign = s.startsWith('-') ? -1 : 1;
  const num = parseFloat(s.replace(/[^0-9.]/g, ''));
  return sign * (s.includes('M') ? num * 1e6 : num * 1e3);
}

export function DeepAnalysisPage() {
  const { lang, analysis, user, updateUser, invoices, addInvoice, navigate, openChat } = useApp();
  const t = DEEP_I18N[lang];

  const [curSec, setCurSec] = useState<SectorId>(analysis.sec);
  const [curLoc, setCurLoc] = useState<LocationId>(analysis.loc);
  const [modalOpen, setModalOpen] = useState(false);

  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('123');

  useEffect(() => {
    setCurSec(analysis.sec);
    setCurLoc(analysis.loc);
  }, [analysis.sec, analysis.loc]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalOpen) setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const data = DEEP_DATA[curSec];
  const activeCap = analysis.cap || BASE_CAP[curSec];
  const scale = analysis.cap ? Math.max(0.25, Math.min(4, analysis.cap / BASE_CAP[curSec])) : 1;
  const totalFee = data.fees.reduce((sum, f) => sum + f[1], 0);
  const unlocked = user.unlocked;

  const handleConfirmPay = () => {
    updateUser({ unlocked: true });
    addInvoice({
      id: `INV-2026-0${15 + invoices.length}`,
      item: {
        lo: 'ປົດລັອກບົດວິເຄາະເຊີງລຶກ 5 ປີ',
        en: 'In-Depth Business Analysis Unlock',
        zh: '解锁 5 年深度商业分析',
      },
      method: 'Visa •••• 4242',
      amt: '$50.00',
    });
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <AppHeader>
        <div className="max-w-6xl mx-auto px-gutter-md sm:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-emerald">{t.badge}</span>
              <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-navy text-balance">
                {t.title}
              </h1>
              <p className="font-body text-body-lg text-navy-muted max-w-prose">{t.sub}</p>
            </div>

            <div
              className={`inline-flex items-center gap-gutter-xs font-label text-label-sm rounded-full px-gutter-md py-1.5 whitespace-nowrap ${
                unlocked ? 'bg-emerald-tint text-emerald-text' : 'bg-warning-tint text-warning-text'
              }`}
            >
              {unlocked ? (
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Lock className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{unlocked ? t.unlockedPill : t.lockedPill}</span>
            </div>
          </div>

          <div className="bg-light-surface text-light-on-surface rounded-md p-gutter-md grid sm:grid-cols-3 gap-gutter-md items-end">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg">{t.biz}</span>
              <select
                value={curSec}
                onChange={(e) => setCurSec(e.target.value as SectorId)}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md"
              >
                {(Object.entries(t.sec) as [SectorId, string][]).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg">{t.loc}</span>
              <select
                value={curLoc}
                onChange={(e) => setCurLoc(e.target.value as LocationId)}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface font-body text-body-md"
              >
                {(Object.entries(t.lc) as [LocationId, string][]).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            {!unlocked ? (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="bg-emerald hover:opacity-95 text-on-emerald font-label text-label-lg rounded py-2.5 px-gutter-lg inline-flex items-center justify-center gap-gutter-sm transition-opacity duration-150 cursor-pointer whitespace-nowrap"
              >
                <LockOpen className="w-5 h-5" aria-hidden="true" />
                <span>{t.unlockBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openChat(0)}
                className="bg-royal hover:bg-royal-hover text-on-royal font-label text-label-lg rounded py-2.5 px-gutter-lg inline-flex items-center justify-center gap-gutter-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>{t.askPartner}</span>
              </button>
            )}
          </div>
        </div>
      </AppHeader>

      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        {/* Synced Project Context Banner */}
        <section className="bg-royal-tint border border-royal/20 rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm flex-wrap">
            <Sparkles className="w-5 h-5 text-royal shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-royal">{t.projSync}</span>
              <span className="font-headline text-title-md text-light-on-surface">
                {analysis.proj || t.sec[curSec]} · {t.lc[curLoc]}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-sm bg-light-surface text-light-on-surface border border-light-outline-subtle rounded-full px-gutter-md py-1 tabular-nums">
              ${activeCap.toLocaleString()} · {t.owns[analysis.own]}
            </span>
            <span className="font-label text-label-sm bg-emerald-tint text-emerald-text rounded-full px-gutter-md py-1 tabular-nums">
              {t.scoreLbl}: {analysis.sc}/100
            </span>
            <button
              type="button"
              onClick={() => navigate('analyzer')}
              className="font-label text-label-sm text-royal hover:underline cursor-pointer whitespace-nowrap"
            >
              {t.editAnalyzer}
            </button>
          </div>
        </section>

        {/* Free Executive Preview */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">{t.freeT}</h2>
            <span className="bg-emerald-tint text-emerald-text font-label text-label-sm rounded-full px-gutter-md py-gutter-xs">
              {t.freeTag}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-body-md text-light-on-surface-muted">{t.m1}</span>
              <span className="font-headline text-headline-md text-emerald-text tabular-nums">
                {data.m[0][lang]}
              </span>
            </div>
            <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-body-md text-light-on-surface-muted">{t.m2}</span>
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                {analysis.cap ? `$${analysis.cap.toLocaleString()}` : data.m[1][lang]}
              </span>
            </div>
            <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-body-md text-light-on-surface-muted">{t.m3}</span>
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                {data.m[2][lang]}
              </span>
            </div>
            <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-body-md text-light-on-surface-muted">{t.m4}</span>
              <span className="font-headline text-headline-md text-royal tabular-nums">
                {data.m[3][lang]}
              </span>
            </div>
          </div>
        </section>

        {/* Gated / Unlocked Deep Analysis */}
        <section className="relative flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">{t.deepT}</h2>
          </div>

          {!unlocked ? (
            <div className="bg-light-surface-subtle border border-light-outline rounded-md p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-royal-tint text-royal grid place-items-center">
                <Lock className="w-7 h-7" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-gutter-xs max-w-lg">
                <h3 className="font-headline text-headline-md text-light-on-surface">{t.gateT}</h3>
                <p className="font-body text-body-md text-light-on-surface-muted">{t.gateS}</p>
              </div>

              <ul className="grid sm:grid-cols-2 gap-gutter-sm text-left max-w-xl w-full font-body text-body-md text-light-on-surface">
                {[t.inc1, t.inc2, t.inc3, t.inc4].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-gutter-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-text shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="bg-royal hover:bg-royal-hover text-on-royal font-label text-label-lg rounded px-gutter-xl py-3 inline-flex items-center gap-gutter-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <CreditCard className="w-5 h-5" aria-hidden="true" />
                  <span>{t.payBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateUser({ unlocked: true })}
                  className="border border-light-outline hover:bg-light-surface text-light-on-surface font-label text-label-lg rounded px-gutter-lg py-3 inline-flex items-center gap-gutter-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <Eye className="w-5 h-5" aria-hidden="true" />
                  <span>{t.demoBtn}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-gutter-lg items-stretch">
              {/* 1. 5-Year Financial Projection */}
              <article className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                  <div className="flex items-center gap-gutter-sm">
                    <TrendingUp className="w-5 h-5 text-royal shrink-0" aria-hidden="true" />
                    <h3 className="font-headline text-title-md text-light-on-surface">{t.d1T}</h3>
                  </div>
                  <span className="bg-royal-tint text-royal font-label text-label-sm rounded px-gutter-sm py-gutter-xs">
                    {t.lc[curLoc]}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-body text-body-md">
                    <thead>
                      <tr className="border-b border-light-outline-subtle text-light-on-surface-muted font-label text-label-sm">
                        <th className="py-2">{t.thY}</th>
                        <th className="py-2 text-right">{t.thR}</th>
                        <th className="py-2 text-right">{t.thC}</th>
                        <th className="py-2 text-right">{t.thP}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-subtle tabular-nums">
                      {data.fin.map((row) => {
                        const rev = parseMoney(row[1]) * scale;
                        const cost = parseMoney(row[2]) * scale;
                        const net = rev - cost;
                        return (
                          <tr key={row[0]}>
                            <td className="py-2 font-label">{row[0]}</td>
                            <td className="py-2 text-right">{formatUsd(rev).replace(/^\+/, '')}</td>
                            <td className="py-2 text-right text-light-on-surface-muted">
                              {formatUsd(cost).replace(/^\+/, '')}
                            </td>
                            <td
                              className={`py-2 text-right font-label ${
                                net >= 0 ? 'text-emerald-text' : 'text-error'
                              }`}
                            >
                              {formatUsd(net)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </article>

              {/* 2. Licensing & Hidden Fee Breakdown */}
              <article className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <ReceiptText className="w-5 h-5 text-emerald-text shrink-0" aria-hidden="true" />
                    <h3 className="font-headline text-title-md text-light-on-surface">{t.d2T}</h3>
                  </div>

                  <ul className="divide-y divide-light-outline-subtle font-body text-body-md">
                    {data.fees.map((fee, idx) => (
                      <li key={idx} className="py-gutter-sm flex justify-between items-center gap-gutter-sm">
                        <span>{fee[0][lang]}</span>
                        <b className="font-label tabular-nums">${fee[1].toLocaleString()}</b>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-light-surface-subtle border border-light-outline-subtle rounded p-gutter-md flex justify-between items-center gap-gutter-sm">
                  <span className="font-label text-label-lg text-light-on-surface">
                    {t.feeTotalL}
                  </span>
                  <b className="font-headline text-title-md text-royal tabular-nums">
                    ${totalFee.toLocaleString()}
                  </b>
                </div>
              </article>

              {/* 3. Competitor & Market Landscape */}
              <article className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <BarChart3 className="w-5 h-5 text-royal shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-title-md text-light-on-surface">{t.d3T}</h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  {data.comp[lang]}
                </p>
                <ul className="divide-y divide-light-outline-subtle font-body text-body-md">
                  {data.comps.map((comp, idx) => (
                    <li key={idx} className="py-gutter-sm flex justify-between items-center gap-gutter-sm">
                      <span>{comp[0][lang]}</span>
                      <span className="font-label text-label-sm bg-light-surface-muted text-light-on-surface rounded-full px-gutter-sm py-gutter-xs tabular-nums">
                        {comp[1]}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 4. Risk Mitigation Plan */}
              <article className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <Shield className="w-5 h-5 text-warning-text shrink-0" aria-hidden="true" />
                    <h3 className="font-headline text-title-md text-light-on-surface">{t.d4T}</h3>
                  </div>
                  <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface list-disc pl-5">
                    {data.risks.map((risk, idx) => (
                      <li key={idx}>{risk[lang]}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openChat(0)}
                  className="w-full border border-royal text-royal hover:bg-royal hover:text-on-royal font-label text-label-lg rounded py-2.5 transition-colors duration-150 cursor-pointer"
                >
                  {t.askPartner}
                </button>
              </article>
            </div>
          )}
        </section>
      </main>

      <AppFooter />

      {/* Payment Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="deepPayModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
          className="fixed inset-0 bg-navy/60 grid place-items-center p-gutter-md z-50"
        >
          <div className="bg-light-surface rounded-md max-w-sm w-full p-gutter-lg flex flex-col gap-gutter-md shadow-2xl">
            <div className="flex items-start justify-between gap-gutter-sm">
              <h3 id="deepPayModalTitle" className="font-headline text-title-md text-light-on-surface">
                {t.pT}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="text-light-on-surface-muted hover:text-light-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border border-light-outline-subtle rounded p-gutter-md flex justify-between items-center gap-gutter-sm">
              <span className="font-body text-body-md text-light-on-surface">{t.pD}</span>
              <b className="font-headline text-title-md tabular-nums">$50</b>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                aria-label="Card number"
                className="w-full border border-light-outline rounded p-2 font-body text-body-md tabular-nums"
              />
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  aria-label="Expiry"
                  className="w-full border border-light-outline rounded p-2 font-body text-body-md tabular-nums"
                />
                <input
                  type="text"
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                  aria-label="CVC"
                  className="w-full border border-light-outline rounded p-2 font-body text-body-md tabular-nums"
                />
              </div>
            </div>

            <p className="font-body text-label-sm text-light-on-surface-muted">{t.ok}</p>

            <div className="flex gap-gutter-sm">
              <button
                type="button"
                onClick={handleConfirmPay}
                className="flex-1 bg-emerald hover:opacity-95 text-on-emerald font-label text-label-lg rounded py-2.5 cursor-pointer"
              >
                {t.pay}
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-gutter-md border border-light-outline rounded font-label text-label-lg text-light-on-surface cursor-pointer"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
