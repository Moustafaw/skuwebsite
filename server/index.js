/* Simple local chat server with in-memory storage and WebSocket push
   - Run: node server/index.js
   - Exposes REST endpoints for messages and chat listing
   - Broadcasts via WebSocket to connected clients (agents and users)
*/

import express from 'express';
import cors from 'cors';
import http from 'http';
import { WebSocketServer } from 'ws';
const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// In-memory store: { chatId: { id, status, lang, page, messages: [{from, text, createdAt}], createdAt } }
const chats = {};

function makeId() { return Date.now().toString(36) + Math.random().toString(36).slice(2,8); }

function broadcast(payload) {
  const msg = JSON.stringify(payload);
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) client.send(msg);
  });
}

function detectLang(text) {
  return /[\u0600-\u06FF]/.test(text) ? 'ar' : 'en';
}

// Simple rule-based bot: returns bilingual replies {en, ar} or null
function botReplyIfApplicable(chat, text) {
  const t = text.toLowerCase();
  const bookingKeywords = ['book', 'booking', 'حجز', 'حجزت', 'حجزنا', 'حجزوا'];
  if (bookingKeywords.some(k => t.includes(k))) {
    return {
      en: 'I can help with bookings — what date and destination are you looking for?',
      ar: 'أستطيع المساعدة في الحجوزات — ما التاريخ والوجهة التي تبحث عنها؟'
    };
  }
  const helpKeywords = ['help','مساعدة','support','issue','problem','مشكلة'];
  if (helpKeywords.some(k => t.includes(k))) {
    return {
      en: "I'll connect you to an agent — please wait a moment.",
      ar: 'سأحوِّلك إلى موظف، يرجى الانتظار لحظة.'
    };
  }
  return null;
}

// Create or append message
app.post('/api/message', (req, res) => {
  const { chatId, text, lang, detectedLang, page } = req.body;
  let id = chatId;
  if (!id) {
    id = makeId();
    const initialLang = detectedLang || lang || 'en';
    chats[id] = { id, status: 'open', lang: initialLang, page: page || '/', messages: [], createdAt: Date.now() };
  }
  const message = { id: makeId(), from: 'user', text, createdAt: Date.now() };
  chats[id].messages.push(message);

  // determine language for this message (prefer detectedLang from client, then server-side detection, then stored chat.lang)
  const messageLang = detectedLang || detectLang(text) || lang || chats[id].lang || 'en';
  chats[id].lang = messageLang;
  console.log('chat', id, 'detectedLang:', detectedLang, 'messageLang:', messageLang, 'text:', text);

  // Bot logic (bot may return bilingual object)
  const bot = botReplyIfApplicable(chats[id], text);
  if (bot) {
    const replyText = typeof bot === 'string' ? bot : (bot[messageLang] || bot.en);
    const botMsg = { id: makeId(), from: 'bot', text: replyText, createdAt: Date.now() };
    chats[id].messages.push(botMsg);
    broadcast({ type: 'update', chat: chats[id] });
    return res.json({ chatId: id, messages: chats[id].messages });
  }

  // Not confident -> escalate to agent
  chats[id].status = 'pending';
  broadcast({ type: 'update', chat: chats[id] });

  // send a canned bilingual reply to user telling them we're connecting
  const pendingTemplates = {
    en: 'I could not automatically resolve that. Would you like to talk to an agent? Type "agent" to request handoff.',
    ar: 'لم أتمكن من حل ذلك تلقائياً. هل تريد التحدث مع موظف؟ اكتب "agent" لطلب تحويل.'
  };
  const pendingMsg = { id: makeId(), from: 'bot', text: pendingTemplates[messageLang] || pendingTemplates.en, createdAt: Date.now() };
  chats[id].messages.push(pendingMsg);
  broadcast({ type: 'update', chat: chats[id] });
  res.json({ chatId: id, messages: chats[id].messages });
});

app.get('/api/chats', (req, res) => {
  res.json(Object.values(chats));
});

app.get('/api/chats/:id', (req, res) => {
  const c = chats[req.params.id];
  if (!c) return res.status(404).json({ error: 'not found' });
  res.json(c);
});

// Agent sends message to chat
app.post('/api/chats/:id/agent', (req, res) => {
  const { text } = req.body;
  const chat = chats[req.params.id];
  if (!chat) return res.status(404).json({ error: 'not found' });
  const msg = { id: makeId(), from: 'agent', text, createdAt: Date.now() };
  chat.messages.push(msg);
  // mark open
  chat.status = 'open';
  broadcast({ type: 'update', chat });
  res.json(chat);
});

// WebSocket simple ping for clients to receive updates
wss.on('connection', (ws) => {
  // send initial state
  ws.send(JSON.stringify({ type: 'init', chats: Object.values(chats) }));
  ws.on('message', (raw) => {
    try {
      const data = JSON.parse(raw);
      // allow client to request creating a chat by sending {type:'create', lang, page}
      if (data.type === 'create') {
        const id = makeId();
        chats[id] = { id, status: 'open', lang: data.lang || 'en', page: data.page || '/', messages: [], createdAt: Date.now() };
        broadcast({ type: 'update', chat: chats[id] });
      }
    } catch (e) { /* ignore */ }
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log('Local chat server running on port', PORT));
