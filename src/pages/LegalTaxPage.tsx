import {
  Award,
  Building2,
  CheckCircle2,
  Circle,
  Droplets,
  Factory,
  FileText,
  Gavel,
  Globe,
  Hotel,
  Landmark,
  Mountain,
  PiggyBank,
  ReceiptText,
  Scale,
  Trees,
  TrendingUp,
  Truck,
  Users,
  Warehouse,
  X,
  Zap,
  Leaf,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { AppFooter } from '../components/AppFooter';
import { AppHeader } from '../components/AppHeader';
import { useApp } from '../context/AppContext';
import {
  GENERAL_LAWS,
  INCENTIVES,
  LEGAL_DOCS,
  LEGAL_I18N,
  SECTOR_LAWS,
  TAX_DATA,
  TAX_ROWS,
} from '../data/investLaoData';
import type { EntityTypeId, LawTopicItem, LegalSectorFilterId, ZoneId } from '../types';

function LawIcon({ name }: { name: LawTopicItem['ic'] }) {
  switch (name) {
    case 'trending_up':
      return <TrendingUp className="w-5 h-5" aria-hidden="true" />;
    case 'corporate_fare':
      return <Building2 className="w-5 h-5" aria-hidden="true" />;
    case 'account_balance':
      return <Landmark className="w-5 h-5" aria-hidden="true" />;
    case 'groups':
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case 'landscape':
      return <Mountain className="w-5 h-5" aria-hidden="true" />;
    case 'local_shipping':
      return <Truck className="w-5 h-5" aria-hidden="true" />;
    case 'eco':
      return <Leaf className="w-5 h-5" aria-hidden="true" />;
    case 'forest':
      return <Trees className="w-5 h-5" aria-hidden="true" />;
    case 'bolt':
      return <Zap className="w-5 h-5" aria-hidden="true" />;
    case 'water_drop':
      return <Droplets className="w-5 h-5" aria-hidden="true" />;
    case 'hotel':
      return <Hotel className="w-5 h-5" aria-hidden="true" />;
    case 'temple_buddhist':
      return <Landmark className="w-5 h-5" aria-hidden="true" />;
    case 'warehouse':
      return <Warehouse className="w-5 h-5" aria-hidden="true" />;
    default:
      return <Scale className="w-5 h-5" aria-hidden="true" />;
  }
}

function IncentiveIcon({ name }: { name: 'savings' | 'precision_manufacturing' | 'public' | 'bolt' }) {
  switch (name) {
    case 'savings':
      return <PiggyBank className="w-5 h-5" aria-hidden="true" />;
    case 'precision_manufacturing':
      return <Factory className="w-5 h-5" aria-hidden="true" />;
    case 'public':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'bolt':
      return <Zap className="w-5 h-5" aria-hidden="true" />;
  }
}

export function LegalTaxPage() {
  const { lang, doneDocs, toggleDoneDoc, openChat } = useApp();
  const t = LEGAL_I18N[lang];

  const [entInput, setEntInput] = useState<EntityTypeId>('fdi');
  const [zoneInput, setZoneInput] = useState<ZoneId>('z2');
  const [secInput, setSecInput] = useState<LegalSectorFilterId>('all');

  const [activeEnt, setActiveEnt] = useState<EntityTypeId>('fdi');
  const [activeZone, setActiveZone] = useState<ZoneId>('z2');
  const [activeSec, setActiveSec] = useState<LegalSectorFilterId>('all');

  const [modalDocId, setModalDocId] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalDocId) setModalDocId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalDocId]);

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    const nextZone: ZoneId = entInput === 'sez' ? 'sez' : zoneInput;
    if (entInput === 'sez') {
      setZoneInput('sez');
    }
    setActiveEnt(entInput);
    setActiveZone(nextZone);
    setActiveSec(secInput);
  };

  const docList = LEGAL_DOCS.filter(
    (doc) => doc.for.includes(activeEnt) && (doc.sec === 'all' || doc.sec === activeSec),
  );
  const readyCount = docList.filter((d) => doneDocs[d.id]).length;
  const docProgressPct = docList.length ? Math.round((readyCount / docList.length) * 100) : 0;

  const sectorLaws = activeSec !== 'all' ? SECTOR_LAWS[activeSec] : [];
  const allLaws = [...sectorLaws, ...GENERAL_LAWS];

  const taxSummary = TAX_DATA[activeZone];
  const modalDoc = modalDocId ? LEGAL_DOCS.find((d) => d.id === modalDocId) || null : null;
  const modalDocReady = modalDoc ? Boolean(doneDocs[modalDoc.id]) : false;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <AppHeader>
        <div className="max-w-6xl mx-auto px-gutter-md sm:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-emerald">{t.badge}</span>
            <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-navy text-balance">
              {t.title}
            </h1>
            <p className="font-body text-body-lg text-navy-muted max-w-prose text-pretty">
              {t.sub}
            </p>
          </div>

          <form
            onSubmit={handleApply}
            className="bg-light-surface text-light-on-surface rounded-md p-gutter-md grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-end shadow-lg"
          >
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">{t.entL}</span>
              <select
                value={entInput}
                onChange={(e) => setEntInput(e.target.value as EntityTypeId)}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
              >
                {(Object.entries(t.ents) as [EntityTypeId, string][]).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">{t.zoneL}</span>
              <select
                value={zoneInput}
                onChange={(e) => setZoneInput(e.target.value as ZoneId)}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
              >
                {(Object.entries(t.zones) as [ZoneId, string][]).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">{t.secL}</span>
              <select
                value={secInput}
                onChange={(e) => setSecInput(e.target.value as LegalSectorFilterId)}
                className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
              >
                {(Object.entries(t.secs) as [LegalSectorFilterId, string][]).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="bg-royal hover:bg-royal-hover text-on-royal font-label text-label-lg rounded py-2.5 px-gutter-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              {t.applyBtn}
            </button>
          </form>
        </div>
      </AppHeader>

      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-xl flex flex-col gap-section">
        {/* 1. Legal Business Documents */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="docsHeading">
          <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <FileText className="w-5 h-5 text-royal shrink-0" aria-hidden="true" />
                <h2 id="docsHeading" className="font-headline text-headline-md text-light-on-surface">
                  {t.sec1T}
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-muted">{t.sec1S}</p>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-muted tabular-nums">
                {readyCount}/{docList.length}
              </span>
              <div className="w-28 h-2 bg-light-surface-muted rounded-full overflow-hidden">
                <div
                  className="h-2 bg-emerald rounded-full transition-all duration-200"
                  style={{ width: `${docProgressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-gutter-md items-stretch">
            {docList.map((doc) => {
              const ok = Boolean(doneDocs[doc.id]);
              const isSec = doc.sec !== 'all';
              return (
                <article
                  key={doc.id}
                  className={`bg-light-surface border ${
                    ok ? 'border-emerald' : 'border-light-outline-subtle'
                  } rounded-md p-gutter-md flex flex-col justify-between gap-gutter-md h-full`}
                >
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      {isSec && (
                        <span className="self-start bg-royal-tint text-royal font-label text-label-sm rounded-full px-gutter-sm py-0.5">
                          {t.sectorTag}: {t.secs[doc.sec]}
                        </span>
                      )}
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {doc.t[lang]}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-muted">
                        {doc.d[lang]}
                      </p>
                      <span className="font-label text-label-sm text-royal">
                        {t.agency} {doc.ag[lang]}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleDoneDoc(doc.id)}
                      className={`shrink-0 inline-flex items-center gap-gutter-xs rounded-full px-gutter-sm py-1 font-label text-label-sm cursor-pointer transition-opacity duration-150 hover:opacity-90 whitespace-nowrap ${
                        ok
                          ? 'bg-emerald-tint text-emerald-text'
                          : 'bg-light-surface-muted text-light-on-surface-muted'
                      }`}
                    >
                      {ok ? (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Circle className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>{ok ? t.ready : t.pending}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-subtle">
                    <span className="font-label text-label-sm text-light-on-surface-muted tabular-nums">
                      {doc.meta[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalDocId(doc.id)}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-royal hover:text-royal-hover cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      <span>{t.previewBtn}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 2. Key Business Law Topics */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="lawsHeading">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <Gavel className="w-5 h-5 text-royal shrink-0" aria-hidden="true" />
              <h2 id="lawsHeading" className="font-headline text-headline-md text-light-on-surface">
                {t.sec2T}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-muted">{t.sec2S}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-gutter-md items-stretch">
            {allLaws.map((law, idx) => (
              <article
                key={`${law.t.en}-${idx}`}
                className={`bg-light-surface border ${
                  law.isSec ? 'border-royal' : 'border-light-outline-subtle'
                } rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full`}
              >
                <div className="flex flex-col gap-gutter-sm">
                  {law.isSec && (
                    <span className="self-start bg-royal-tint text-royal font-label text-label-sm rounded-full px-gutter-sm py-0.5">
                      {t.sectorTag}: {t.secs[activeSec]}
                    </span>
                  )}
                  <div className="flex items-center gap-gutter-sm">
                    <span className="w-9 h-9 rounded bg-royal-tint text-royal grid place-items-center shrink-0">
                      <LawIcon name={law.ic} />
                    </span>
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      {law.t[lang]}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-muted">
                    {law.s[lang]}
                  </p>
                </div>

                <div>
                  <span className="inline-block bg-light-surface-subtle border border-light-outline-subtle rounded-full px-gutter-sm py-1 font-label text-label-sm text-light-on-surface">
                    {law.tag[lang]}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Taxes & Customs Duties */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="taxHeading">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <ReceiptText className="w-5 h-5 text-emerald-text shrink-0" aria-hidden="true" />
              <h2 id="taxHeading" className="font-headline text-headline-md text-light-on-surface">
                {t.sec3T}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-muted">{t.sec3S}</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-gutter-md items-stretch">
            <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm text-light-on-surface-muted">{t.tx1L}</span>
              <div className="font-headline text-headline-lg text-royal tabular-nums">
                {taxSummary.pt}
              </div>
              <span className="font-body text-body-md text-light-on-surface-muted">
                {taxSummary.ptN[lang]}
              </span>
            </div>

            <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm text-light-on-surface-muted">{t.tx2L}</span>
              <div className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {taxSummary.vat}
              </div>
              <span className="font-body text-body-md text-light-on-surface-muted">
                {taxSummary.vatN[lang]}
              </span>
            </div>

            <div className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm text-light-on-surface-muted">{t.tx3L}</span>
              <div className="font-headline text-headline-lg text-emerald-text tabular-nums">
                {taxSummary.div}
              </div>
              <span className="font-body text-body-md text-light-on-surface-muted">
                {taxSummary.divN[lang]}
              </span>
            </div>
          </div>

          <div className="bg-light-surface border border-light-outline-subtle rounded-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface-subtle border-b border-light-outline-subtle">
                    <th className="py-gutter-sm px-gutter-md font-label text-label-sm text-light-on-surface-muted">
                      {t.tCol1}
                    </th>
                    <th className="py-gutter-sm px-gutter-md font-label text-label-sm text-light-on-surface-muted">
                      {t.tCol2}
                    </th>
                    <th className="py-gutter-sm px-gutter-md font-label text-label-sm text-light-on-surface-muted">
                      {t.tCol3}
                    </th>
                    <th className="py-gutter-sm px-gutter-md font-label text-label-sm text-light-on-surface-muted">
                      {t.tCol4}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-subtle font-body text-body-md">
                  {TAX_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-light-surface-subtle">
                      <td className="py-gutter-sm px-gutter-md font-label text-light-on-surface">
                        {row.n[lang]}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-headline text-royal tabular-nums">
                        {row.r[activeZone]}
                      </td>
                      <td className="py-gutter-sm px-gutter-md text-light-on-surface-muted">
                        {row.f[lang]}
                      </td>
                      <td className="py-gutter-sm px-gutter-md text-light-on-surface-muted">
                        {row.m[lang]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4. Special Business Incentives & Privileges */}
        <section className="flex flex-col gap-gutter-md" aria-labelledby="incHeading">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <Award className="w-5 h-5 text-emerald-text shrink-0" aria-hidden="true" />
              <h2 id="incHeading" className="font-headline text-headline-md text-light-on-surface">
                {t.sec4T}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-muted">{t.sec4S}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-gutter-md items-stretch">
            {INCENTIVES.map((inc, idx) => (
              <article
                key={idx}
                className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="w-9 h-9 rounded bg-emerald-tint text-emerald-text grid place-items-center shrink-0">
                    <IncentiveIcon name={inc.ic} />
                  </span>
                  <span className="bg-emerald-tint text-emerald-text font-label text-label-sm rounded-full px-gutter-sm py-1">
                    {inc.tag[lang]}
                  </span>
                </div>
                <h3 className="font-headline text-title-md text-light-on-surface">{inc.t[lang]}</h3>
                <p className="font-body text-body-md text-light-on-surface-muted">{inc.d[lang]}</p>
              </article>
            ))}
          </div>

          <div className="bg-navy text-on-navy rounded-md p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <h3 className="font-headline text-title-md text-on-navy">{t.ctaT}</h3>
              <p className="font-body text-body-md text-navy-muted">{t.ctaS}</p>
            </div>
            <button
              type="button"
              onClick={() => openChat(0)}
              className="bg-emerald hover:opacity-95 text-on-emerald font-label text-label-lg rounded px-gutter-lg py-3 transition-opacity duration-150 cursor-pointer whitespace-nowrap"
            >
              {t.ctaBtn}
            </button>
          </div>
        </section>
      </main>

      <AppFooter />

      {/* Sample Form Preview Modal */}
      {modalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sampleFormTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalDocId(null);
          }}
          className="fixed inset-0 bg-navy/60 grid place-items-center p-gutter-md z-50"
        >
          <div className="bg-light-surface border border-light-outline-subtle rounded-md max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md shadow-2xl">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-royal">{t.fmBadge}</span>
                <h3 id="sampleFormTitle" className="font-headline text-title-md text-light-on-surface">
                  {modalDoc.t[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalDocId(null)}
                aria-label="Close"
                className="w-8 h-8 grid place-items-center rounded text-light-on-surface-muted hover:text-light-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-light-surface-subtle border border-light-outline-subtle rounded p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex justify-between gap-gutter-sm font-body text-body-md">
                <span className="text-light-on-surface-muted">{t.fmAgL}</span>
                <span className="font-label text-light-on-surface text-right">
                  {modalDoc.ag[lang]}
                </span>
              </div>
              <div className="flex justify-between gap-gutter-sm font-body text-body-md">
                <span className="text-light-on-surface-muted">{t.fmTimeL}</span>
                <span className="font-label text-emerald-text tabular-nums text-right">
                  {modalDoc.meta[lang]}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">{t.fmFieldsL}</span>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface list-disc pl-5">
                {modalDoc.fields[lang].map((field, idx) => (
                  <li key={idx}>{field}</li>
                ))}
              </ul>
            </div>

            <div className="flex gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => toggleDoneDoc(modalDoc.id)}
                className={`flex-1 font-label text-label-lg rounded py-2.5 px-gutter-md transition-opacity duration-150 cursor-pointer ${
                  modalDocReady
                    ? 'bg-light-surface-muted text-light-on-surface hover:opacity-90'
                    : 'bg-emerald text-on-emerald hover:opacity-95'
                }`}
              >
                {modalDocReady ? t.markPending : t.markReady}
              </button>
              <button
                type="button"
                onClick={() => setModalDocId(null)}
                className="px-gutter-lg border border-light-outline rounded font-label text-label-lg text-light-on-surface cursor-pointer"
              >
                {t.fmClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
