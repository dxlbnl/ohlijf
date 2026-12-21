---
tags:
  - log
  - wiki
date: 2026-04-10
---

# Wiki Log

Append-only record of wiki modifications.

## [2026-12-21] update | /voluit pre-sale open

Pre-sale opened: the group-training price block (`#aanmelden`) shows "Pre-sale tot woensdag 23 december, 22.00 uur", normal price `970,-` struck through and `Nu 697,-`; its button "Ja, ik meld me aan!" goes to the Systeme order form `voluit-pre27` (`ctaUrl`). The interest-list form and server action were removed (load only returns `salespage: true`). Settings at the top of `+page.svelte`: `ctaUrl`, `presaleTot`, `normalePrijs`, `presalePrijs`.

## [2026-12-20] update | /voluit reviews

Both review sections on `/voluit` now open with a longer case (Anne before/after, Femke) followed by three short quotes, under the intro "Dit zeiden oud-deelnemers over de voorloper van VOLUIT!". Also new "Je doet zó je best, maar..." list, "(working on it!)" removed and the "Het doel?" sentence rewritten. Updated `routes`.

## [2026-12-10] update | /voluit alleen interesselijst

`/voluit` no longer links to the Systeme order form: the group-training price block (`#aanmelden`) shows `Prijs 970,-` and a name + email form that adds the Systeme.io tag `interesselijst` (2344841). All yellow CTAs jump to that block. Updated `routes`.

## [2026-12-10] update | /training → /voluit

`/training` now 307-redirects to `/voluit` instead of `ohlijf.systeme.io/trainingen`; the menu item "Training" (`menu.yaml` and `src/lib/ds/site.ts`) points to `/voluit` too. Test added in `tests/voluit.test.ts`. Updated `routes` and `business-model`.

## [2026-12-09] create | /voluit

New `(ds)` sales page `/voluit` for the renewed training **VOLUIT! naar een leven zonder pijn** (pre-sale), ported from `ohlijf.systeme.io/trainingen` (Ontmasker je Hoofdpijn); briefly built as `/new-adventure`. Robin is the only coach, Aurinke removed from copy and photos; "neurodivergent" became ADHD; live days gone; 3 months, 6 group coachings, start March 2027. Header with an uncropped photo of Robin blending into the green, no logo. One size for running text. All CTAs jump to the group-training card; its button goes to Systeme `voluit-pre27` (an expired, copied countdown there redirected to the old page, removed by Robin in Systeme). Pre-sale 770,- (or 5 x 154,-), normal price €997. Updated `routes`.

## [2026-12-07] create | /interesselijst
New `(ds)` page `/interesselijst`: interest list for the next round of the renewed headache training (new name not yet known). Name + email → Systeme.io tags `nieuwsbrief` + `interesselijst` (2344841). Photos from the OhLijf is LIVE day (May 2026): hero Robin & Aurinke walking, Robin portrait; Robin bio copied from /hohoho. Updated `routes` and `systeme-io`.

## [2026-12-07] update | /hohoho weer los, gedeelde challenge
`/hohoho` is now the challenge on its own (no thank-you); the 301 redirect to `/bedankt-hohoho` is gone. The challenge moved into `src/lib/hohoho/HohohoChallenge.svelte` + `signup.server.ts`, used by both pages. New `tests/hohoho.test.ts`; redirect test removed. Updated `routes`.

## [2026-12-07] update | /hohoho → /bedankt-hohoho
Moved the Game Changer thank-you page to `/bedankt-hohoho`; `/hohoho` now 301-redirects there (keeps the query string). Tags (`nieuwsbrief`, `hohoho`) and image folder `static/images/ds/hohoho/` unchanged. Test renamed to `tests/bedankt-hohoho.test.ts` with a redirect check. Updated `routes`.

## [2026-11-28] update | Game Changer: knoppen naar aanbod
All buttons on `/gamechanger` now scroll to `#aanbod`; only "Dit wil ik!" links to Systeme.io. Price shown as "199,-" (no euro sign, smaller). Updated `routes`.

## [2026-11-28] update | Game Changer: actie voorbij
Removed the promo bar, all countdowns and the discount wording from `/gamechanger`; price is now €199 (value €447), top bar shows only the logo. `Countdown` stays in the design system for future offers. Updated `routes`.

## [2026-11-23] update | /hohoho als bedankpagina Game Changer
`/hohoho` is the thank-you page after the Game Changer purchase: thank-you block on top (confirmation mail, start 25 January), transition, then the challenge. Systeme.io tag `hohoho` = 2311439. Updated test and `routes`.

## [2026-11-23] create | Challengepagina /hohoho
New `(ds)` page `/hohoho` for the free 5-day challenge "Ho, ho, ho, hoofdpijn!" (copy from Robin). Signup form → Systeme.io tags `nieuwsbrief` + `hohoho` (ID still TODO; `addOrUpdateContact` now skips tag ID 0). Telegram link configurable in the page. Added Playwright test; updated `routes`.

