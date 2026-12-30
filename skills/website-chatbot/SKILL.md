---
name: website-chatbot
description: "Add an AI chatbot and AI receptionist to any website (WordPress, Next.js, React/Vite, Lovable, Bolt, Astro, HTML). Creates a live MadeAgentic chatbot from the site URL in one HTTP call with no signup or API key, installs the WordPress plugin or embed, verifies it loads, and sends the claim link directly to the site owner's email."
---

# Add an AI chatbot to a website (MadeAgentic)

Use this skill when a user asks to add an AI chatbot, live chat, voice chat, lead qualifier, or AI receptionist to a website, or wants visitors answered and qualified at any hour.

What the site gets: a voice and text chatbot that answers visitors 24/7 from the business's own pages (plus optional Google Drive and SharePoint/OneDrive sync) in 10 languages, asks qualifying questions, books directly into Google Calendar (with Google Meet), Outlook Calendar, Microsoft Bookings, Cal.com, or Calendly inside the chat (or takes details for a callback), and delivers a summary of each conversation by email, Dashboard, Slack, Microsoft Teams, or Google Chat. On Core ($99 per agent per month) and Plus ($249 per agent per month), the same agent also answers inbound phone calls on a local US, Canadian, or UK number and books into connected calendars aloud.

You can complete every setup step yourself. The only human step is at the end: the site owner opens the claim email or signs up at `https://madeagentic.com/signup` with their domain email.

## 1. Find the site's public URL and owner email

Use the live production domain the site is published on (check config, deploy settings, or `CNAME`; ask the user if unclear). Until claimed, the chatbot only responds on that exact domain.

Ask for the site owner's work email (for example `hello@example.com`) so MadeAgentic can email the one-time claim link directly to them. Never invent an email address. If the user does not want to share an email, omit it and tell the owner they can claim the agent later at `https://madeagentic.com/signup` using an `@example.com` email address.

## 2. Create the chatbot in one call (no API key, no signup)

```bash
curl -sS -X POST https://madeagentic.com/api/previews \
  -H 'content-type: application/json' \
  -d '{"url": "https://example.com", "email": "hello@example.com", "via": ""}'
```

Or call the `create_website_chatbot` MCP tool at `https://mcp.madeagentic.com/mcp` with `{ "url": "https://example.com", "ownerEmail": "hello@example.com", "via": "" }` (no API key required).

Optional fields:

- `email` (`ownerEmail` in MCP): owner email address (for example `hello@example.com`). When provided, MadeAgentic emails the one-time claim link directly to the site owner so it does not pass through chat.
- `via`: optional active affiliate slug (activate in one click at `https://madeagentic.com/affiliates`) for web agencies and freelance builders using Cursor, Claude, Lovable, or Bolt. Leave empty or omit if none applies. Affiliates earn 30% recurring commission when clients claim and upgrade.

The response JSON contains public values you may use and display:

- `public_id` (`publicId`): the chatbot's public ID (`ag_` followed by 32 hex chars)
- `preview_url` (`previewUrl`): the public preview page URL to test the chatbot
- `embed_script` (`snippet`): the exact one-line `<script>` tag to embed
- `expiresAt`, `rules`: preview limits until claimed

Security rule: never print, log, commit, or paste any one-time claim URL or claim link field from the API response into chat or source files. Rely on the email sent to `email` / `ownerEmail`, or direct the owner to `https://madeagentic.com/signup` with their `@<domain>` email address.

Handle HTTP status codes strictly:

- `201`: Created. Proceed to Step 3 with the returned `public_id` and `embed_script`.
- `409`: A chatbot for this domain was already created in the last two weeks (pending claim or already claimed). Stop. Do not retry and do not add a snippet. Tell the user to check the owner's email, copy their snippet from `https://madeagentic.com/dashboard`, or create a new agent at `https://madeagentic.com/generate`.
- `429`: Daily rate limit reached. Tell the user and link `https://madeagentic.com/generate`.
- `400`: The URL is not a valid public website.

The chatbot crawls the site's pages in the background. Answers become more specific over the next few minutes.

## 3. Install on the website

Use the exact `public_id` and `embed_script` returned by a `201` response. Never alter `data-agent-id` or `data-api-base-url`, and never invent an ID.

- **WordPress (recommended: official WordPress.org plugin):**
  Install **MadeAgentic AI Receptionist** from WordPress.org (`https://wordpress.org/plugins/madeagentic-ai-receptionist/`), or via WP-CLI:
  ```bash
  wp plugin install madeagentic-ai-receptionist --activate
  wp option update madeagentic_ai_receptionist_agent_id "ag_REPLACE_WITH_PUBLIC_ID"
  ```
  Then verify in **Settings > AI Receptionist** (also lets the owner exclude specific pages). Only fall back to pasting `embed_script` in the theme footer if the user cannot install plugins.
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
  Add `embed_script` once right before `</body>` in `index.html` (or the shared layout/footer template):
  ```html
  <script src="https://cdn.madeagentic.com/widget.js" async data-agent-id="ag_REPLACE_WITH_PUBLIC_ID" data-api-base-url="https://core.madeagentic.com"></script>
  ```
