=== MadeAgentic: AI Receptionist, Chatbot & Appointment Booking ===
Contributors: initphase
Tags: ai receptionist, ai chatbot, appointment booking, answering service, lead capture
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.2.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

AI receptionist and website chatbot that answers 24/7, qualifies leads, and books Cal.com, Calendly, or Microsoft Bookings in chat and on phone calls.

== Description ==

People land on your website ready to move forward. Static pages and contact forms make them wait.

MadeAgentic is an AI receptionist for your website and phone. This plugin connects your WordPress site to your MadeAgentic website chatbot in text and voice, so visitors get answers from your own pages in 10 languages, enquiries get qualified, and good fits book directly onto your calendar, day or night.

A chatbot collects messages. MadeAgentic acts on them: clients get answers, new enquiries get qualified, good fits get a booked call. Your team starts the call with context.

= Built for high-intent WordPress sites =

* **Answers from your own pages (voice and text, 10 languages):** Paste your website address to build a draft from your public pages. Pick exact pages from your sitemap and schedule automatic daily, weekly, or monthly recrawls so answers stay current when your site changes. Supports English, German, Spanish, French, Italian, Portuguese, Dutch, Japanese, Korean, and Chinese.
* **Fit check first, then the calendar:** Set two or three qualifying questions (such as service type, timing, location, or urgency) before offering your calendar. Visitors who do not fit get a helpful answer or a callback option instead of taking a slot.
* **Live appointment booking in website chat:** Native in-chat slot picker connects directly via API to **Cal.com** (US and EU, OAuth, API key, or public v2 link), **Calendly** (OAuth or Personal Access Token; plain link fallback also supported), and **Microsoft Bookings** (1-click Microsoft 365 OAuth checks Bookings and personal Outlook calendars with optional staff selection).
* **Team summary email after every conversation:** Receive what the visitor asked for, contact details, your custom qualifying fields, and the confirmed booking slot by email.
* **Phone answering and voice booking (Core, the paid plan):** Add a local US, Canadian, or UK phone number (200 phone minutes a month, set up with you after subscribing; Australia, New Zealand, toll-free, and BYO Twilio numbers by request) in front of the same knowledge base. On a call, the agent answers, asks what matters, checks live calendar availability and books directly into Cal.com, Calendly, or Microsoft Bookings aloud, or takes callback details. Custom phone greetings and optional AI disclosure controls are included.
* **Clean WordPress controls:** Loads one async script, hides the widget on any pages you choose to exclude, and keeps zero locked features inside the plugin.

= Live results =

* On our live chatbots, 48% of visitor chats come in outside office hours.
* At a UK law firm, 5 in 8 visitors with a legal problem book a call in the chat.
* At a UK accounting firm, 1 in 4 people who write in are existing clients, half asking for the client portal, and 2 in 5 come in outside 9 to 5.

= Honest scope and plans =

The WordPress plugin is free and has no locked features. Usage and channel limits live in your MadeAgentic account:

* **30-day trial:** Every new agent starts with 30 days of Core on the website, free with no credit card.
* **Free:** Up to 10 chats a month on the website, with a "Get your own AI receptionist" link to MadeAgentic under the widget. No phone.
* **Core, the paid plan ($99 per agent per month):** No website chat limit, the MadeAgentic link can be switched off, plus one US, Canadian, or UK local phone number and 200 phone minutes a month (set up with you after subscribing; UK numbers require business details for the regulator first).
* **Plus:** Webhooks and live APIs come with Plus: get in touch at madeagentic.com/pricing.

What the phone line does not do: on phone calls, the agent does not transfer live calls to a person, send text messages (SMS), or take voicemail, and it does not quote binding prices.

Watch the 60-second demo at https://madeagentic.com/watch.
Source code is maintained at https://github.com/initphase/madeagentic/tree/master/wordpress-plugin.

== Installation ==

1. In WordPress, go to **Plugins > Add New**, search for **MadeAgentic**, install, and activate **MadeAgentic: AI Receptionist, Chatbot & Appointment Booking** (or upload the plugin zip).
2. Open **Settings > AI Receptionist**.
3. Click **Create live preview chatbot (no login)** to generate a live voice and text preview directly on your site and get your private claim link, or paste an existing Agent ID (`ag_...`).
4. Click **Claim your chatbot (30 days free)** to keep it in your MadeAgentic account (after 30 days it stays on Free up to 10 chats/month with the MadeAgentic link, or upgrades to Core at $99/mo), connect **Cal.com**, **Calendly**, or **Microsoft Bookings**, and set qualifying questions.
5. Choose any pages to exclude under **Pages without the widget** and click **Save Changes**.

== Frequently Asked Questions ==

= Can I use this as an after-hours answering service and 24/7 lead capture chatbot? =