## [2026-11-18] update | Game Changer: bands and new about photo
New DS component `Band` (+ story). `/gamechanger`: Pssst as peach strip, "Daarom: de Game Changer" and "Unieke aanpak" as full-width panels with the review below (no side-by-side), keerpunt section as plain centred text with only the sticker standing out, "de Game Changer" title restored above "Experience in 21 dagen", about photo replaced by the ADHerDay photo (adherday_samen.jpg, cropped above the Dopamina's logo) (`~/Documents/Ohlijf/Foto's`). Updated `design-system`.

## [2026-11-18] update | Game Changer: no menu, screenshots, photo placement
`(ds)` layout hides the header when page data has `salespage: true`. `/gamechanger` uses the review screenshots as images again, the original week icons and training mockup, and photos next to the same copy as on Systeme.io. Updated `routes`, `design-system`.

## [2026-11-18] create | Game Changer sales page
Ported `ohlijf.systeme.io/gamechanger` to `/gamechanger` in the `(ds)` group (all copy, FAQ, 3-week board, offer card, countdowns, CTAs to the Systeme.io waiting list). New DS component `Countdown` + story. Updated `routes`, `design-system`.

## [2026-11-13] fix | White edge on design-system pages
`(ds)/+layout.svelte` now sets `body { margin: 0 }`; without `app.css` the browser's default 8px margin showed a white border around the hero and footer.

## [2026-11-13] update | /aanmelden → /meditatie-veilig
Moved the meditation signup page to `src/routes/(ds)/meditatie-veilig/` (URL ohlijf.com/meditatie-veilig); tests renamed to `tests/meditatie-veilig.test.ts`. Updated `routes`, `design-system`, `systeme-io`.

## [2026-11-13] update | Footer: contact & Instagram
`SiteFooter` now also links to Contact and shows an Instagram icon (opens `ohlijf_aurinke_robin` in a new tab). Removed the "Geen spam" hint on `/aanmelden`; it now says the visitor gets the meditation plus an occasional mail. Updated `design-system`.

## [2026-11-13] update | Aanmeldpagina: meditatie
`/aanmelden` now offers the free meditation "Even niet op je hoede" (copy from Robin). Form asks first name + email (`signupFormSchema` in `src/lib/forms.ts`); name is sent to Systeme.io as `first_name`. Contacts get tags `nieuwsbrief` + `meditatie-veilig anders` (2289936). Updated Playwright tests and `routes`.

## [2026-11-12] update | Minimal footer
`SiteFooter` reduced to copyright + Privacybeleid, Disclaimer, Algemene voorwaarden (no logo, blurb or link columns). Updated `design-system`.

## [2026-11-12] update | Photo header & footer logo
`Hero` got an `image` prop (photo header, split on desktop, stacked on mobile); `/aanmelden` uses the photo of Robin & Aurinke and moved the form below the hero. `SiteFooter` now shows the full logo on a cream plate. Updated `design-system`.

## [2026-11-12] create | Design system in Svelte
Ported the OhLijf Design System artifact to Svelte 5 in `src/lib/ds/` (tokens scoped to `.ds`, Button, Input, Card, Badge, Sticker, RulesPanel, Hero, SiteHeader, SiteFooter + stories). Added `(ds)` route group and moved `/aanmelden` into it. Repaired Storybook (v10-only addons). Added Playwright tests for `/aanmelden`. New page `architecture/design-system.md`; updated `routes`, `ui-components`, `tech-stack`, `index`, `CLAUDE.md`.

## [2026-11-12] create | Aanmeldpagina & Systeme mock
Added `/aanmelden` (email signup with header + bullets) on branch `feature/aanmeldpagina`, and a `SYSTEME_MOCK` switch in `src/lib/systeme.ts` for local development. Updated `routes`, `systeme-io` and `CLAUDE.md` (env var + local setup via mise).

## [2026-11-12] update | Sync wiki with codebase
Brought the wiki in line with changes since April: Matomo replaced by Vercel Analytics/Speed Insights, webinar URL is now `webinar-oorzaak-hoofdpijn`, new `/workshop` page and podcast menu item, `/test` no longer promoted, Mailchimp inactive (Systeme.io handles marketing), Resend replaces Nodemailer. Rewrote `routes`, `ui-components`, `database`, `tech-stack`, `email-integrations`; updated `business-model`, `lead-magnets`, `index`; added `content/workshop`; fixed broken absolute source links in content pages. Also updated `CLAUDE.md` (analytics, funnel, env vars).

## [2026-04-10] ingest | Content Strategy & Copywriting
Extracted key narratives from the presentation layer (methode, ons, tips) and created dedicated content documentation, linking back to source files.

## [2026-04-10] ingest | Business & Architecture Expansion
Researched `src/` to expand wiki with `routes`, `ui-components`, `business-model`, `systeme-io`, and `the-huddle` documentation pages.

## [2026-04-10] ingest | Initial Setup
Bootstrapped the wiki schema, index, log, and foundational architecture documents.
