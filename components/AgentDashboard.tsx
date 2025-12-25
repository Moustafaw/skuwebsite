import React, { useEffect, useState } from 'react';
import { useTheme } from './ThemeContext';

interface Message { id: string; from: string; text: string; createdAt: number }
interface Chat { id: string; status: string; lang: string; page: string; messages: Message[] }

const API = (path: string) => `${window.location.protocol}//${window.location.hostname}:4000${path}`;

const AgentDashboard: React.FC = () => {
  const { theme } = useTheme();
  const [chats, setChats] = useState<Chat[]>([]);
  const [selected, setSelected] = useState<Chat | null>(null);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [reply, setReply] = useState('');

  useEffect(() => {
    fetch(API('/api/chats')).then(r => r.json()).then(setChats).catch(()=>{});
    const socket = new WebSocket(`ws://${window.location.hostname}:4000`);
    socket.addEventListener('message', ev => {
      try {
        const data = JSON.parse(ev.data);
        if (data.type === 'init') setChats(data.chats || []);
        if (data.type === 'update') {
          setChats(prev => {
            const others = prev.filter(c => c.id !== data.chat.id);
            return [data.chat, ...others];
          });
          if (selected && data.chat.id === selected.id) setSelected(data.chat);
        }
      } catch (e) {}
    });
    setWs(socket);
    return () => socket.close();
  }, [selected]);

  const openChat = async (c: Chat) => {
    setSelected(c);
  };

  const sendReply = async () => {
    if (!selected) return;
    await fetch(API(`/api/chats/${selected.id}/agent`), {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: reply }),
    });
    setReply('');
  };

  return (
    <div className="min-h-screen py-12 bg-sku-cream dark:bg-sku-dark dark:text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-6">Agent Dashboard</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1 bg-white dark:bg-sku-dark rounded-lg p-4 shadow">
            <h3 className="font-bold mb-4">Open Chats</h3>
            <ul className="space-y-3 max-h-[60vh] overflow-auto">
              {chats.map(c => (
                <li key={c.id} className="p-2 rounded hover:bg-sku-orange/10 cursor-pointer" onClick={() => openChat(c)}>
                  <div className="flex justify-between items-center">
                    <div className="font-semibold">{c.page}</div>
                    <div className="flex items-center gap-2">
                      <div className="text-xs text-gray-500 uppercase">{(c.lang || 'en').toUpperCase()}</div>
                      <div className="text-xs text-gray-500">{c.status}</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{new Date(c.createdAt).toLocaleString()}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 bg-white dark:bg-sku-dark rounded-lg p-4 shadow flex flex-col">
            {selected ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-semibold text-lg">{selected.page}</div>
                    <div className="text-xs text-gray-500">{new Date(selected.createdAt).toLocaleString()}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-xs px-2 py-1 rounded bg-white/10 dark:bg-white/5">{(selected.lang || 'EN').toUpperCase()}</div>
                    <div className="text-sm text-gray-500">{selected.status}</div>
                  </div>
                </div>
                <div className="flex-1 overflow-auto space-y-4 mb-4">
                  {selected.messages.map(m => {
                    const isArabic = /[\u0600-\u06FF]/.test(m.text);
                    const baseClass = isArabic ? 'text-right' : 'text-left';
                    const userCls = 'bg-gray-100 dark:bg-white/5 text-sku-dark dark:text-white self-start';
                    const agentCls = 'bg-sku-teal/20 dark:bg-sku-teal/10 text-sku-dark dark:text-white self-end';
                    const botCls = 'bg-white dark:bg-black/10 text-sku-dark dark:text-white self-start';
                    const cls = m.from === 'user' ? userCls : m.from === 'agent' ? agentCls : botCls;
                    return (
                      <div key={m.id} dir={isArabic ? 'rtl' : 'ltr'} className={`p-3 rounded ${cls} ${baseClass}`}>
                        <div className="text-sm">{m.text}</div>
                        <div className="text-xs text-gray-400 mt-1">{new Date(m.createdAt).toLocaleString()}</div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <input value={reply} onChange={(e) => setReply(e.target.value)} className="flex-1 p-2 rounded border" />
                  <button onClick={sendReply} className="px-4 py-2 bg-sku-teal text-white rounded">Send</button>
                </div>
              </>
            ) : (
              <div className="text-center text-gray-500">Select a chat to view and reply</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentDashboard;
