# MadeAgentic AI Receptionist Widget (Framer Code Component)

Self-contained Framer Code Component for the Framer Marketplace **Chatbot Components** shelf. Loads `https://cdn.madeagentic.com/widget.js` on published Framer sites and renders a lightweight static preview card inside the Framer Canvas so no external scripts run while editing.

## Add to a Framer Project

1. Open your Framer project and go to **Assets > Code > New File**.
2. Name the file `MadeAgenticWidget.tsx` and paste the contents of `MadeAgenticWidget.tsx`.
3. Drag **MadeAgenticWidget** onto your shared footer or page layout.
4. Set **Agent ID** in the right-hand Properties panel (starts with `ag_` followed by 32 hex characters). Create one with no login using the MadeAgentic Framer plugin or at `https://madeagentic.com/generate?ref=framer`.
5. Publish your Framer site.

## Property Controls

| Prop | Type | Default | Description |
|---|---|---|---|
| `agentId` | String | `""` | Public MadeAgentic Agent ID (`ag_` + 32 hex characters). |
| `position` | Enum | `"bottom-right"` | Canvas preview alignment and `data-position` attribute (`bottom-right` or `bottom-left`). |
| `launcherShape` | Enum | `"default"` | Optional launcher override (`default` keeps your Dashboard setting, or `bubble`, `pill`, `smart`). |

Note: `cdn.madeagentic.com/widget.js` reads `data-agent-id`, `data-api-base-url`, and optional `data-launcher-shape`. `data-position` is included for future widget-side support; set your live launcher corner inside the MadeAgentic dashboard under **Website**.

## External Services

- Widget script: `https://cdn.madeagentic.com/widget.js`
- Chat and voice API: `https://core.madeagentic.com`
- Privacy Policy: `https://madeagentic.com/legal/privacy`
- Terms: `https://madeagentic.com/legal/terms`

## Plans

- **30-day free trial:** Core on the website free, no card, no phone.
- **Free ($0/mo):** up to 10 website conversations/month, MadeAgentic link under the widget, up to 20 synced website pages and 50,000 characters of extra PDFs, FAQs, notes, and scheduled Google Drive or SharePoint/OneDrive sync. No phone.
- **Core ($99 per agent per month):** 100 real website conversations/month (MadeAgentic link switchable off), 1 US, Canadian, or UK local phone number, and 200 inbound phone minutes/month (booking and callback; no warm transfer).
- **Plus ($249 per agent per month):** 250 real website conversations/month, 500 inbound phone minutes/month, contextual warm transfer to one team number, up to 50 synced website pages and 125,000 characters, opt-in live Google Sheets and live Excel lookups, webhooks, live APIs, Power Automate, Zapier and Make, Organization API keys and MCP access, and Stripe and Polar in-chat payments (website chat only).
- Phone calls are inbound-only: no SMS/text messages, no voicemail, and no outbound calls.

## Marketplace Listing (Chatbot Components Shelf)

- **Category:** `Chatbot Components`
- **Title:** `MadeAgentic AI Receptionist Widget`
- **Tagline:** `Drop-in voice and text AI receptionist that qualifies leads and books Google Calendar, Outlook, Microsoft Bookings, Cal.com, or Calendly.`
