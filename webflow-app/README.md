# MadeAgentic AI Receptionist — Webflow App

Official Webflow Designer Extension and Custom Code API v2 package for [MadeAgentic](https://madeagentic.com).

## Features

- Zero-login live preview creation (`https://madeagentic.com/generate?ref=webflow` and `POST https://madeagentic.com/api/agent-preview` with `ref: "webflow"`).
- Native Webflow Data API v2 Custom Code registration (`registerHostedWidgetScript`) and footer installation (`applySiteWidgetScript`).
- Clean uninstall cleanup (`removeSiteWidgetScript`) removing the registered widget script without touching third-party site scripts.

## Local Build

```bash
npm install
npm run build
npm run pack
```

## Webflow Marketplace Submission Checklist

1. Register the OAuth app in Webflow Workspace Settings under `admin@initphase.com` (save credentials to 1Password `Business` vault).
2. Request and justify scopes: `sites:read`, `custom_code:read`, `custom_code:write` (retained for uninstall cleanup).
3. Run `@webflow/webflow-cli extension bundle` / preflight check to generate the **Preflight receipt** required for Marketplace submission.
4. Provide a working public staging `*.webflow.io` demo site with no paywall, clear pricing disclosure (30-day free Core trial, then Free 10 chats/mo with MadeAgentic link or Core $99/mo), and privacy/terms links (`https://madeagentic.com/legal/privacy`, `https://madeagentic.com/legal/terms`).
