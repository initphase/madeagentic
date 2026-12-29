=== MadeAgentic: AI Receptionist, Chatbot & Appointment Booking ===
Contributors: initphase
Tags: ai receptionist, ai chatbot, website chatbot, appointment booking, answering service
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.3.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

AI receptionist and website chatbot for 24/7 answers, qualification, and booking (Google Calendar, Outlook, MS Bookings, Cal.com, Calendly).

== Description ==

MadeAgentic is an AI receptionist and website chatbot for your website and phone. People land on your site ready to move forward, while static pages and contact forms make them wait. This plugin connects your WordPress site to your MadeAgentic agent in text and voice across 10 languages, so visitors get answers from your own pages, the agent qualifies new enquiries, and good fits book appointments directly onto your calendar, day or night.

Watch the 60-second demo at https://madeagentic.com/watch.

A chatbot collects messages. MadeAgentic acts on them: clients get answers, new enquiries get qualified, good fits get a booked call. Your team starts the call with context.

= Built for high-intent WordPress sites =

* **Answers from your own pages, Google Drive, and SharePoint (voice and text, 10 languages):** Paste your website address to build a draft from your public pages. Pick exact pages from your sitemap and schedule automatic daily, weekly, or monthly recrawls so answers stay current when your site changes. Sync Google Docs, Sheets, Slides, PDFs, and text files from **Google Drive** (file-picker sync using non-sensitive `drive.file` scope; manual, hourly, daily, or weekly schedule) and Word (`.docx`), multi-tab Excel (`.xlsx`), PDFs, and text files from **SharePoint and OneDrive** (manual, hourly, daily, or weekly schedule). Free and Core include up to 20 synced website pages and 50,000 characters of extra PDFs, FAQs, notes, and cloud files; Plus includes up to 50 pages, 125,000 characters, and opt-in live Google Sheets and live Excel lookups. Supports English, German, Spanish, French, Italian, Portuguese, Dutch, Japanese, Korean, and Chinese.
* **Fit check first, then the calendar:** Set two or three qualifying questions (such as service type, timing, location, or urgency) before offering your calendar. Visitors who do not fit get a helpful answer or a callback option instead of taking a slot.
* **Live appointment booking in website chat:** Native in-chat slot picker connects directly via API to **Google Calendar + Google Meet** (1-click Google OAuth with live availability, direct phone booking, and optional automatic Google Meet links), **Outlook Calendar** (1-click Microsoft 365 OAuth via `Calendars.ReadWrite`, works without Microsoft Bookings), **Microsoft Bookings** (1-click Microsoft 365 OAuth checking Bookings and personal Outlook calendars with optional staff selection), **Cal.com** (US and EU, OAuth, API key, or public v2 link), and **Calendly** (OAuth or Personal Access Token; Calendly caps Free accounts at 5 API bookings per user per day and allows 100 per day on paid plans; plain link fallback supported).
* **Team summary after every conversation:** Receive what the visitor asked for, contact details, your custom qualifying fields, and the confirmed booking slot by Email, Dashboard, Slack, Microsoft Teams, or Google Chat.
* **Phone answering and voice booking (Core and Plus):** Core, the paid plan ($99 per agent per month), adds 1 US, Canadian, or UK local phone number and 200 inbound phone minutes a month (booking and callback; US and Canadian numbers activate in 1 click in the dashboard after subscribing; UK numbers require business details for the regulator first; Australia, New Zealand, toll-free, and BYO Twilio numbers by request). Plus ($249 per agent per month) includes 500 inbound phone minutes a month plus contextual warm transfer to one team number with a spoken brief (falls back to taking a callback if nobody answers). On a call, the agent answers from the same knowledge base, checks live calendar availability, and books directly into Google Calendar, Outlook Calendar, Microsoft Bookings, Cal.com, or Calendly aloud, or takes callback details. Custom phone greetings and optional AI disclosure controls are included.
* **Clean WordPress controls:** Loads one async script, redirects straight to Settings after single-plugin activation without calling external APIs silently, hides the widget on any pages you choose to exclude, and keeps zero locked features inside the plugin.

= Live results =

