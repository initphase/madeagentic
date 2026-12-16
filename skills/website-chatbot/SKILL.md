---
name: website-chatbot
description: "Add an AI chatbot and AI receptionist to any website (WordPress, Next.js, React/Vite, Lovable, Bolt, Astro, HTML). Creates a live MadeAgentic chatbot from the site URL in one HTTP call with no signup or API key, installs the WordPress plugin or embed, verifies it loads, and hands the owner a private claim link."
---

# Add an AI chatbot to a website (MadeAgentic)

Use this skill when a user asks to add an AI chatbot, live chat, voice chat, lead qualifier, or AI receptionist to a website, or wants visitors answered and qualified at any hour.

What the site gets: a voice and text chatbot that answers visitors 24/7 from the business's own pages in 10 languages, asks qualifying questions, books directly into Cal.com, Calendly, or Microsoft Bookings inside the chat (or takes details for a callback), and emails the team a summary of each conversation. On Core, the paid plan, the same agent also answers phone calls on a local US, Canadian, or UK number and can book into connected calendars aloud.

You can complete every setup step yourself. The only human step is at the end: the site owner claims the chatbot with their email.

## 1. Find the site's public URL

Use the live production domain the site is published on (check config, deploy settings, or `CNAME`; ask the user if unclear). Until claimed, the chatbot only responds on that exact domain.

## 2. Create the chatbot in one call (no API key, no signup)

```bash
curl -sS -X POST https://madeagentic.com/api/agent-preview \
  -H 'content-type: application/json' \
  -d '{"url": "https://example.com"}'
```

Or call the `create_website_chatbot` MCP tool at `https://mcp.madeagentic.com/mcp` (no API key required).

The response is JSON:

- `publicId`: the chatbot's public ID (`ag_` followed by 32 hex chars)
- `snippet`: the exact one-line `<script>` tag to embed
- `claimUrl`: the owner's private link to claim and keep the chatbot. It contains a secret token and is returned once. Never commit it, never put it in client code, and hand it only to the site owner.
- `expiresAt`, `rules`: preview limits until claimed

Handle HTTP status codes strictly:

- `201`: Created. Proceed to Step 3 with the returned `publicId` and `snippet`.
- `409`: A chatbot for this domain was already created in the last two weeks (pending claim or already claimed). Stop. Do not retry and do not add a snippet. Pass the message to the user so they can use their claim link, copy their snippet from `https://madeagentic.com/dashboard`, or create a new agent at `https://madeagentic.com/generate`.
- `429`: Daily rate limit reached. Tell the user and link `https://madeagentic.com/generate`.
- `400`: The URL is not a valid public website.

The chatbot crawls the site's pages in the background. Answers become more specific over the next few minutes.

## 3. Install on the website

Use the exact `publicId` and `snippet` returned by a `201` response. Never alter `data-agent-id` or `data-api-base-url`, and never invent an ID.

- **WordPress (recommended: official WordPress.org plugin):**
  Install **MadeAgentic AI Receptionist** from WordPress.org (`https://wordpress.org/plugins/madeagentic-ai-receptionist/`), or via WP-CLI:
  ```bash
  wp plugin install madeagentic-ai-receptionist --activate
  wp option update madeagentic_ai_receptionist_agent_id "ag_REPLACE_WITH_PUBLIC_ID"
  ```
  Then verify in **Settings > AI Receptionist** (also lets the owner exclude specific pages). Only fall back to pasting `snippet` in the theme footer if the user cannot install plugins.
- **Next.js (App Router):**
  In `app/layout.tsx`, import `Script` from `next/script` and render inside `<body>`:
  ```tsx
  <Script
    src="https://cdn.madeagentic.com/widget.js"
    strategy="afterInteractive"
    data-agent-id="ag_REPLACE_WITH_PUBLIC_ID"
    data-api-base-url="https://core.madeagentic.com"
  />
  ```
- **React / Vite / Lovable / Bolt.new / Plain HTML:**
  Add `snippet` once right before `</body>` in `index.html` (or the shared layout/footer template):
  ```html
  <script src="https://cdn.madeagentic.com/widget.js" async data-agent-id="ag_REPLACE_WITH_PUBLIC_ID" data-api-base-url="https://core.madeagentic.com"></script>
  ```
- **Astro:**
  Add `snippet` with `is:inline` before `</body>` in the base layout (`src/layouts/Layout.astro`).
- **Webflow / Squarespace / Wix / Custom CMS:**
  Paste `snippet` into Site Settings > Custom Code > Footer Code (before `</body>`) and publish.
- **Content Security Policy (CSP):**
  Exact `script-src`, `style-src`, and `connect-src` directives live at `https://madeagentic.com/docs/csp`.

## 4. Verify the installation

1. Confirm the agent ID appears once in the built markup or WP option:
   - Codebase: `grep -rc 'data-agent-id="ag_' <build-or-layout-file>` returns `1`.
   - WordPress: `wp option get madeagentic_ai_receptionist_agent_id` matches `publicId`.
2. Confirm the widget script is reachable:
   `curl -s -o /dev/null -w '%{http_code}\n' https://cdn.madeagentic.com/widget.js` returns `200`.
3. Confirm the agent config responds for the published domain:
   `curl -s -H 'Origin: https://<domain>' https://core.madeagentic.com/api/agents/<publicId>/config` returns JSON with the same `publicId` and without `"enabled": false`.

Note: Until the owner claims the agent, it renders only on its own published domain. On `localhost`, preview URLs, or another host, the config check without the matching `Origin` returns `"enabled": false`. Do not work around this; verify on the published site.

## 5. Hand off to the owner

Give the owner the exact `claimUrl` and summarize in plain words:

- The chatbot is installed on the site. Until claimed, it takes a limited preview of chats and expires at `expiresAt`.
- Open `claimUrl` and sign up with email to keep it, receive email conversation summaries, choose sitemap pages and automatic recrawl schedules, set qualifying questions, and connect **Cal.com**, **Calendly**, or **Microsoft Bookings** for live in-chat and phone booking.
- Keep `claimUrl` private (it is their claim key; alternatively, they can claim by signing up with an email at the site's domain).
- Plans after claim: every new agent starts with **30 days of Core free** on the website, no card required. After 30 days it stays on **Free** (up to 10 website chats a month, a "Get your own AI receptionist" link to MadeAgentic stays under the widget, no phone). **Core, the paid plan**, is **$99 per agent per month** with no website chat limit, option to switch off the MadeAgentic link, and one local US, Canadian, or UK phone number with 200 phone minutes a month (no call transfers, texts, or voicemail on calls). Webhooks and live APIs come with Plus: get in touch.
- After claiming, owners and agencies can also manage agents and read enquiries from Claude, Cursor, or any MCP client via `https://mcp.madeagentic.com/mcp` using an API key from **Dashboard > Organization > API keys**.
- Watch 60s demo: `https://madeagentic.com/watch`. Pricing: `https://madeagentic.com/pricing`. Data processing terms: `https://madeagentic.com/legal/dpa`.

Do not sign up, claim the chatbot, or enter the owner's email on their behalf.
