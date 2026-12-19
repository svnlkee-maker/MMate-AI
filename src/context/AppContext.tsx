import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  DEFAULT_USER,
  INITIAL_INVOICES,
  PARTNERS,
  SHARED_I18N,
} from '../data/investLaoData';
import type {
  AnalysisState,
  ChatMessage,
  Invoice,
  Lang,
  RouteId,
  UserState,
} from '../types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function readLang(): Lang {
  try {
    const raw = localStorage.getItem('investlao_lang');
    if (raw === 'lo' || raw === 'en' || raw === 'zh') return raw;
  } catch {
    // ignore
  }
  return 'lo';
}

const DEFAULT_ANALYSIS: AnalysisState = {
  proj: '',
  sec: 'agri',
  loc: 'vte',
  cap: 250000,
  own: 'fdi',
  sc: 82,
};

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  route: RouteId;
  navigate: (route: RouteId, options?: { authNotice?: boolean }) => void;
  authNotice: boolean;
  clearAuthNotice: () => void;
  analysis: AnalysisState;
  setAnalysis: (next: AnalysisState) => void;
  checklist: boolean[];
  setChecklist: (next: boolean[]) => void;
  toggleChecklistItem: (idx: number) => void;
  doneDocs: Record<string, boolean>;
  toggleDoneDoc: (id: string) => void;
  user: UserState;
  updateUser: (patch: Partial<UserState>) => void;
  invoices: Invoice[];
  addInvoice: (invoice: Invoice) => void;
  partnerRatings: number[];
  setPartnerRating: (idx: number, stars: number) => void;
  chatOpen: boolean;
  chatPartnerIdx: number;
  setChatPartnerIdx: (idx: number) => void;
  messages: ChatMessage[][];
  openChat: (partnerIdx?: number) => void;
  closeChat: () => void;
  sendMessage: (text: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang);
  const [route, setRoute] = useState<RouteId>('analyzer');
  const [authNotice, setAuthNotice] = useState(false);

  const [analysis, setAnalysisState] = useState<AnalysisState>(() => ({
    ...DEFAULT_ANALYSIS,
    ...readStorage<Partial<AnalysisState>>('investlao_analysis', {}),
  }));

  const [checklist, setChecklistState] = useState<boolean[]>(() =>
    readStorage<boolean[]>('investlao_checklist', [true, true, false, false, false, false]),
  );

  const [doneDocs, setDoneDocsState] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>('investlao_docs', { erc: true, il: true }),
  );

  const [user, setUserState] = useState<UserState>(() => ({
    ...DEFAULT_USER,
    ...readStorage<Partial<UserState>>('investlao_user', {}),
  }));

  const [invoices, setInvoicesState] = useState<Invoice[]>(() =>
    readStorage<Invoice[]>('investlao_invoices', INITIAL_INVOICES),
  );

  const [partnerRatings, setPartnerRatingsState] = useState<number[]>(() =>
    readStorage<number[]>('investlao_ratings', PARTNERS.map(() => 0)),
  );

  const [chatOpen, setChatOpen] = useState(false);
  const [chatPartnerIdx, setChatPartnerIdx] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[][]>(() =>
    readStorage<ChatMessage[][]>('investlao_messages', PARTNERS.map(() => [])),
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    const titles: Record<RouteId, Record<Lang, string>> = {
      analyzer: {
        lo: 'InvestLao AI — ວິເຄາະຄວາມສ່ຽງ ແລະ ກົດໝາຍ',
        en: 'InvestLao AI — Investment Risk & Law Analyzer',
        zh: 'InvestLao AI — 风险与法律分析',
      },
      export: {
        lo: 'InvestLao AI — ສົ່ງອອກສິນຄ້າຈາກລາວ',
        en: 'InvestLao AI — Export Goods from Laos',
        zh: 'InvestLao AI — 从老挝出口商品',
      },
      'deep-dive': {
        lo: 'InvestLao AI — ວິເຄາະທຸລະກິດເຊີງລຶກ',
        en: 'InvestLao AI — In-Depth Business Analysis',
        zh: 'InvestLao AI — 深度商业分析',
      },
      'legal-tax': {
        lo: 'InvestLao AI — ກົດໝາຍ, ພາສີ ແລະ ສິດທິພິເສດທຸລະກິດ',
        en: 'InvestLao AI — Business Laws, Taxes & Incentives',
        zh: 'InvestLao AI — 法律、税务与优惠政策',
      },
      login: {
        lo: 'InvestLao AI — ເຂົ້າສູ່ລະບົບ',
        en: 'InvestLao AI — Sign In',
        zh: 'InvestLao AI — 登录',
      },
      profile: {
        lo: 'InvestLao AI — ໂປຣຟາຍ & ຊຳລະເງິນ',
        en: 'InvestLao AI — Profile & Payment',
        zh: 'InvestLao AI — 资料与支付',
      },
    };
    document.title = titles[route][lang];
  }, [lang, route]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('investlao_lang', next);
    } catch {
      // ignore
    }
  }, []);

  const navigate = useCallback((next: RouteId, options?: { authNotice?: boolean }) => {
    setRoute(next);
    setAuthNotice(Boolean(options?.authNotice));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearAuthNotice = useCallback(() => setAuthNotice(false), []);

  const setAnalysis = useCallback((next: AnalysisState) => {
    setAnalysisState(next);
    writeStorage('investlao_analysis', next);
  }, []);

  const setChecklist = useCallback((next: boolean[]) => {
    setChecklistState(next);
    writeStorage('investlao_checklist', next);
  }, []);

  const toggleChecklistItem = useCallback((idx: number) => {
    setChecklistState((prev) => {
      const next = prev.map((val, i) => (i === idx ? !val : val));
      writeStorage('investlao_checklist', next);
      return next;
    });
  }, []);

  const toggleDoneDoc = useCallback((id: string) => {
    setDoneDocsState((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeStorage('investlao_docs', next);
      return next;
    });
  }, []);

  const updateUser = useCallback((patch: Partial<UserState>) => {
    setUserState((prev) => {
      const next = { ...prev, ...patch };
      writeStorage('investlao_user', next);
      if (patch.signedIn === false) {
        setChatOpen(false);
      }
      return next;
    });
  }, []);

  const addInvoice = useCallback((invoice: Invoice) => {
    setInvoicesState((prev) => {
      const next = [invoice, ...prev];
      writeStorage('investlao_invoices', next);
      return next;
    });
  }, []);

  const setPartnerRating = useCallback((idx: number, stars: number) => {
    setPartnerRatingsState((prev) => {
      const next = prev.map((v, i) => (i === idx ? stars : v));
      writeStorage('investlao_ratings', next);
      return next;
    });
  }, []);

  const openChat = useCallback(
    (partnerIdx?: number) => {
      if (!user.signedIn) {
        navigate('login', { authNotice: true });
        return;
      }
      if (typeof partnerIdx === 'number') {
        setChatPartnerIdx(partnerIdx);
      }
      setChatOpen(true);
    },
    [user.signedIn, navigate],
  );

  const closeChat = useCallback(() => setChatOpen(false), []);

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const targetIdx = chatPartnerIdx;
      setMessages((prev) => {
        const next = prev.map((list, i) =>
          i === targetIdx ? [...list, { me: true, t: trimmed }] : list,
        );
        writeStorage('investlao_messages', next);
        return next;
      });

      window.setTimeout(() => {
        setMessages((prev) => {
          const replies = SHARED_I18N[lang].reply;
          const currentList = prev[targetIdx] || [];
          const replyText = replies[Math.min(Math.floor(currentList.length / 2), replies.length - 1)];
          const next = prev.map((list, i) =>
            i === targetIdx ? [...list, { t: replyText }] : list,
          );
          writeStorage('investlao_messages', next);
          return next;
        });
      }, 700);
    },
    [chatPartnerIdx, lang],
  );

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        route,
        navigate,
        authNotice,
        clearAuthNotice,
        analysis,
        setAnalysis,
        checklist,
        setChecklist,
        toggleChecklistItem,
        doneDocs,
        toggleDoneDoc,
        user,
        updateUser,
        invoices,
        addInvoice,
        partnerRatings,
        setPartnerRating,
        chatOpen,
        chatPartnerIdx,
        setChatPartnerIdx,
        messages,
        openChat,
        closeChat,
        sendMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