* On our live chatbots, 48% of visitor chats come in outside office hours.
* At a UK law firm, 5 in 8 visitors with a legal problem book a call in the chat.
* At a UK accounting firm, 1 in 4 people who write in are existing clients, half asking for the client portal, and 2 in 5 come in outside 9 to 5.

= Honest scope and plans =

The WordPress plugin is free and has no locked features. Usage and channel limits live in your MadeAgentic account:

* **30-day trial:** Every new agent starts with 30 days of Core on the website, free with no credit card. Phone is not included in the trial.
* **Free ($0/mo):** Up to 10 real website conversations/month with a "Get your own AI receptionist" link to MadeAgentic under the widget, up to 20 synced website pages and 50,000 characters of extra PDFs, FAQs, notes, and scheduled Google Drive or SharePoint/OneDrive sync. No phone.
* **Core, the paid plan ($99 per agent per month):** 100 real website conversations/month (voice and text, separate from phone minutes, with 80% and 100% alerts and a grace buffer), the MadeAgentic link can be switched off, up to 20 synced website pages and 50,000 characters of extra docs, FAQs, notes, and scheduled cloud file sync, plus 1 US, Canadian, or UK local phone number and 200 inbound phone minutes/month (booking and callback; US and Canadian numbers activate in 1 click after subscribing; UK numbers require business details for the regulator first).
* **Plus ($249 per agent per month):** 250 real website conversations/month, 500 inbound phone minutes/month, contextual warm transfer to one team number (with a spoken brief), up to 50 synced website pages and 125,000 characters of extra docs, FAQs, notes, and scheduled cloud file sync, opt-in live Google Sheets and live Excel lookups, webhooks, live APIs, Power Automate, Zapier and Make, native CRMs (Attio, Zoho), Organization API keys and MCP server access, and Stripe and Polar in-chat payments (website chat only). Available self-serve at https://madeagentic.com/pricing.

What phone calls do not do: on phone calls, the agent does not send SMS/text messages, take voicemail, make outbound calls, or quote binding prices. Contextual warm transfer to one team number is included on Plus ($249 per agent per month) only, not on Core ($99 per agent per month).

Source code is maintained at https://github.com/initphase/madeagentic/tree/master/wordpress-plugin.

== Installation ==

1. In WordPress, go to **Plugins > Add New**, search for **MadeAgentic**, install, and activate **MadeAgentic: AI Receptionist, Chatbot & Appointment Booking** (or upload the plugin zip). Activating a single plugin redirects straight to **Settings > AI Receptionist**.
2. Click **Create live preview chatbot (no login)** to generate a live voice and text preview directly on your site (your WordPress admin email receives the one-time claim link when available), or paste an existing Agent ID (`ag_...`).
3. Click **Claim your chatbot (30 days free)** to keep it in your MadeAgentic account (after 30 days it stays on Free for up to 10 website conversations/month with the MadeAgentic link, or upgrades to Core at $99/mo or Plus at $249/mo), connect **Google Calendar**, **Outlook Calendar**, **Microsoft Bookings**, **Cal.com**, or **Calendly**, and set qualifying questions.
4. Optionally add an approved affiliate or partner slug if a builder referred your site, choose any pages to exclude under **Pages without the widget**, and click **Save Changes**.

== Frequently Asked Questions ==

= How does this AI receptionist and website chatbot handle after-hours answering and 24/7 lead capture? =

Yes. It answers website visitors during the day and outside office hours in text and voice across 10 languages, qualifies lead details, and books appointments straight onto your calendar. On Core ($99 per agent per month) and Plus ($249 per agent per month), you can also forward missed or after-hours phone calls to your US, Canadian, or UK number so callers get an answer and a booked slot or callback instead of voicemail.

= How does live appointment booking work with Google Calendar, Outlook Calendar, Microsoft Bookings, Cal.com, and Calendly? =

MadeAgentic checks live availability and books directly inside the website chat slot picker, and aloud on Core and Plus phone calls, for Google Calendar (1-click Google OAuth with optional automatic Google Meet links), Outlook Calendar (1-click Microsoft 365 OAuth via `Calendars.ReadWrite`, works without Microsoft Bookings), Microsoft Bookings (1-click Microsoft 365 OAuth checking Bookings and personal Outlook calendars with optional staff selection), Cal.com (cal.com and cal.eu), and Calendly (via OAuth or Personal Access Token; Calendly caps Free accounts at 5 API bookings per user per day and allows 100 per day on paid plans). Plain Cal.com and Calendly links also open inside website chat if you prefer not to connect an API token.