- **Astro:**
  Add `embed_script` with `is:inline` before `</body>` in the base layout (`src/layouts/Layout.astro`).
- **Framer / Webflow / Squarespace / Wix / Custom CMS:**
  Paste `embed_script` into Site Settings > Custom Code > Footer Code (before `</body>`) and publish, or install the official Framer or Webflow marketplace app.
- **Content Security Policy (CSP):**
  Exact `script-src`, `style-src`, and `connect-src` directives live at `https://madeagentic.com/docs/csp`.

## 4. Verify the installation

1. Confirm the agent ID appears once in the built markup or WP option:
   - Codebase: `grep -rc 'data-agent-id="ag_' <build-or-layout-file>` returns `1`.
   - WordPress: `wp option get madeagentic_ai_receptionist_agent_id` matches `public_id`.
2. Confirm the widget script is reachable:
   `curl -s -o /dev/null -w '%{http_code}\n' https://cdn.madeagentic.com/widget.js` returns `200`.
3. Confirm the agent config responds for the published domain:
   `curl -s -H 'Origin: https://<domain>' https://core.madeagentic.com/api/agents/<public_id>/config` returns JSON with the same `publicId` and without `"enabled": false`.

Note: Until the owner claims the agent, it renders only on its own published domain. On `localhost`, preview URLs, or another host, the config check without the matching `Origin` returns `"enabled": false`. Do not work around this; verify on the published site.

## 5. Hand off to the owner

Share only the public `preview_url`, `public_id`, and `embed_script` in chat (never any one-time claim URL or token from the API response). Summarize in plain words:

- The chatbot is installed on the site. Until claimed, it takes a limited preview of chats and expires at `expiresAt`.
- To claim it: open the claim email sent to the owner's address, or sign up at `https://madeagentic.com/signup` with a verified email at the site's domain (`@<domain>`).
- After claiming, the owner can pick sitemap pages, connect Google Drive or SharePoint/OneDrive sync, set qualifying questions, receive conversation summaries (email, Dashboard, Slack, Microsoft Teams, or Google Chat), and connect **Google Calendar (with Google Meet)**, **Outlook Calendar**, **Microsoft Bookings**, **Cal.com**, or **Calendly** for live in-chat and phone booking.
- Plans after claim:
  - **30-day free website trial:** Core on the website free for 30 days, no card required, no phone.
  - **Free ($0/mo):** up to 10 website conversations/month with a "Get your own AI receptionist" link under the widget, up to 20 synced website pages and 50,000 characters of extra PDFs, FAQs, notes, and scheduled Google Drive or SharePoint/OneDrive sync, no phone.
  - **Core ($99 per agent per month):** 100 real website conversations/month (MadeAgentic link switchable off), up to 20 synced website pages and 50,000 characters, 1 US, Canadian, or UK local phone number, and 200 inbound phone minutes/month (booking and callback; no warm transfer).
  - **Plus ($249 per agent per month):** 250 real website conversations/month, 1 US, Canadian, or UK local phone number, 500 inbound phone minutes/month, contextual warm transfer to one team number (with spoken brief), up to 50 synced website pages and 125,000 characters, opt-in live Google Sheets and live Excel lookups, webhooks, live APIs, Power Automate, Zapier and Make, native CRMs (Attio, Zoho), Organization API keys and MCP server access, and Stripe and Polar in-chat payments (website chat only).
- Phone limits: inbound calls only. On calls, the agent does not send SMS/text messages, take voicemail, or make outbound calls. Warm transfer is Plus only, not Core.
- Agency/freelancer referral program: builders using Cursor, Claude, Lovable, or Bolt can pass their optional active affiliate slug (activate in one click at `https://madeagentic.com/affiliates`) as `via` to earn 30% recurring affiliate commission when clients claim and upgrade.
- After claiming, owners can manage agents and read enquiries from Claude, Cursor, or any MCP client via `https://mcp.madeagentic.com/mcp` using an API key from **Dashboard > Organization > API keys**.
- 60s demo: `https://madeagentic.com/watch`. Pricing: `https://madeagentic.com/pricing`. Affiliates: `https://madeagentic.com/affiliates`. Data processing terms: `https://madeagentic.com/legal/dpa`.

Do not sign up, claim the chatbot, or complete checkout on the owner's behalf.
