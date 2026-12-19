import { useApp } from '../context/AppContext';
import { SHARED_I18N } from '../data/investLaoData';

interface AppFooterProps {
  compact?: boolean;
  lightSurface?: boolean;
}

export function AppFooter({ compact = false, lightSurface = false }: AppFooterProps) {
  const { lang } = useApp();
  const t = SHARED_I18N[lang];

  return (
    <footer
      className={`border-t border-light-outline-subtle text-center font-body text-label-sm text-light-on-surface-muted pt-gutter-lg px-gutter-md ${
        compact ? 'pb-gutter-lg' : 'pb-24'
      } ${lightSurface ? 'bg-light-surface' : ''}`}
    >
      {t.disc}
    </footer>
  );
}
