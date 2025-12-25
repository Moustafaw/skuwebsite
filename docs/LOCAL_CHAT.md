# Local Chat & Agent Dashboard (No external services)

This doc shows how to run a fully local chat system (no external signup) that includes a simple rule-based bot and an Agent Dashboard for handoff.

## What I implemented
- A small Node server in `server/index.js` (Express + WebSocket) that stores chats in memory.
- Endpoints:
  - `POST /api/message` — create/append user message. Server replies automatically if rule-based bot matches; otherwise marks chat `pending` and asks if user wants an agent.
  - `GET /api/chats` — list chats for agents.
  - `POST /api/chats/:id/agent` — agent sends message to chat.
  - WebSocket on the same port broadcasts `init` and `update` messages to connected clients.
- Frontend updates:
  - `LiveChat` tries to open local chat on `http://localhost:4000` and uses WebSocket at `ws://localhost:4000` if available.
  - `AgentDashboard` component accessible at `/agent` (open `http://localhost:3000/agent`) to see chats and reply.

## Run locally (dev)
1. Install server deps:
```
npm install
```
2. Run the local server:
```
npm run server
```
3. Run the frontend (in another terminal):
```
npm run dev
```
4. Open `http://localhost:3000` to use site. Agent Dashboard: `http://localhost:3000/agent`.

## Share with your team (using ngrok)
- Start ngrok targeting the server port so agents can access it too (or you can share the frontend URL):
```
ngrok http 3000
```
- Share the https URL with team. If you want the agent dashboard to be private, use ngrok auth: `ngrok http 3000 -auth="user:pass"` and share credentials.

## Notes
- Data is in-memory; restarting `server/index.js` clears chats. For persistent storage, we can add a small file-based DB or use SQLite/Firestore.
- Bot is rule-based; we can later plug an LLM for better replies.

---
If you want, I can:
- Add a very small persistent JSON file to save chats locally.
- Add basic auth for `/agent` route.
- Add a small UI in `/agent` to mark tickets closed and export transcripts.
