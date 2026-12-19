import type { ReactNode } from 'react';
import { useApp } from '../context/AppContext';
import { SHARED_I18N } from '../data/investLaoData';
import type { Lang, RouteId } from '../types';

interface AppHeaderProps {
  children?: ReactNode;
}

const LANGS: { id: Lang; label: string }[] = [
  { id: 'lo', label: 'ລາວ' },
  { id: 'en', label: 'EN' },
  { id: 'zh', label: '中文' },
];

export function AppHeader({ children }: AppHeaderProps) {
  const { lang, setLang, route, navigate, user } = useApp();
  const t = SHARED_I18N[lang];

  const navItems: { id: RouteId; label: string; active: boolean }[] = [
    { id: 'analyzer', label: t.nav1, active: route === 'analyzer' },
    { id: 'export', label: t.nav2, active: route === 'export' },
    { id: 'deep-dive', label: t.nav3, active: route === 'deep-dive' },
    { id: 'legal-tax', label: t.nav4, active: route === 'legal-tax' },
    {
      id: user.signedIn ? 'profile' : 'login',
      label: t.nav5,
      active: route === 'profile' || route === 'login',
    },
  ];

  return (
    <header className="bg-navy text-on-navy">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-page-margin min-h-16 py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md sm:gap-gutter-lg flex-wrap">
          <button
            type="button"
            onClick={() => navigate('analyzer')}
            className="flex items-center gap-gutter-sm font-headline text-title-md text-on-navy cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded bg-emerald text-on-emerald grid place-items-center font-headline text-label-lg shrink-0">
              IL
            </span>
            <span>InvestLao AI</span>
          </button>
          <nav className="flex items-center gap-gutter-xs flex-wrap" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={item.active ? 'page' : undefined}
                onClick={() => navigate(item.id)}
                className={`px-gutter-md py-2 rounded font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  item.active
                    ? 'bg-royal text-on-royal'
                    : 'text-navy-muted hover:text-on-navy hover:bg-royal-hover'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex gap-gutter-xs shrink-0" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLang(l.id)}
              className={`px-gutter-md py-1.5 rounded font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                lang === l.id
                  ? 'bg-light-surface text-light-on-surface'
                  : 'text-navy-muted hover:text-on-navy'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {children}
    </header>
  );
}
