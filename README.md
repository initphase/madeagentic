# MadeAgentic

Public developer tools, MCP server documentation, agent skills, and the official WordPress plugin for [MadeAgentic](https://madeagentic.com), the AI receptionist for websites and phone.

MadeAgentic answers visitors 24/7 from your own pages in voice and text across 10 languages, asks qualifying questions, books directly into Cal.com, Calendly, or Microsoft Bookings inside the chat, and emails your team a summary of each conversation. On Core, the paid plan, the same agent answers phone calls on a local US, Canadian, or UK number (200 phone minutes a month) and can book into connected calendars aloud.

## Repository Layout

| Path | What it is | License |
|---|---|---|
| [`mcp/`](mcp/README.md) | Remote Streamable HTTP MCP server (`https://mcp.madeagentic.com/mcp`) and `server.json` manifest | MIT |
| [`skills/`](skills/website-chatbot/SKILL.md) | Coding agent skills (`npx skills add initphase/madeagentic --skill website-chatbot`) | MIT |
| [`wordpress-plugin/`](wordpress-plugin/README.md) | Official [MadeAgentic AI Receptionist](https://wordpress.org/plugins/madeagentic-ai-receptionist/) WordPress plugin | GPLv2 or later |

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

### 3. Official WordPress Plugin

Install from [WordPress.org](https://wordpress.org/plugins/madeagentic-ai-receptionist/) or via WP-CLI:

```bash
wp plugin install madeagentic-ai-receptionist --activate
wp option update madeagentic_ai_receptionist_agent_id "ag_REPLACE_WITH_PUBLIC_ID"
```

## Plans & Links

- Every new agent starts with **30 days of Core free** on the website, no card required.
- After 30 days, it stays on **Free** (up to 10 website chats a month, MadeAgentic link under the widget, no phone).
- **Core**, the paid plan, is **$99 per agent per month** with no website chat limit (subject to fair use), the option to switch off the MadeAgentic link, and one local US, Canadian, or UK phone number with 200 phone minutes a month (no call transfers, texts, or voicemail on calls).
- 60-second demo: [madeagentic.com/watch](https://madeagentic.com/watch)
- Pricing: [madeagentic.com/pricing](https://madeagentic.com/pricing)
- Data processing terms: [madeagentic.com/legal/dpa](https://madeagentic.com/legal/dpa)
- `llms.txt`: [madeagentic.com/llms.txt](https://madeagentic.com/llms.txt)