Yes. It answers website visitors during the day and outside office hours in text and voice across 10 languages, captures qualified lead details, and books appointments straight onto your calendar. On Core, the paid plan, you can also forward missed or after-hours phone calls to your dedicated US, Canadian, or UK number so callers get an answer and a booked slot or callback instead of voicemail.

= Does it book appointments directly into Cal.com, Calendly, and Microsoft Bookings? =

Yes. MadeAgentic checks live availability and books directly inside the website chat slot picker, and aloud on Core phone calls, for Cal.com (cal.com and cal.eu), Calendly (via OAuth or Personal Access Token; Calendly caps Free accounts at 5 API bookings per user per day and allows 100 per day on paid plans), and Microsoft Bookings (1-click Microsoft 365 OAuth checking Bookings and personal Outlook calendars with optional staff selection). Plain Cal.com and Calendly links also open inside website chat if you prefer not to connect an API token.

= Does it answer phone calls and book appointments by phone? =

Yes, on Core, the paid plan ($99 per agent per month, 200 phone minutes a month). Phone is not included in the 30-day trial or on Free. We set up your US, Canadian, or UK number with you after you subscribe (Australia, New Zealand, toll-free, and BYO Twilio numbers are available by request). On calls, the agent answers from your site knowledge, checks live calendar availability, offers 2 to 3 open slots aloud to book directly, or takes name and number for a callback. It does not transfer calls to a person, send texts, or take voicemail.

= How does it learn my WordPress pages and stay up to date? =

Enter your site URL and MadeAgentic reads your public pages automatically. Inside your dashboard, you can pick exact pages from your sitemap (grouped by core pages, guides/blog, languages, and legal pages) and set automatic website recrawls (manual, daily, weekly, or monthly).

= Where do I find my Agent ID? =

In your MadeAgentic dashboard under your agent's Website / Install settings. Every Agent ID starts with `ag_` followed by 32 characters.

= Does the plugin work without a MadeAgentic account? =

No. The plugin embeds the lightweight widget script for your connected MadeAgentic agent. You can build and test a live preview on your own pages before creating an account.

= Can I hide the chat widget on specific WordPress pages (like checkout or landing pages)? =

Yes. Go to **Settings > AI Receptionist** and select the pages under **Pages without the widget**.

= What happens after the 30-day free trial? =

If you do not subscribe to Core ($99 per agent per month), your website chatbot moves to the Free plan: up to 10 chats a month on your website with the "Get your own AI receptionist" link under the widget, and no phone number. You can upgrade to Core at any time to remove the chat cap, turn off the link, and add a phone number with 200 phone minutes a month.

= Will the plugin slow down my WordPress site? =

No. It outputs one lightweight, asynchronous script tag (`widget.js`) in the footer only on pages that are not excluded. It adds no database tables and no front-end CSS bloat.

= What languages are supported? =

English, German, Spanish, French, Italian, Portuguese, Dutch, Japanese, Korean, and Chinese, in both text chat and voice.

== Screenshots ==

1. Fit check first, then live appointment booking inside your WordPress website chat (text and voice).
2. Native in-chat slot picker synced live with Cal.com, Calendly, or Microsoft Bookings, with no redirects off your site.
3. Team summary email delivered after every conversation with visitor need, qualifying answers, and confirmed slot, plus Core phone booking.
4. Sitemap page picker and scheduled recrawl plus 1-click Cal.com, Calendly, and Microsoft Bookings setup.
5. One-screen WordPress plugin settings: 1-click site builder, Agent ID field, dashboard shortcuts, and per-page widget exclusions.

== Changelog ==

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

= 1.2.1 =
Uses the unified `/api/previews` endpoint for zero-login preview creation.

= 1.2.0 =
1-click zero-login live preview and claim flow inside WordPress Settings.

= 1.1.0 =
Faster 1-click preview launch from WordPress settings, dashboard shortcuts when connected, and updated setup docs for direct calendar booking.

== External services ==

This plugin connects to MadeAgentic, a service operated by Initphase Pte. Ltd. (UEN 202615594C), 160 Robinson Road, #14-04 Singapore Business Federation Center, Singapore 068914.

It loads the widget script from https://cdn.madeagentic.com/widget.js when a page is shown, and the widget talks to https://core.madeagentic.com. When an administrator clicks **Create live preview chatbot (no login)** in Settings, WordPress sends a POST request to `https://madeagentic.com/api/previews` containing your site URL (`home_url()`) and the WordPress administrator email (used solely to prefill the signup form on the returned private claim URL).

What is sent:

* Your site URL and WordPress admin email when an admin triggers zero-login preview creation.
* Your agent ID, which is public.
* The address of the page the visitor is on.
* What the visitor writes in the chat, and the voice audio of the conversation, to answer it.

MadeAgentic answers from the knowledge you give the agent. Conversations are kept as text; voice audio is not recorded. Data is deleted within 90 days after an account closes.

Terms: https://madeagentic.com/legal/terms
Privacy: https://madeagentic.com/legal/privacy
