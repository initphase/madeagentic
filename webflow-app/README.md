# MadeAgentic AI Receptionist for Webflow

Official Webflow Hybrid App (Designer Extension + OAuth2 Data API v2 Custom Code backend) for [MadeAgentic](https://madeagentic.com).

## How It Works

1. **Zero-login preview + auto-install**: Opens `https://madeagentic.com/marketplace/connect?ref=webflow` to generate an AI receptionist from the site's published URL, receives `public_id`, `preview_url`, and `claim_url`, and automatically runs `installWidgetOnWebflowSite` right when preview creation succeeds (with a manual Retry button if OAuth popup or network fails).
2. **OAuth2 + Immutable Inline Script**: Calls `POST https://madeagentic.com/api/integrations/webflow/install` (authenticated via `webflow.getIdToken()` + Webflow Data API OAuth). On first install, MadeAgentic redirects through `GET https://madeagentic.com/api/oauth/webflow/connect`, registers the compact inline loader (`POST /v2/sites/{site_id}/registered_scripts/inline`), and applies it to `footer` custom code while preserving existing site scripts.
3. **Clean Uninstall**: Clicking **Remove from site** calls `DELETE https://madeagentic.com/api/integrations/webflow/install`, cleanly removing only MadeAgentic's script from the site's custom code.

## Local Build

```bash
npm install
npm run build
npm run pack
```

## Webflow Marketplace Submission Checklist

1. Register a Hybrid App in Webflow Workspace Settings under `admin@initphase.com`:
   - Redirect URI: `https://madeagentic.com/api/oauth/webflow/callback`
   - Scopes: `authorized_user:read`, `sites:read`, `custom_code:read`, `custom_code:write`
   - Store `WEBFLOW_CLIENT_ID` and `WEBFLOW_CLIENT_SECRET` in 1Password `Business` vault and Coolify `core.frontend`.
2. Run `@webflow/webflow-cli extension bundle` / preflight check to generate the **Preflight receipt**.
3. Submit with a public `*.webflow.io` demo site, pricing disclosure (30-day free Core website trial, then Free $0 for up to 10 website conversations/mo with MadeAgentic link, Core $99/agent/mo, or Plus $249/agent/mo), and links to `https://madeagentic.com/legal/privacy` and `https://madeagentic.com/legal/terms`.
