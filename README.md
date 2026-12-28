# MadeAgentic

Public developer tools, MCP server documentation, agent skills, and official marketplace plugins (WordPress, Framer, Webflow) for [MadeAgentic](https://madeagentic.com), the AI receptionist for websites and phone.

MadeAgentic answers visitors 24/7 from your own pages in voice and text across 10 languages, asks qualifying questions, books directly into Cal.com, Calendly, Outlook Calendar, or Microsoft Bookings inside the chat, and sends your team a summary of each conversation. On Core ($99 per agent per month, 200 phone minutes/month) and Plus ($249 per agent per month, 500 phone minutes/month, contextual warm transfer to one team number), the same agent answers inbound phone calls on a local US, Canadian, or UK number and books into connected calendars aloud.

## Repository Layout

| Path | What it is | License |
|---|---|---|
| [`mcp/`](mcp/README.md) | Remote Streamable HTTP MCP server (`https://mcp.madeagentic.com/mcp`) and `server.json` manifest | MIT |
| [`skills/`](skills/website-chatbot/SKILL.md) | Coding agent skills (`npx skills add initphase/madeagentic --skill website-chatbot`) | MIT |
| [`wordpress-plugin/`](wordpress-plugin/README.md) | Official [MadeAgentic AI Receptionist](https://wordpress.org/plugins/madeagentic-ai-receptionist/) WordPress plugin (`v1.2.2` zero-login preview + claim loop) | GPLv2 or later |
| [`framer-plugin/`](framer-plugin/README.md) | Framer Marketplace plugin (`framer.setCustomCode`, `?ref=framer`) | MIT |
| [`webflow-app/`](webflow-app/README.md) | Webflow Designer Extension + Custom Code API v2 app (`?ref=webflow`) | MIT |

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

See [`mcp/README.md`](mcp/README.md) for authenticated tenant tools and discovery (`https://madeagentic.com/.well-known/mcp/server-card.json`).

### 2. Agent Skill (`website-chatbot`)

Install for Claude Code, Cursor, Codex, or OpenCode:

```bash
npx skills add initphase/madeagentic --skill website-chatbot
```

The same skill is also published at [`https://madeagentic.com/.well-known/agent-skills/index.json`](https://madeagentic.com/.well-known/agent-skills/index.json).

### 3. Official WordPress, Framer & Webflow Plugins

- **WordPress** (one-click zero-login preview + claim in Settings > AI Receptionist, or WP-CLI):

```bash
wp plugin install madeagentic-ai-receptionist --activate
wp option update madeagentic_ai_receptionist_agent_id "ag_REPLACE_WITH_PUBLIC_ID"
```

- **Framer** ([`framer-plugin/`](framer-plugin/README.md)): builds a zero-login live preview (`?ref=framer`) and installs the widget at `bodyEnd` via `framer.setCustomCode()`.
- **Webflow** ([`webflow-app/`](webflow-app/README.md)): builds a zero-login live preview (`?ref=webflow`) and installs/cleans up via Webflow's Custom Code API v2.

## Plans & Links

- Every new agent starts with **30 days of Core free** on the website, no card required.
- After 30 days, it stays on **Free** (up to 10 website chats/month with MadeAgentic link under the widget, no phone).
- **Core**, the paid plan (**$99 per agent per month**): 100 real website chats/month (link removable), 1 US, Canadian, or UK local phone number, and 200 phone minutes/month (booking and callback).
- **Plus ($249 per agent per month):** 250 real website chats/month, 500 phone minutes/month, contextual warm transfer to one team number, webhooks, and live APIs.
- Phone calls do not send SMS/text messages, take voicemail, or make outbound calls. Warm transfer is Plus only, not Core.
- 60-second demo: [madeagentic.com/watch](https://madeagentic.com/watch)
- Pricing: [madeagentic.com/pricing](https://madeagentic.com/pricing)
- Data processing terms: [madeagentic.com/legal/dpa](https://madeagentic.com/legal/dpa)
- `llms.txt`: [madeagentic.com/llms.txt](https://madeagentic.com/llms.txt)
