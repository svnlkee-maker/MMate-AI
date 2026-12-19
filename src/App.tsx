import { ChatWidget } from './components/ChatWidget';
import { AppProvider, useApp } from './context/AppContext';
import { AnalyzerPage } from './pages/AnalyzerPage';
import { DeepAnalysisPage } from './pages/DeepAnalysisPage';
import { ExportGuidePage } from './pages/ExportGuidePage';
import { LegalTaxPage } from './pages/LegalTaxPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';

function AppShell() {
  const { route } = useApp();

  return (
    <>
      {route === 'analyzer' && <AnalyzerPage />}
      {route === 'export' && <ExportGuidePage />}
      {route === 'deep-dive' && <DeepAnalysisPage />}
      {route === 'legal-tax' && <LegalTaxPage />}
      {route === 'login' && <LoginPage />}
      {route === 'profile' && <ProfilePage />}
      <ChatWidget />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
