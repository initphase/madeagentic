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

- **`create_website_chatbot({ url })`**: Builds a live voice and text website chatbot from any public website URL with no signup or API key. Returns `publicId`, the `<script>` embed snippet, the WordPress CLI install command, a Next.js `<Script>` snippet, and a private one-time `claimUrl` for the site owner.
- **`get_install_instructions({ framework, publicId? })`**: Returns copy-paste setup steps for `wordpress`, `nextjs`, `react-vite`, `astro`, `html`, or `webflow` plus CSP guidance (`https://madeagentic.com/docs/csp`).

## Connect With a Tenant API Key (Agent & Inbox Management)

Create an API key in the MadeAgentic dashboard under **Organization > API keys** and pass it as a Bearer token:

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

New agents include 30 days of Core on the website free with no card, then stay on Free (up to 10 website chats a month, MadeAgentic link under the widget, no phone) or Core ($99 per agent per month with no website chat limit, option to switch off the MadeAgentic link, direct Cal.com, Calendly, and Microsoft Bookings booking, and one US, Canadian, or UK phone number with 200 phone minutes a month).
