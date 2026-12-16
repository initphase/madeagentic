# MadeAgentic AI Receptionist — Framer Plugin

Official Framer plugin for [MadeAgentic](https://madeagentic.com). Builds a zero-login live preview from your public site (`?ref=framer`) and installs the MadeAgentic widget script into Framer Custom Code (`bodyEnd`) using `framer.setCustomCode()`.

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
