
import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface Message { id: string; from: 'user'|'bot'|'agent'; text: string; createdAt: number }

const LiveChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [chatId, setChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);
  const [detectedLang, setDetectedLang] = useState<'ar'|'en' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { lang } = useLanguage();

  const detectLang = (t: string) => /[\u0600-\u06FF]/.test(t) ? 'ar' : 'en';

  const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2,8);

  const API = (path: string) => `${window.location.protocol}//${window.location.hostname}:4000${path}`;

  useEffect(() => {
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    // scroll to bottom when messages change
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const connectWS = () => {
    try {
      const proto = window.location.protocol === 'https:' ? 'wss' : 'ws';
      const wsUrl = `${proto}://${window.location.hostname}:4000`;
      const ws = new WebSocket(wsUrl);
      ws.addEventListener('open', () => {
        console.info('LiveChat connected to', wsUrl);
        wsRef.current = ws;
      });
      ws.addEventListener('message', (ev) => {
        try {
          const data = JSON.parse(ev.data);
          if (data.type === 'update' && data.chat) {
            if (chatId && data.chat.id === chatId) {
              setMessages(data.chat.messages || []);
              setDetectedLang(data.chat.lang || null);
            }
          }
          if (data.type === 'init' && Array.isArray(data.chats) && chatId) {
            const existing = (data.chats || []).find((c: any) => c.id === chatId);
            if (existing) {
              setMessages(existing.messages || []);
              setDetectedLang(existing.lang || null);
            }
          }
        } catch (e) { /* ignore */ }
      });
      ws.addEventListener('close', () => { wsRef.current = null; });
      ws.addEventListener('error', () => { /* ignore */ });
    } catch (e) { /* ignore */ }
  };

  const openChat = () => {
    // If Crisp is loaded, open its chat (it handles handoff to agents via Crisp dashboard)
    try {
      const crisp = (window as any).$crisp;
      if (crisp && typeof crisp.push === 'function') {
        crisp.push(['do', 'chat:open']);
        return;
      }
    } catch (e) { /* ignore */ }

    // Open local widget and ensure websocket connection
    setIsOpen(true);
    if (!wsRef.current) connectWS();
  };



  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;
    const detected = detectLang(text);
    setError(null);

    // Immediately append user's message locally so they see it even if server is unreachable
    const userMsg: Message = { id: makeId(), from: 'user', text, createdAt: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      setSending(true);
      setDetectedLang(detected);
      console.info('sending message', { text, detected });
      const res = await fetch(API('/api/message'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chatId, text, detectedLang: detected, page: window.location.pathname })
      });
      if (!res.ok) {
        const t = await res.text();
        throw new Error(`HTTP ${res.status}: ${t}`);
      }
      const data = await res.json();
      console.info('message response', data);
      if (data.chatId) setChatId(data.chatId);
      if (data.messages) setMessages(data.messages as Message[]);
      if (data.chat && data.chat.lang) setDetectedLang(data.chat.lang);
    } catch (e: any) {
      console.warn('Failed to send message', e);
      setError(e?.message || 'Failed to send message');

      // Fallback bot reply locally when server is unreachable
      const fallbackTemplates: Record<string,string> = {
        en: "Thanks! We'll get back to you shortly — our chat server appears offline. Please try again later.",
        ar: 'شكراً! سنعاود التواصل معك قريبًا — الخادم غير متصل الآن. الرجاء المحاولة لاحقًا.'
      };
      const botText = fallbackTemplates[detected] || fallbackTemplates['en'];
      const botMsg: Message = { id: makeId(), from: 'bot', text: botText, createdAt: Date.now() };
      setMessages(prev => [...prev, botMsg]);
    } finally {
      setSending(false);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {!isOpen ? (
        <button 
          onClick={openChat}
          className="w-14 h-14 bg-sku-teal text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 hover:bg-sku-orange transition-all duration-300 group"
        >
          <MessageCircle size={28} />
          <span className="absolute -top-12 right-0 bg-white dark:bg-sku-dark text-sku-teal dark:text-white px-3 py-1 rounded-xl shadow-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
            {lang === 'en' ? 'Chat with us' : 'تحدث معنا'}
          </span>
        </button>
      ) : (
        <div className="w-80 h-96 bg-white dark:bg-sku-dark rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="bg-sku-teal p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-bold">{lang === 'en' ? 'SKU Support' : 'دعم SKU'}</span>
              {detectedLang ? (
                <div className="ml-2 text-xs bg-white/10 dark:bg-white/5 px-2 py-0.5 rounded-full">{detectedLang.toUpperCase()}</div>
              ) : null}
            </div>
            <button onClick={() => setIsOpen(false)}><X size={20}/></button>
          </div>
          <div ref={scrollRef} className="flex-1 p-4 bg-gray-50 dark:bg-white/5 overflow-y-auto flex flex-col gap-3">
            {messages.length === 0 ? (
              <div className="bg-white dark:bg-sku-dark p-3 rounded-2xl rounded-tl-none text-sm shadow-sm dark:text-white mb-2 max-w-[80%]">
                {lang === 'en' ? 'Hello! How can we help you explore today?' : 'مرحباً! كيف يمكننا مساعدتك في استكشاف العالم اليوم؟'}
              </div>
            ) : (
              messages.map(m => {
                const isArabic = /[\u0600-\u06FF]/.test(m.text);
                const baseClass = isArabic ? 'text-right' : 'text-left';
                const userCls = 'bg-sku-teal/10 dark:bg-sku-teal/30 self-end text-sku-dark dark:text-white';
                const agentCls = 'bg-sku-teal/20 dark:bg-sku-teal/40 self-end text-sku-dark dark:text-white';
                const botCls = 'bg-white dark:bg-black/10 self-start text-sku-dark dark:text-white';
                const cls = m.from === 'user' ? userCls : m.from === 'agent' ? agentCls : botCls;
                return (
                  <div key={m.id} dir={isArabic ? 'rtl' : 'ltr'} className={`max-w-[80%] p-3 rounded-2xl ${cls} ${baseClass}`}>
                    <div className="text-sm">{m.text}</div>
                    <div className="text-xs text-gray-400 mt-1">{new Date(m.createdAt).toLocaleTimeString()}</div>
                  </div>
                );
              })
            )}
          </div>
          <div className="p-3 border-t dark:border-white/10 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              type="text" 
              placeholder={lang === 'en' ? 'Type message...' : 'اكتب رسالة...'}
              disabled={sending}
              className="flex-1 bg-gray-100 dark:bg-white/10 rounded-full px-4 py-2 text-xs outline-none dark:text-white disabled:opacity-60"
            />
            <button onClick={sendMessage} disabled={sending} className="text-sku-teal disabled:opacity-60">
              <Send size={18}/>
            </button>
          </div>
          {error ? (
            <div className="px-3 pb-3 text-xs text-red-500">{error}</div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default LiveChat;
