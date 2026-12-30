# MadeAgentic

Public developer tools, MCP server documentation, agent skills, and official marketplace plugins (WordPress, Framer, Webflow) for [MadeAgentic](https://madeagentic.com), the AI receptionist for websites and phone.

MadeAgentic answers visitors 24/7 from your own pages (plus optional Google Drive and SharePoint/OneDrive sync) in voice and text across 10 languages, asks qualifying questions, books directly into Google Calendar (with Google Meet), Outlook Calendar, Microsoft Bookings, Cal.com, or Calendly inside the chat, and sends your team a summary of each conversation. On Core ($99 per agent per month, 200 inbound phone minutes/month) and Plus ($249 per agent per month, 500 inbound phone minutes/month, contextual warm transfer to one team number), the same agent answers inbound phone calls on a local US, Canadian, or UK number and books into connected calendars aloud.

## Repository Layout

| Path | What it is | License |
|---|---|---|
| [`mcp/`](mcp/README.md) | Remote Streamable HTTP MCP server (`https://mcp.madeagentic.com/mcp`) and `server.json` manifest | MIT |
| [`skills/`](skills/website-chatbot/SKILL.md) | Coding agent skills (`npx skills add initphase/madeagentic --skill website-chatbot`) | MIT |
| [`wordpress-plugin/`](wordpress-plugin/README.md) | Official [MadeAgentic AI Receptionist](https://wordpress.org/plugins/madeagentic-ai-receptionist/) WordPress plugin (`v1.3.0`, activation redirect, admin notices, Playground blueprint) | GPLv2 or later |
| [`framer-plugin/`](framer-plugin/README.md) | Framer Marketplace plugin (`framer.setCustomCode`, `?ref=framer`) plus standalone [`framer-component/`](framer-plugin/framer-component/README.md) Code Component | MIT |
| [`webflow-app/`](webflow-app/README.md) | Webflow Designer Extension + Custom Code API v2 app (`?ref=webflow`, auto-install on preview creation) | MIT |

## Quick Start

### 1. Remote MCP Server (Claude, Cursor, Codex, OpenCode)

Connect without an API key to run `create_website_chatbot` and `get_install_instructions`:

```json
{
  "mcpServers": {
    "madeagentic": {
      "url": "https://mcp.madeagentic.com/mcp"
    }
  }
}
```

Pass `ownerEmail` to email the one-time claim link directly to the site owner, and optional `via` with your active affiliate slug (activate in one click at https://madeagentic.com/affiliates) to earn 30% recurring commission. See [`mcp/README.md`](mcp/README.md) for authenticated tenant tools and discovery (`https://madeagentic.com/.well-known/mcp/server-card.json`).

### 2. Agent Skill (`website-chatbot`)

Install for Claude Code, Cursor, Codex, or OpenCode:

```bash
npx skills add initphase/madeagentic --skill website-chatbot
```

The same skill is also published at [`https://madeagentic.com/.well-known/agent-skills/index.json`](https://madeagentic.com/.well-known/agent-skills/index.json).

### 3. Official WordPress, Framer & Webflow Plugins

- **WordPress** (redirects straight to **Settings > AI Receptionist** on single-plugin activation for 1-click zero-login preview + claim, or install via WP-CLI):

```bash
wp plugin install madeagentic-ai-receptionist --activate
wp option update madeagentic_ai_receptionist_agent_id "ag_REPLACE_WITH_PUBLIC_ID"
```

- **Framer** ([`framer-plugin/`](framer-plugin/README.md)): builds a zero-login live preview (`?ref=framer`, optional work email) and installs the widget at `bodyEnd` via `framer.setCustomCode()`. Standalone Code Component for Framer's **Chatbot Components** shelf lives in [`framer-plugin/framer-component/`](framer-plugin/framer-component/README.md).
- **Webflow** ([`webflow-app/`](webflow-app/README.md)): builds a zero-login live preview (`?ref=webflow`), automatically runs `installWidgetOnWebflowSite` when preview creation succeeds, and cleans up via Webflow's Custom Code API v2.

## Plans & Links

- Every new agent starts with **30 days of Core free** on the website, no card required, no phone.
- **Free ($0/mo):** up to 10 website conversations/month with MadeAgentic link under the widget, up to 20 synced website pages and 50,000 characters of extra PDFs, FAQs, notes, and scheduled Google Drive or SharePoint/OneDrive sync, no phone.
- **Core**, the paid plan (**$99 per agent per month**): 100 real website conversations/month (link switchable off), up to 20 synced website pages and 50,000 characters, 1 US, Canadian, or UK local phone number, and 200 inbound phone minutes/month (booking and callback; no warm transfer).
- **Plus ($249 per agent per month):** 250 real website conversations/month, 500 inbound phone minutes/month, contextual warm transfer to one team number (with spoken brief), up to 50 synced website pages and 125,000 characters, opt-in live Google Sheets and live Excel lookups, webhooks, live APIs, Power Automate, Zapier and Make, Organization API keys and MCP server access, and Stripe and Polar in-chat payments (website chat only).
- Phone calls are inbound-only: no SMS/text messages, no voicemail, and no outbound calls. Warm transfer is Plus only, not Core.
- 60-second demo: [madeagentic.com/watch](https://madeagentic.com/watch)
- Pricing: [madeagentic.com/pricing](https://madeagentic.com/pricing)
- Affiliates (30% recurring, activate in one click): [madeagentic.com/affiliates](https://madeagentic.com/affiliates)
- Data processing terms: [madeagentic.com/legal/dpa](https://madeagentic.com/legal/dpa)
- `llms.txt`: [madeagentic.com/llms.txt](https://madeagentic.com/llms.txt)