= Does this AI receptionist answer phone calls, book appointments by phone, or transfer calls? =

Yes, on Core ($99 per agent per month, 1 US/CA/UK number and 200 inbound phone minutes/month) and Plus ($249 per agent per month, 1 US/CA/UK number and 500 inbound phone minutes/month). Phone is not included in the 30-day trial or on Free. US and Canadian numbers activate in 1 click after subscribing; UK numbers require business details for the regulator first; Australia, New Zealand, toll-free, and BYO Twilio numbers are available by request. On calls, the agent answers from your site knowledge, checks live calendar availability, offers 2 to 3 open slots aloud to book directly, or takes name and number for a callback. Contextual warm transfer to one team number (with a spoken brief) is included on Plus ($249 per agent per month) only, not on Core ($99 per agent per month). On phone calls, the agent does not send SMS/text messages, take voicemail, or make outbound calls.

= How does the website chatbot learn my WordPress pages, Google Drive, or SharePoint files? =

Enter your site URL and MadeAgentic reads your public pages automatically. Inside your dashboard, you can pick exact pages from your sitemap, set automatic website recrawls (manual, daily, weekly, or monthly), and connect Google Drive (Docs, Sheets, Slides, PDFs, text files via `drive.file`) or SharePoint and OneDrive (`.docx`, multi-tab `.xlsx`, PDFs, text files). Free and Core include up to 20 synced pages and 50,000 characters of extra PDFs, FAQs, notes, and scheduled cloud files; Plus includes up to 50 pages, 125,000 characters, and opt-in live Google Sheets and live Excel lookups.

= Where do I find my Agent ID? =

In your MadeAgentic dashboard under your agent's Website / Install settings. Every Agent ID starts with `ag_` followed by 32 characters.

= Does the plugin work without a MadeAgentic account? =

No. The plugin embeds the lightweight widget script for your connected MadeAgentic agent. You can build and test a live preview on your own pages before creating an account.

= Can I hide the website chatbot widget on specific WordPress pages (like checkout or landing pages)? =

Yes. Go to **Settings > AI Receptionist** and select the pages under **Pages without the widget**.

= What happens after the 30-day free trial? =

If you do not upgrade, your website chatbot moves to Free ($0/mo): up to 10 website conversations/month with the "Get your own AI receptionist" link under the widget, and no phone. Core ($99 per agent per month) includes 100 real website conversations/month, lets you switch off the link, and adds 1 US, Canadian, or UK local phone number with 200 inbound phone minutes/month. Plus ($249 per agent per month) includes 250 website conversations/month, 500 inbound phone minutes/month, contextual warm transfer to one team number, live Google Sheets and Excel lookups, webhooks, live APIs, and Stripe and Polar in-chat payments (website chat only).

= Will the plugin slow down my WordPress site? =

No. It outputs one lightweight, asynchronous script tag (`widget.js`) in the footer only on pages that are not excluded. It adds no database tables and no front-end CSS bloat.

= What languages are supported? =

English, German, Spanish, French, Italian, Portuguese, Dutch, Japanese, Korean, and Chinese, in both text chat and voice.

== Screenshots ==

1. Fit check first, then live appointment booking inside your WordPress website chat (text and voice).
2. Native in-chat slot picker synced live with Google Calendar, Outlook Calendar, Microsoft Bookings, Cal.com, or Calendly, with no redirects off your site.
3. Team summary delivered after every conversation with visitor need, qualifying answers, and confirmed slot, plus Core and Plus phone booking.
4. Sitemap page picker, Google Drive and SharePoint sync, and 1-click calendar setup.
5. One-screen WordPress plugin settings: 1-click site builder, Agent ID field, dashboard shortcuts, and per-page widget exclusions.

== Changelog ==

