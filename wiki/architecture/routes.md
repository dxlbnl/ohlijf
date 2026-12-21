---
tags:
  - architecture
  - routing
date: 2026-11-12
---

# Routing Architecture

OhLijf uses SvelteKit **layout groups** to separate the public marketing site from tool/webhook routes without affecting the URL structure. All routes live in `src/routes/`.

## `(site)` Group

Shares `+layout.svelte`, which renders `Navigation` (from `menu.yaml`), the `Footer`, default SEO meta tags, and injects Vercel Analytics + Speed Insights. Adding `?focus` to any URL hides the navigation (useful for distraction-free campaign links). `+layout.server.ts` pre-validates the `mailingform` and `trainingform` superforms for every page.

| Route                                                       | Type                  | Purpose                                                                                                          |
| ----------------------------------------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/`                                                         | `+page.svelte`        | Homepage; CTAs to the webinar, testimonials, `Stats`, `WieZijnWij`                                               |
| `/methode`                                                  | markdown              | The [Trust-Feel-Release method](../content/methode.md)                                                           |
| `/ons`                                                      | markdown              | [About Robin & Aurinke](../content/about-us.md)                                                                  |
| `/training`                                                 | markdown + components | 307 redirect to `/voluit` (since 2026-12-10); the old markdown sales page is still in the folder but never shown |
| `/workshop`                                                 | markdown              | [Workshops & presentations](../content/workshop.md) for events and organisations                                 |
| `/tips`, `/tips/download`                                   | markdown + form       | [Women's Health lead magnet](../content/lead-magnets.md)                                                         |
| `/test/...`                                                 | svelte                | [Assessment](../content/lead-magnets.md); still live but no longer in the menu                                   |
| `/contact`                                                  | svelte + action       | Contact form → `contact_log` table + `mailHome()`; honeypot field `other`                                        |
| `/info`, `/privacy`, `/disclaimer`, `/algemene-voorwaarden` | markdown              | Info & legal                                                                                                     |
| `[...path]`                                                 | svelte                | Custom 404 page                                                                                                  |

Homepage form actions (`+page.server.ts`): `mailinglist` (Systeme tag `nieuwsbrief`) and `trainingform` (tag `interesse` + notification mail).

### Menu (`menu.yaml`)

Podcast (Springcast, with Spotify/Apple sub-items) · Methode · Training (`/voluit`, highlighted) · Webinar (`ohlijf.systeme.io/webinar-oorzaak-hoofdpijn`) · Workshop · Over ons · Contact.

## `(ds)` Group

Pages built with the [new design system](design-system.md): own layout with `SiteHeader`/`SiteFooter`, loads `$lib/ds/styles.css` instead of `app.css`.

- `/meditatie-veilig` — signup (formerly `/aanmelden`) for the free meditation "Even niet op je hoede" (photo Hero, recognition list + story, sticky Card form with first name + email) → Systeme.io contact with `first_name`, tags `nieuwsbrief` + `meditatie-veilig anders`.
- `/gamechanger` — sales page for the 3-week Game Changer Experience, ported from `ohlijf.systeme.io/gamechanger`. Static page (no form): all CTAs scroll to the offer block (`#aanbod`, so people see the price first); only its "Dit wil ik!" button goes to the Systeme.io order form `game-changer-7dsg43hs` (`ctaUrl`). Prices to pay are shown without euro sign ("199,-"), values with ("€447"); payment and the purchase tag are handled in Systeme.io, not in this repo. Its `+page.ts` returns `{ salespage: true }`, so the `(ds)` layout hides the site header/menu (Robin: no distraction on sales pages); the promo bar carries an unlinked logo instead. Campaign settings (`ctaUrl`, start date, price, value) sit at the top of `+page.svelte`. Since the launch offer ended (2026-11-28) the page has no promo bar or countdowns and shows the regular price €199 (value €447); to run a new timed offer, re-add `Countdown` (see git history of the page). Review screenshots (Hester, Sabine) are kept as images on purpose; only reviews that were plain text on the original (Marcella, Mia) are typed. Photos and icons follow the original placement and live in `static/images/ds/gamechanger/`.
- `/hohoho` — the free 5-day December challenge "Ho, ho, ho, hoofdpijn!" for ADHD women **on its own** (no thank-you), for sharing anywhere. (Until 2026-12-07 this address 301-redirected to `/bedankt-hohoho`; browsers that cached that redirect may still jump there.)
- `/bedankt-hohoho` — **thank-you page after buying the Game Changer** (the Systeme.io order form must redirect here, not to `/hohoho`): a thank-you block (`h1` "Dankjewel voor je aanmelding!", confirmation mail, start 25 January), a short transition line, then the same challenge.
- Both pages render `src/lib/hohoho/HohohoChallenge.svelte` (prop `heading`: `h1` on /hohoho, `h2` below the thank-you), so the challenge copy is edited **once**, there. Their `+page.server.ts` re-export `hohohoLoad` / `hohohoActions` from `src/lib/hohoho/signup.server.ts`. No menu (load returns `salespage: true`). Dark-green hero with the photo of Robin & Aurinke in Christmas hats, a short bit about Robin with her portrait (`static/images/ds/hohoho/`, JPEG only, resized with `sips`). Form (first name + email) → Systeme.io tags `nieuwsbrief` + `hohoho` (2311439; `addOrUpdateContact` skips tag ID 0, for tags that are not set up yet). `telegramUrl` at the top of the component: when set, the success state shows a button to the group, otherwise "check je inbox".
- `/voluit` — sales page (pre-sale) for the renewed training **VOLUIT! naar een leven zonder pijn** (successor of "Ontmasker je Hoofdpijn"; briefly called "New Adventure" at `/new-adventure`), ported from `ohlijf.systeme.io/trainingen` (2026-12-09), no menu (`salespage: true`). Header: dark green, Robin's portrait (`robin-kijkt-weg-ruim_900.jpeg`: a wider, watermark-free crop of the original `OhLijf livedag mei 2026-160.jpg`, Aurinke cropped out; the exported "Robin kijkt weg portret" had a PhotoPad watermark) is shown uncropped at full header height on the left (she looks into the text), with its edges masked into the green; on mobile it sits on top with a fade at the bottom (no logo), "VOLUIT!" huge in Raleway 900 yellow. Typography rule (Robin): all running text has one size (`--text-lg`), emphasis only via bold vs regular; only headings and the name are bigger. "Je doet zó je best, maar..." (2026-12-20) is a list of five recognisable moments with plain peach dots (`marks--dot`, no crosses), followed by one paragraph "Het is niet alleen de pijn die je leven beheerst...". The Trust-Feel-Release blocks were removed: the method is being renewed, so the page speaks of a "vernieuwde methode" and has a section "VOLUIT! Zo ziet de training eruit" with four expectations and the pre-sale reason. **Pre-sale since 2026-12-21 (until Wed 23 Dec 22:00): price block shows `970,-` struck through, `Nu 697,-`, and the button goes to `ohlijf.systeme.io/voluit-pre27`; the interest-list form below is history.** Before that (2026-12-10) people could only join the interest list: the group-training card shows `Prijs 970,-` and a name + email form (`+page.server.ts`, `interesseFormSchema`, Systeme.io tag `interesselijst` 2344841 only) in the price block `#aanmelden`; all yellow CTAs jump there. The Systeme pre-sale order form `voluit-pre27` is not linked (URL kept in a comment for later; an expired copied countdown there once redirected to the old page) and VIP to a Calendly call. Robin is the only coach; Aurinke is left out of copy and images (laptop video edited to show Robin). Images follow the original placement where they still exist: Robin walking right of "Je doet zó je best", woman against tree left of "niet gek, zwak of raar", Robin portrait right of the coach text (bio rewritten by Robin 2026-12-09: ten years of headaches, TU Delft, research), laptop video beside "zo ziet de training eruit". Files in `static/images/ds/voluit/`. Group training: 3 months, 6 online group coachings, starts March 2027 (FAQ). Offer cards are equal height with title, price block and button aligned. Reviews (2026-12-20): two sections ("Oud-deelnemers over de training", "Nog meer enthousiaste deelnemers"), each with the Caveat line "Dit zeiden oud-deelnemers over de voorloper van VOLUIT!", then one longer case (`case1` Anne with Vóór/Na columns, `case2` Femke), then three short typed quotes (`reviews1`/`reviews2`) with optional complaint and "when in the training" line. Edit them in the arrays at the top of `+page.svelte`. Prices without euro sign when paid: `970,-`; VIP `1850,-` (Calendly call).
- `/interesselijst` — interest list for the next round of the renewed headache training (new name not public yet). Short page, no menu (`salespage: true`): dark-green hero "Yes! Ik ga het anders doen." with Robin & Aurinke walking (`ar-lopen`), benefits (first to hear when signups open, early-bird price, free) next to a Card form without title or hint text (Naam + E-mail, `interesseFormSchema`), then a short bit about Robin with her portrait. Photos from the OhLijf is LIVE day (May 2026) (`static/images/ds/interesselijst/`, JPEG via `sips`). Systeme.io tags `nieuwsbrief` + `interesselijst` (2344841).

## `(tools)` Group

- `/rust-aankoop` — `POST` webhook from a Systeme.io funnel (`customer.sale.completed`). Logs into [The Huddle](../integrations/the-huddle.md) and creates the user or adds level `57520`.
- `/og` — dynamic OpenGraph images via `satori` + `@resvg/resvg-js` (`/og/preview` to inspect).
- `/og/stats/*` — legacy proxies to old self-hosted Matomo/Plausible analytics; no longer referenced, candidates for removal.

## Markdown pages

`.md` files are processed by mdsvex and wrapped in `src/lib/layouts/default.svelte`. Supported frontmatter: `titel`, `omschrijving`, `foto` (image name under `static/images`), `fotoPositie`, `sidebar` (default `true`), `testBanner`, `meta`, `style`.
