import { ClipboardCheck, FileText, Globe } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AppFooter } from '../components/AppFooter';
import { AppHeader } from '../components/AppHeader';
import { useApp } from '../context/AppContext';
import {
  EXPORT_BASE_DOCS,
  EXPORT_CO_FORM,
  EXPORT_DEST_INFO,
  EXPORT_EXTRA_DOCS,
  EXPORT_I18N,
  EXPORT_STEPS,
} from '../data/investLaoData';
import type { ExportDestId, ExportProductId } from '../types';

export function ExportGuidePage() {
  const { lang, openChat } = useApp();
  const t = EXPORT_I18N[lang];

  const [productInput, setProductInput] = useState<ExportProductId>('cof');
  const [destInput, setDestInput] = useState<ExportDestId>('th');
  const [activeProduct, setActiveProduct] = useState<ExportProductId>('cof');
  const [activeDest, setActiveDest] = useState<ExportDestId>('th');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setActiveProduct(productInput);
    setActiveDest(destInput);
  };

  const destData = EXPORT_DEST_INFO[activeDest];
  const coLabel =
    lang === 'zh'
      ? `原产地证：${EXPORT_CO_FORM[activeDest].zh}`
      : `Certificate of Origin: ${EXPORT_CO_FORM[activeDest][lang]}`;

  const docsList = [
    ...EXPORT_BASE_DOCS.map((d) => d[lang]),
    ...EXPORT_EXTRA_DOCS[activeProduct].map((d) => d[lang]),
    coLabel,
  ];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <AppHeader>
        <div className="max-w-6xl mx-auto px-gutter-md sm:px-page-margin py-gutter-xl flex flex-col gap-gutter-sm">
          <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-navy text-balance">
            {t.exT}
          </h1>
          <p className="font-body text-body-lg text-navy-muted max-w-prose text-pretty">
            {t.exS}
          </p>
        </div>
      </AppHeader>

      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <form
          onSubmit={handleSubmit}
          className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg grid sm:grid-cols-3 gap-gutter-md items-end"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">{t.exP}</span>
            <select
              value={productInput}
              onChange={(e) => setProductInput(e.target.value as ExportProductId)}
              className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
            >
              {(Object.entries(t.xp) as [ExportProductId, string][]).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">{t.exD}</span>
            <select
              value={destInput}
              onChange={(e) => setDestInput(e.target.value as ExportDestId)}
              className="w-full border border-light-outline rounded p-2.5 bg-light-surface text-light-on-surface font-body text-body-md"
            >
              {(Object.entries(t.xd) as [ExportDestId, string][]).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <button
            type="submit"
            className="bg-emerald hover:opacity-95 text-on-emerald font-label text-label-lg rounded py-2.5 px-gutter-lg transition-opacity duration-150 cursor-pointer whitespace-nowrap"
          >
            {t.exGo}
          </button>
        </form>

        <section className="grid md:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Column 1: Steps in Laos */}
          <article className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
            <div className="flex items-center gap-gutter-sm">
              <ClipboardCheck className="w-5 h-5 text-royal shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-title-md text-light-on-surface">{t.x1}</h2>
            </div>
            <ol className="flex flex-col gap-gutter-sm list-decimal pl-5 font-body text-body-md text-light-on-surface">
              {EXPORT_STEPS.map((step, idx) => (
                <li key={idx}>{step[lang]}</li>
              ))}
            </ol>
          </article>

          {/* Column 2: Required documents */}
          <article className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
            <div className="flex items-center gap-gutter-sm">
              <FileText className="w-5 h-5 text-emerald-text shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-title-md text-light-on-surface">{t.x2}</h2>
            </div>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface">
              {docsList.map((doc, idx) => (
                <li key={idx} className="flex gap-gutter-sm items-start">
                  <span className="text-emerald-text font-label shrink-0">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Column 3: After the border */}
          <article className="bg-light-surface border border-light-outline-subtle rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <Globe className="w-5 h-5 text-royal shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-title-md text-light-on-surface">{t.x3}</h2>
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm text-center">
                <div className="bg-light-surface-subtle border border-light-outline-subtle rounded p-gutter-sm flex flex-col gap-gutter-xs">
                  <div className="font-body text-label-sm text-light-on-surface-muted">
                    {t.duty}
                  </div>
                  <div className="font-headline text-headline-md text-emerald-text tabular-nums">
                    {destData.d}
                  </div>
                </div>
                <div className="bg-light-surface-subtle border border-light-outline-subtle rounded p-gutter-sm flex flex-col gap-gutter-xs">
                  <div className="font-body text-label-sm text-light-on-surface-muted">VAT</div>
                  <div className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    {destData.v}
                  </div>
                </div>
              </div>

              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface list-disc pl-5">
                {destData.t.map((note, idx) => (
                  <li key={idx}>{note[lang]}</li>
                ))}
                <li className="font-body text-label-sm text-light-on-surface-muted list-none -ml-5">
                  *{t.footnote}
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openChat(2)}
              className="w-full border border-royal text-royal hover:bg-royal hover:text-on-royal font-label text-label-lg rounded py-2.5 transition-colors duration-150 cursor-pointer"
            >
              {t.exAsk}
            </button>
          </article>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
