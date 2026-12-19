import { LockOpen, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AppFooter } from '../components/AppFooter';
import { AppHeader } from '../components/AppHeader';
import { useApp } from '../context/AppContext';
import {
  ANALYZER_CHECKLIST,
  ANALYZER_I18N,
  ANALYZER_LAWS,
  LOCATION_MODS,
  PARTNERS,
  SECTOR_METRICS,
} from '../data/investLaoData';
import type { LocationId, OwnershipId, SectorId } from '../types';

function StarDisplay({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`text-title-md leading-none ${
            value >= i - 0.25 ? 'text-warning-text' : 'text-light-on-surface-muted'
          }`}
          aria-hidden="true"
        >
          {value >= i - 0.25 ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
}

export function AnalyzerPage() {
  const {
    lang,
    analysis,
    setAnalysis,
    checklist,
    setChecklist,
    toggleChecklistItem,
    partnerRatings,
    setPartnerRating,
    navigate,
    openChat,
  } = useApp();

  const t = ANALYZER_I18N[lang];

  const [projInput, setProjInput] = useState(analysis.proj);
  const [secInput, setSecInput] = useState<SectorId>(analysis.sec);
  const [locInput, setLocInput] = useState<LocationId>(analysis.loc);
  const [capInput, setCapInput] = useState(String(analysis.cap));
  const [ownInput, setOwnInput] = useState<OwnershipId>(analysis.own);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cap = Math.max(5000, Number(capInput) || 250000);
    const capMod = cap >= 1000000 ? -2 : cap >= 100000 ? 2 : 0;
    const ownMod = ownInput === 'jv' ? 3 : ownInput === 'local' ? 4 : 0;
    const sc = Math.max(55, Math.min(95, SECTOR_METRICS[secInput].s + LOCATION_MODS[locInput].d + capMod + ownMod));

    setLoading(true);
    setAnalysis({
      proj: projInput.trim(),
      sec: secInput,
      loc: locInput,
      cap,
      own: ownInput,
      sc,
    });
    setChecklist(ANALYZER_CHECKLIST.map(() => false));

    window.setTimeout(() => {
      setLoading(false);
    }, 1200);
  };

  const d = SECTOR_METRICS[analysis.sec];
  const locMod = LOCATION_MODS[analysis.loc];
  const hasExport = /export|ສົ່ງອອກ|出口|import|ນຳເຂົ້າ|进口|coffee|ກາເຟ|咖啡/i.test(analysis.proj || '');
  const rShift = (analysis.loc === 'sez' ? -7 : 0) + (analysis.own === 'local' ? -5 : 0);
  const rMaxShift = (analysis.loc === 'sez' ? -10 : 0) + (analysis.own === 'local' ? -7 : 0);

  const minDays = Math.max(7, d.r[0] + rShift);
  const maxDays = Math.max(12, d.r[1] + rMaxShift);
  const taxYears = d.t + (analysis.loc === 'sez' ? 2 : 0) + (analysis.cap >= 1000000 ? 1 : 0);
  const riskLabel = analysis.sc >= 80 ? t.low : analysis.sc >= 70 ? t.mid : t.hi;
  const riskColorClass =
    analysis.sc >= 80 ? 'text-emerald-text' : analysis.sc >= 70 ? 'text-warning-text' : 'text-error';
  const arcStroke = analysis.sc >= 80 ? '#0FA968' : analysis.sc >= 70 ? '#F59E0B' : '#BA1A1A';

  const lawIds = Array.from(new Set(['inv', 'ent', 'tax', 'lab', ...d.l, ...locMod.l, ...(hasExport ? ['cus'] : [])]));
  const completedCount = checklist.filter(Boolean).length;
  const progressPct = (completedCount / ANALYZER_CHECKLIST.length) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <AppHeader>
        <div className="max-w-6xl mx-auto px-gutter-md sm:px-page-margin pt-gutter-xl pb-section grid md:grid-cols-2 gap-gutter-xl items-center">
          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-navy text-balance">
              {t.h1}
            </h1>
            <p className="font-body text-body-lg text-navy-muted max-w-prose text-pretty">
              {t.sub}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-light-surface text-light-on-surface rounded-md p-gutter-lg shadow-xl flex flex-col gap-gutter-md"
          >
            <h2 className="font-headline text-title-md text-light-on-surface">{t.formT}</h2>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">{t.projL}</span>
              <input
                type="text"
                value={projInput}
                onChange={(e) => setProjInput(e.target.value)}
                placeholder={t.projPh}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
              />
            </label>

            <div className="grid sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">{t.biz}</span>
                <select
                  value={secInput}
                  onChange={(e) => setSecInput(e.target.value as SectorId)}
                  className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
                >
                  {(Object.entries(t.sec) as [SectorId, string][]).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">{t.loc}</span>
                <select
                  value={locInput}
                  onChange={(e) => setLocInput(e.target.value as LocationId)}
                  className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
                >
                  {(Object.entries(t.lc) as [LocationId, string][]).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">{t.bud}</span>
                <input
                  type="number"
                  min={5000}
                  step={5000}
                  value={capInput}
                  onChange={(e) => setCapInput(e.target.value)}
                  required
                  className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">{t.ownL}</span>
                <select
                  value={ownInput}
                  onChange={(e) => setOwnInput(e.target.value as OwnershipId)}
                  className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
                >
                  {(Object.entries(t.owns) as [OwnershipId, string][]).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-royal hover:bg-royal-hover disabled:opacity-70 text-on-royal font-label text-label-lg rounded py-3 transition-colors duration-150 cursor-pointer"
            >
              {t.go}
            </button>
          </form>
        </div>
      </AppHeader>

      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-xl flex flex-col gap-section">
        {loading ? (
          <section
            aria-live="polite"
            className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-xl text-center"
          >
            <div className="w-12 h-12 mx-auto border-4 border-light-outline-subtle border-t-royal rounded-full spin" />
            <p className="mt-gutter-md font-label text-label-lg text-light-on-surface">
              {t.loading}
            </p>
          </section>
        ) : (
          <section className="flex flex-col gap-gutter-lg">
            {/* AI Summary Banner */}
            <div className="bg-royal-tint border border-royal/20 rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <Sparkles className="w-5 h-5 text-royal shrink-0" aria-hidden="true" />
                  <h2 className="font-headline text-title-md text-light-on-surface">
                    {t.aiPrefix} {analysis.proj || t.sec[analysis.sec]}
                  </h2>
                </div>
                <span className="font-label text-label-sm bg-light-surface text-royal border border-royal/20 rounded-full px-gutter-md py-1 tabular-nums">
                  ${analysis.cap.toLocaleString()} · {t.owns[analysis.own]}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-muted">
                {t.aiNote(
                  analysis.proj || t.sec[analysis.sec],
                  t.sec[analysis.sec],
                  t.lc[analysis.loc],
                  analysis.cap,
                  t.owns[analysis.own],
                  hasExport,
                )}
              </p>
            </div>

            {/* 3 KPI Cards */}
            <div className="grid md:grid-cols-3 gap-gutter-md items-stretch">
              <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex items-center gap-gutter-md">
                <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90 shrink-0" aria-hidden="true">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#E2E8F0" strokeWidth="10" />
                  <circle
                    className="ring-arc"
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke={arcStroke}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="264"
                    strokeDashoffset={264 * (1 - analysis.sc / 100)}
                  />
                </svg>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="font-headline text-headline-lg tabular-nums text-light-on-surface">
                    <span>{analysis.sc}</span>
                    <span className="font-body text-body-md text-light-on-surface-muted">/100</span>
                  </div>
                  <div className={`font-label text-label-lg ${riskColorClass}`}>{riskLabel}</div>
                  <div className="font-body text-label-sm text-light-on-surface-muted">{t.scoreL}</div>
                </div>
              </div>

              <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col justify-center gap-gutter-xs">
                <div className="font-body text-body-md text-light-on-surface-muted">{t.reg}</div>
                <div className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {t.days(minDays, maxDays)}
                </div>
              </div>

              <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col justify-center gap-gutter-xs">
                <div className="font-body text-body-md text-light-on-surface-muted">{t.tax}</div>
                <div className="font-headline text-headline-md text-emerald-text tabular-nums">
                  {t.yrs(taxYears)}
                </div>
              </div>
            </div>

            {/* Checklist & Laws */}
            <div className="grid md:grid-cols-2 gap-gutter-lg items-stretch">
              <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex justify-between items-baseline gap-gutter-sm">
                  <h3 className="font-headline text-title-md text-light-on-surface">{t.chk}</h3>
                  <span className="font-label text-label-sm text-light-on-surface-muted tabular-nums">
                    {completedCount}/{ANALYZER_CHECKLIST.length}
                  </span>
                </div>
                <div className="h-2 bg-light-surface-muted rounded-full overflow-hidden">
                  <div
                    className="h-2 bg-emerald rounded-full transition-all duration-200"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface">
                  {ANALYZER_CHECKLIST.map((item, idx) => (
                    <li key={idx}>
                      <label className="flex gap-gutter-sm items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(checklist[idx])}
                          onChange={() => toggleChecklistItem(idx)}
                          className="w-4 h-4 accent-emerald rounded"
                        />
                        <span>{item[lang]}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-md text-light-on-surface">{t.laws}</h3>
                <p className="font-body text-label-sm text-light-on-surface-muted">{t.lawsS}</p>
                <ul className="divide-y divide-light-outline-subtle">
                  {lawIds.map((id) => {
                    const law = ANALYZER_LAWS[id];
                    if (!law) return null;
                    return (
                      <li key={id} className="py-gutter-sm flex flex-col gap-gutter-xs">
                        <div className="flex justify-between items-start gap-gutter-sm">
                          <b className="font-label text-label-lg text-light-on-surface">
                            {law[0][lang]}
                          </b>
                          <span className="shrink-0 font-label text-label-sm bg-royal-tint text-royal rounded px-gutter-sm py-gutter-xs whitespace-nowrap">
                            {t.src}: Lao PDR
                          </span>
                        </div>
                        <p className="font-body text-body-md text-light-on-surface-muted">
                          {law[1][lang]}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Deep Analysis CTA */}
            <div className="bg-navy text-on-navy rounded-md p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs max-w-xl">
                <span className="font-label text-label-sm text-emerald">{t.deepBadge}</span>
                <p className="font-body text-body-lg text-navy-muted">{t.repT}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('deep-dive')}
                className="inline-flex items-center gap-gutter-sm bg-emerald text-on-emerald font-label text-label-lg rounded px-gutter-lg py-3 hover:opacity-95 transition-opacity duration-150 cursor-pointer whitespace-nowrap"
              >
                <LockOpen className="w-5 h-5" aria-hidden="true" />
                <span>{t.dl}</span>
              </button>
            </div>
          </section>
        )}

        {/* Local Partners */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-light-on-surface">{t.ptT}</h2>
            <p className="font-body text-body-md text-light-on-surface-muted">{t.ptS}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {PARTNERS.map((partner, idx) => {
              const userRating = partnerRatings[idx] || 0;
              return (
                <article
                  key={partner.n}
                  className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex justify-between items-start gap-gutter-sm">
                      <div>
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {partner.n}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-muted">
                          {partner.k[lang]}
                        </p>
                      </div>
                      <span className="shrink-0 bg-emerald-tint text-emerald-text font-label text-label-sm rounded-full px-gutter-sm py-gutter-xs whitespace-nowrap">
                        {t.ver}
                      </span>
                    </div>

                    <div className="flex items-center gap-gutter-xs flex-wrap">
                      <span className="font-headline text-title-md tabular-nums">
                        {partner.st.toFixed(1)}
                      </span>
                      <StarDisplay value={partner.st} />
                      <span className="font-body text-label-sm text-light-on-surface-muted tabular-nums">
                        {partner.c} {t.rev}
                      </span>
                    </div>

                    <div className="font-body text-label-sm text-light-on-surface-muted flex items-center gap-1 flex-wrap">
                      <span>{t.rate}:</span>
                      <span className="inline-flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setPartnerRating(idx, star)}
                            aria-label={`${star}`}
                            className={`text-title-md leading-none cursor-pointer ${
                              userRating >= star ? 'text-warning-text' : 'text-light-on-surface-muted'
                            }`}
                          >
                            {userRating >= star ? '★' : '☆'}
                          </button>
                        ))}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openChat(idx)}
                    className="w-full border border-royal text-royal hover:bg-royal hover:text-on-royal font-label text-label-lg rounded py-2 transition-colors duration-150 cursor-pointer"
                  >
                    {t.contact}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