= 1.3.0 =
* Adds single-plugin activation redirect straight to **Settings > AI Receptionist** without calling external APIs silently on activation (WP.org Guideline 7/10 compliant).
* Adds a dismissible admin setup banner when no Agent ID is connected and promotes the non-gated 14-day honest review prompt to a once-only dismissible WordPress admin notice.
* Adds optional approved affiliate or partner `via` slug support in **Settings > AI Receptionist** and forwards it with `admin_email` in the 1-click preview request payload.
* Updates `Tags`, description, and FAQs for `ai chatbot`, **Google Calendar + Google Meet**, **Google Drive**, and **SharePoint & OneDrive** sync, plus Google Chat summaries.
* Adds WordPress Playground Live Preview blueprint (`assets/blueprints/blueprint.json`).

= 1.2.2 =
* Updates plan and scope copy to match current pricing: Free (up to 10 website chats/month, no phone), Core ($99 per agent per month: 100 real website chats/month, link removable, 1 US/CA/UK number and 200 phone minutes/month), and Plus ($249 per agent per month: 250 website chats/month, 500 phone minutes/month, contextual warm transfer to one team number, webhooks, and live APIs).
* Explicitly states phone call limits: no SMS/text messages, no voicemail, and no outbound calls.
* Moves the 60-second demo link (`https://madeagentic.com/watch`) to the top of the description, adds Outlook Calendar details, and tightens the short description, tags, and FAQs for `ai receptionist`, `website chatbot`, and `appointment booking`.

= 1.2.1 =
* Switches zero-login live preview creation to `POST https://madeagentic.com/api/previews`.

= 1.2.0 =
* Adds 1-click zero-login live preview creation (`POST https://madeagentic.com/api/agent-preview` with `ref=wp`), auto-filling the Agent ID and surfacing the private 30-day free trial claim link inside WordPress Settings.
* Adds private claim-link dismissal and clean uninstall cleanup for temporary preview/claim options.

= 1.1.0 =
* Auto-starts the live site preview when clicking "Build my agent from this site" (`auto=1`).
* Adds direct dashboard links for calendar integrations (Cal.com, Calendly, Microsoft Bookings) and Core phone setup once connected.
* Adds a dismissible post-setup feedback link on the plugin settings page after 14 days connected.
* Updates documentation and FAQs for direct Cal.com, Calendly, and Microsoft Bookings API booking (website chat and Core phone calls), sitemap recrawl sync, and custom phone greetings.

= 1.0.0 =
* First version. Connect an agent, show the widget on every page, exclude pages.

== Upgrade Notice ==

= 1.3.0 =
Adds activation redirect, dismissible setup and 14-day review notices, optional affiliate via slug, Google Calendar + Google Meet and Google Drive/SharePoint docs, and Playground Live Preview blueprint.

= 1.2.2 =
Aligns pricing, plan limits (Free 10 chats, Core $99/mo 100 chats and 200 phone minutes, Plus $249/mo 250 chats, 500 phone minutes, warm transfer, webhooks, live APIs), and phone scope with current canon.

= 1.2.1 =
Uses the unified `/api/previews` endpoint for zero-login preview creation.

= 1.2.0 =
1-click zero-login live preview and claim flow inside WordPress Settings.

= 1.1.0 =
Faster 1-click preview launch from WordPress settings, dashboard shortcuts when connected, and updated setup docs for direct calendar booking.

== External services ==

This plugin connects to MadeAgentic, a service operated by Initphase Pte. Ltd. (UEN 202615594C), 160 Robinson Road, #14-04 Singapore Business Federation Center, Singapore 068914.

No external API request is sent when you activate the plugin. It loads the widget script from https://cdn.madeagentic.com/widget.js when a front-end page is shown (after an Agent ID is connected), and the widget talks to https://core.madeagentic.com. When an administrator clicks **Create live preview chatbot (no login)** in Settings, WordPress sends a POST request to `https://madeagentic.com/api/previews` containing your site URL (`home_url()`), the WordPress administrator email (used to email and prefill the one-time claim link), and an optional approved affiliate `via` slug if configured.

What is sent:

* Your site URL, WordPress admin email, and optional approved affiliate `via` slug when an admin triggers zero-login preview creation.
* Your agent ID, which is public.
* The address of the page the visitor is on.
* What the visitor writes in the chat, and the voice audio of the conversation, to answer it.

MadeAgentic answers from the knowledge you give the agent. Conversations are kept as text; voice audio is not recorded. Data is deleted within 90 days after an account closes.

Terms: https://madeagentic.com/legal/terms
Privacy: https://madeagentic.com/legal/privacy
