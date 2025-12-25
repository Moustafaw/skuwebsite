# Crisp Integration & Local Handoff (Quick Setup)

This doc explains how to enable Crisp chat for local testing and how to configure handoff to Slack (or email) so agents get notified.

## 1) Create a Crisp account
- Go to https://crisp.chat and sign up for a free workspace.
- In the Crisp dashboard, go to **Settings → Website Settings** and copy your `Website ID` (looks like `abcd-1234-efgh-5678`).

## 2) Enable widget locally
- Open `index.html` and replace the placeholder `YOUR_CRISP_WEBSITE_ID` with the real Website ID (or set `window.CRISP_WEBSITE_ID` before the script runs).

Example:
```html
<script>
  window.CRISP_WEBSITE_ID = 'abcd-1234-efgh-5678';
</script>
```

- Start your local server (`npm run dev` or `npm run preview`) and open the site. The Crisp widget should load and the chat icon will appear.

## 3) Handoff to human (Slack / Notifications)
- In Crisp dashboard go to **Settings → Integrations**.
- For Slack: follow the Slack integration steps (connect your Slack workspace, choose a channel). Crisp will send notifications or allow agents to reply from Slack depending on options.
- Alternatively, use Crisp's webhooks or email notifications if you prefer.

## 4) Testing via ngrok (share with team)
- Start your local app on port 3000 (or preview port). Then run:
```
ngrok http 3000
```
- Share the generated `https://...ngrok.io` URL with the team. Crisp widget will work over the tunnel.
- Note: ngrok links are public — use `ngrok http 3000 -auth "user:pass"` or invite team members securely.

## 5) Optional: Bot flows and auto-handoff
- In Crisp dashboard, create a bot or auto-responder (e.g., use Crispbot or Automations).
- Add a step in the flow: if user writes "I want to speak to an agent" or intent confidence low → transfer to human / send notification to Slack.

## 6) Privacy & archiving
- Decide retention policy for chats in Crisp settings. Inform users in privacy policy if storing personal data.

---
If you want, I can:
- Replace the placeholder with your Crisp Website ID if you provide it, or
- Walk you through configuring Slack integration and setting up ngrok with auth, or
- Implement a simple serverless endpoint for custom handoff (if you want a custom route).
