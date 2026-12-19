import { MessageSquare, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PARTNERS, SHARED_I18N } from '../data/investLaoData';

export function ChatWidget() {
  const {
    lang,
    user,
    chatOpen,
    chatPartnerIdx,
    setChatPartnerIdx,
    messages,
    openChat,
    closeChat,
    sendMessage,
  } = useApp();

  const t = SHARED_I18N[lang];
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const thread = messages[chatPartnerIdx] || [];

  useEffect(() => {
    if (chatOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [chatOpen, thread.length, chatPartnerIdx]);

  useEffect(() => {
    if (chatOpen) {
      inputRef.current?.focus();
    }
  }, [chatOpen]);

  if (!user.signedIn) {
    return null;
  }

  const handleSend = () => {
    if (!draft.trim()) return;
    sendMessage(draft);
    setDraft('');
  };

  return (
    <>
      {!chatOpen && (
        <button
          type="button"
          onClick={() => openChat(chatPartnerIdx)}
          className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-gutter-sm bg-royal hover:bg-royal-hover text-on-royal font-label text-label-lg rounded-full px-gutter-lg py-3 shadow-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <MessageSquare className="w-5 h-5" aria-hidden="true" />
          <span>{t.chatB}</span>
        </button>
      )}

      {chatOpen && (
        <aside
          aria-label="Chat"
          className="fixed z-50 right-0 bottom-0 sm:right-4 sm:bottom-4 w-full sm:w-96 h-[32rem] max-h-screen bg-light-surface border border-light-outline-subtle rounded-t-md sm:rounded-md shadow-2xl flex flex-col"
        >
          <div className="bg-navy text-on-navy rounded-t-md p-gutter-md flex items-center gap-gutter-sm">
            <select
              value={chatPartnerIdx}
              onChange={(e) => setChatPartnerIdx(Number(e.target.value))}
              aria-label="Partner"
              className="flex-1 text-light-on-surface bg-light-surface rounded p-1.5 font-body text-body-md"
            >
              {PARTNERS.map((p, idx) => (
                <option key={p.n} value={idx}>
                  {p.n} ({p.k[lang]})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close"
              className="w-8 h-8 grid place-items-center rounded text-on-navy hover:bg-royal-hover cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={listRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto p-gutter-md flex flex-col gap-gutter-sm bg-light-surface-subtle"
          >
            {thread.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.me ? 'justify-end' : ''}`}>
                <div
                  className={`max-w-[80%] rounded-md px-gutter-md py-gutter-sm font-body text-body-md ${
                    msg.me
                      ? 'bg-royal text-on-royal'
                      : 'bg-light-surface border border-light-outline-subtle text-light-on-surface'
                  }`}
                >
                  {msg.t}
                </div>
              </div>
            ))}
          </div>

          <p className="font-body text-label-sm text-light-on-surface-muted px-gutter-md pt-gutter-xs">
            {t.chatN}
          </p>

          <div className="p-gutter-md flex gap-gutter-sm">
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={t.ph}
              className="flex-1 border border-light-outline rounded p-2 font-body text-body-md text-light-on-surface bg-light-surface"
            />
            <button
              type="button"
              onClick={handleSend}
              className="bg-royal hover:bg-royal-hover text-on-royal font-label text-label-lg rounded px-gutter-md cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.send}
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
