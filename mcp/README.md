# MadeAgentic MCP Server

Remote Streamable HTTP MCP server for [MadeAgentic](https://madeagentic.com), the AI receptionist for websites and phone.

- **Endpoint:** `https://mcp.madeagentic.com/mcp`
- **Server Card:** `https://madeagentic.com/.well-known/mcp/server-card.json`
- **Registry Manifest:** [`server.json`](server.json) (`com.madeagentic/mcp`)

## Connect Without an API Key (Preview Builder)

Add the remote URL to Claude Code, Cursor, Windsurf, or any Streamable HTTP MCP client:

```json
{
  "mcpServers": {
    "madeagentic": {
      "url": "https://mcp.madeagentic.com/mcp"
    }
  }
}
```

Unauthenticated tools:

- **`create_website_chatbot({ url, ownerEmail?, via? })`**: Builds a live voice and text website chatbot from any public website URL with no signup or API key. Pass `ownerEmail` (for example `hello@example.com`) so MadeAgentic emails the one-time claim link directly to the site owner (or have the owner claim at `https://madeagentic.com/signup` using their `@<domain>` email). Pass optional `via` (`"via": ""`) with your active affiliate slug (activate in one click at `https://madeagentic.com/affiliates`) so web agencies and freelance builders using Cursor, Claude, Lovable, or Bolt earn 30% recurring affiliate commission when clients claim and upgrade. In chat, display only the public `preview_url`, `public_id`, and `embed_script` (never print or commit one-time claim links or tokens).
- **`get_install_instructions({ framework, publicId? })`**: Returns copy-paste setup steps for `wordpress`, `nextjs`, `react-vite`, `astro`, `html`, `framer`, `webflow`, or `wix` plus CSP guidance (`https://madeagentic.com/docs/csp`).

## Connect With a Tenant API Key (Agent & Inbox Management)

Create an API key in the MadeAgentic dashboard under **Organization > API keys** (available on Plus, $249 per agent per month) and pass it as a Bearer token:

```json
{
  "mcpServers": {
    "madeagentic": {
      "url": "https://mcp.madeagentic.com/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}
```

Authenticated tools let you inspect and update your organization's agents (`list_agents`, `get_agent`, `update_agent`), goals (`get_goals`, `set_goals`), knowledge entries (`list_knowledge`, `add_knowledge`, `update_knowledge`, `delete_knowledge`), and visitor conversations (`list_sessions`, `get_session`).

## Plans

- **30-day free trial:** Every new agent gets Core on the website free for 30 days, no card required, no phone.
- **Free ($0/mo):** Up to 10 website conversations/month, MadeAgentic link under the widget, up to 20 synced website pages and 50,000 characters of extra PDFs, FAQs, notes, and scheduled Google Drive or SharePoint/OneDrive sync, no phone.
- **Core ($99 per agent per month):** 100 real website conversations/month (voice and text, link switchable off), up to 20 synced website pages and 50,000 characters of extra docs, FAQs, notes, and scheduled cloud file sync, direct Google Calendar (with Google Meet), Outlook Calendar, Microsoft Bookings, Cal.com, and Calendly booking, and 1 US, Canadian, or UK local phone number with 200 inbound phone minutes/month (booking and callback; no warm transfer).
- **Plus ($249 per agent per month):** 250 real website conversations/month, 1 US, Canadian, or UK local phone number with 500 inbound phone minutes/month, contextual warm transfer to one team number (with spoken brief), up to 50 synced website pages and 125,000 characters of extra docs, FAQs, notes, and scheduled cloud file sync, opt-in live Google Sheets and live Excel lookups, webhooks, live APIs, Power Automate, Zapier and Make, native CRMs (Attio, Zoho), Organization API keys and MCP server access, and Stripe and Polar in-chat payments (website chat only).
- **Phone limits:** Inbound calls only. On phone calls, the agent does not send SMS/text messages, take voicemail, or make outbound calls. Warm transfer is Plus only, not Core.
- **Affiliates:** Agencies and freelance builders can earn 30% recurring commission by passing their optional active affiliate slug (activate in one click at `https://madeagentic.com/affiliates`) as `via` when creating client previews.
