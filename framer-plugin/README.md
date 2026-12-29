# MadeAgentic AI Receptionist & Chatbot: Framer Plugin

Official Framer plugin for [MadeAgentic](https://madeagentic.com), the AI receptionist and website chatbot for websites and phone. Builds a zero-login live preview from your public site (`?ref=framer`) and installs the MadeAgentic widget script into Framer Custom Code (`bodyEnd`) using `framer.setCustomCode()`.

## Local Development

```bash
npm install
npm run dev
```

## Build & Pack for Framer Marketplace

```bash
npm run build
npm run pack
```

1. Open Framer Creator Dashboard (`admin@initphase.com`; note Framer requires the creator profile/account to be at least 7 days old to publish a new plugin).
2. Upload `madeagentic-framer-plugin.zip` (clean, unminified source + built `dist/`).
3. Verify external service disclosures (`cdn.madeagentic.com`, `core.madeagentic.com`, `madeagentic.com/legal/privacy`, `madeagentic.com/legal/terms`).

## Marketplace Listing Copy

- **Title:** `MadeAgentic AI Receptionist & Chatbot`
- **Tagline:** `AI receptionist and website chatbot that answers 24/7, qualifies leads, and books calls directly on your Framer site.`
- **Description:** `Add a live AI receptionist and website chatbot to your Framer site in minutes. MadeAgentic reads your published pages, answers visitors in text and voice across 10 languages, asks qualifying questions, books directly into Google Calendar (with Google Meet), Outlook Calendar, Microsoft Bookings, Cal.com, or Calendly, and emails your team a summary after every conversation.`

## Framer Code Component (`Chatbot Components` Shelf)

See [`framer-component/README.md`](framer-component/README.md) for the standalone `MadeAgenticWidget.tsx` Framer Code Component ready to publish in Framer's **Chatbot Components** category alongside this plugin.
