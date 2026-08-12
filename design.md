# MyBartender — Design Foundations

## 0. Creative direction (the assumption everything below depends on)

**Personality: confident, warm, slightly moody — like good bar lighting, not like a SaaS dashboard.**

Why this and not the generic vibe-coded default: your requirements doc has two things that matter a lot for tone —
1. The core consumer loop (favorite → "tried it" → "want to try" → follow) is a *collection/habit* mechanic, not a *lookup* mechanic. Apps built around collection (Untappd, Vivino, Letterboxd) succeed visually by feeling like a personal record worth curating, not a search results page.
2. The app is mostly opened at night, in or near a bar. That's a real constraint, not just an aesthetic one — it pushes toward a dark-first theme for actual usability (less glare, preserves night vision), which conveniently also differentiates you from the light, corporate-blue default.

Two modes, one system: consumer discovery should feel exploratory and a little indulgent. Business mode (bar owner analytics) should feel like a serious tool — same visual DNA (same colors, same type family) but calmer, more grid-based, less large photography. Think of it as the same restaurant, different room: the dining room vs. the office out back.

Reference points to anchor on: **Untappd** for the collection/discovery loop, **Resy** for warm editorial restaurant-industry polish, **Cash App's dashboard mode** for how a single brand can pivot to "serious tool" without switching identity. Don't chase any of these literally — they're calibration points, not templates.

---

## 1. Typography

Avoid Inter for everything — not because Inter is bad, but because "safe everywhere" is the same as "identical to every other app." The fix isn't a random font, it's pairing a display face that's *domain-coded* with a body face that's *invisible*.

| Role | Font | Why |
|---|---|---|
| Headings / bar names / cocktail names | **Fraunces** (Google Fonts, variable) | A warm, slightly irregular serif with real personality — it reads as "printed cocktail menu," not "app." That association is doing brand work for free. |
| Body / descriptions / UI labels | **Inter** or **Public Sans** | Body text's job is to disappear so people read *content*, not typography. This is the one place "safe" is correct — you're being intentional about it, which is the actual fix the source article describes, not avoidance of Inter on principle. |
| Numeric data (prices, distances, ratings, business analytics) | **Inter (tabular figures on)** or **JetBrains Mono** for the business dashboard specifically | Numbers in a scannable list (menu prices, a column of stats) need to align vertically. A face without proper tabular lining figures makes columns of numbers look ragged — small detail, big "does this feel built by someone who cared" signal. Using mono specifically in business mode is also a cheap way to make that mode *read* as more technical/serious without changing the color system. |

Suggested type scale (px, since RN works in raw dp not rem):
`caption 13 · body 15 · body-lg 17 · subhead 20 · heading 26 · hero 34`

Keep it to these six sizes. A wider scale doesn't add hierarchy, it just adds inconsistency.

---

## 2. Color system

**Dark theme as the default, not an option.** Reasoning above (night use + lets photography pop), but concretely:

| Token | Value | Use |
|---|---|---|
| `bg-base` | `#16130F` | Screen background — warm near-black, not pure black (pure black next to warm amber causes harsh halation; a brown-black undertone is easier on the eyes and reads as "bar," not "terminal") |
| `bg-surface` | `#221C16` | Cards, sheets, the bottom-sheet list panel |
| `text-primary` | `#F5EFE6` | Primary text — warm off-white, not pure white (softer at night, less glare) |
| `text-secondary` | `#B9AFA0` | Secondary text, timestamps, metadata |
| `accent-primary` | `#D98A3D` | CTAs, active states, the "you searched for this cocktail" pin — amber/copper reads as spirits/aged wood, which is a *domain-relevant* color choice, unlike a gradient that has no connection to what the app actually is |
| `accent-primary-strong` | `#E2A155` | Reserve for large text, icons, filled buttons — see accessibility note below on why this shouldn't be used for small body text |
| `semantic-open` | `#6B8F5A` | "Open now" / happy-hour-active state — muted rather than neon so it stays inside the warm palette |
| `semantic-closed` | `#A5514A` | Closed / unavailable state |
| `data-secondary` | `#5B8A8C` | Second series color in business-mode charts only — a cool muted teal paired against amber gives you two genuinely distinguishable series without breaking the palette |

Business mode uses the same tokens — the "serious tool" feel comes from layout (grid, mono numerals, less photography) rather than a different palette. Swapping colors between modes would make it feel like two different products; that's the wrong signal when a bar owner is the same person who was just using the consumer app.

---

## 3. Layout & spacing

**Spacing scale (px/dp):** `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64`

- **4–8px** — inside a single list item (cocktail name to ingredient line)
- **16–24px** — between cards, between sections
- **32–48px** — around the primary CTA on a bar profile, around hero imagery

**Primary layout pattern: full-bleed map + draggable bottom sheet**, not centered cards with padding. This isn't a stylistic call — it's the pattern users already have muscle memory for from Uber, Airbnb, and Google Maps. Discovery apps that fight this pattern (forcing users into a search-results list as the primary view) make people re-learn navigation for no benefit. Save the centered-card treatment for content that isn't spatial: bar profile detail, cocktail detail, business dashboard.

---

## 4. Hierarchy, screen by screen

The rule from the source material — hierarchy should match the single most important action on the screen — maps cleanly onto your feature list:

- **Map/discovery** — Primary: search bar + map pins (color-code the pin differently when a bar serves the cocktail someone just searched, vs. a generic bar pin). Secondary: filter chips. Tertiary: the list underneath in the bottom sheet.
- **Bar profile** — Primary: hero photo, bar name, and *why it's here* ("serves 3 cocktails you've favorited"). The Navigate/Call CTA should be the single most visually dominant element after the hero — this screen's whole job is getting someone out the door to the bar. Secondary: hours, price tier, tags. Tertiary: full cocktail menu.
- **Cocktail detail** — Primary: photo + name. The "Tried it / Want to try" action should be as prominent as the CTA on the bar profile, because this is the habit-loop screen — it's the one users return to for the collection mechanic, so it needs to feel satisfying to tap, not like a footnote.
- **Business dashboard** — Primary: the 2–3 headline metrics (profile views, search appearances) as large numerals up top. Secondary: trend chart. Tertiary: ranked list of popular cocktails. Resist the urge to make this screen photo-heavy — it's the one place in the app where "boring but scannable" is the correct choice.

---

## 5. Iconography

Keep utility icons (nav, filters, settings) genuinely generic — Phosphor or Lucide is fine here, and that's not a contradiction of the "avoid generic" advice. Icons for *navigation* aren't where brand personality should live; if every icon is trying to be distinctive, nothing is legible at a glance. Typography, color, and photography should carry the personality; icons should carry information, fast.

Where it's worth custom work: **glass-shape icons per cocktail category** (coupe, rocks, highball, martini) instead of a generic "drink" glyph. This is both more useful (it's real information — shape often signals style of drink) and more distinctive, because it's a domain-specific glyph set an off-the-shelf icon library won't have.

---

## 6. Photography treatment

Bar-owner-submitted photos will vary wildly in quality — this is one of the biggest risks to a polished feel, since you don't control the source images. Fix it with a consistent processing rule applied to every uploaded photo, not by asking owners to be better photographers:

- 12px corner radius, consistent aspect ratio crop (don't let owners submit arbitrary ratios)
- A subtle warm color-grade / slight desaturation pass so a fluorescent-lit phone photo and a professional shot land in the same visual family
- A gradient scrim (dark at bottom, transparent at top) under any text overlaid on a hero image, so bar name/CTA stay legible regardless of what's in the photo underneath

---

## 7. Domain-specific component rules

- **Dual rating sources** — your requirements doc has both in-app cocktail reviews and external Google/Yelp aggregate ratings on the same bar profile, and explicitly notes the external ones aren't editable. Visually conflating these two would confuse users about who they're trusting. Give them distinct treatments: internal ratings as filled glass-icons in the accent color, external ratings shown with a small source mark (Google/Yelp logo) — the visual difference *is* the disclosure.
- **Time-boxed filters** ("open now", "happy hour active") — these change state while someone is looking at the screen, which is different from a static filter like price range. A filled/outline toggle state plus a small pulsing dot on active time-boxed filters gives that urgency without needing extra copy.
- **Premium tier marker** — don't build a separate "premium screen" that feels like a paywall wall. A small, consistent champagne/gold badge (a third accent, used only for premium-gated content) lets premium features live inline throughout the app rather than segregated, which reads as an enhancement rather than a nag.

---

## 8. Accessibility (WCAG 2.1 AA, per your non-functional requirements)

The dark theme + amber accent combination needs a specific caveat: **amber accents are usually not high-contrast enough for small text on a dark background.** Reserve `accent-primary` / `accent-primary-strong` for large text (18px+/bold 14px+), icons, and filled buttons, where the 3:1 non-text/large-text threshold applies. For small body text, stick to `text-primary` / `text-secondary`. Run the actual token pairs through a contrast checker once you've implemented them — the hex values above are a reasoned starting point, not a guarantee.

---

## 9. Condensed design brief (for pasting into build prompts)

> Build this screen for MyBartender, a cocktail-discovery app with a warm, moody, craft-bar personality (think Untappd's collection mechanic crossed with Resy's editorial polish) — not a generic SaaS look. Use Fraunces for headings and Inter for body/UI text, with tabular numerals for prices and stats. Dark theme by default: background #16130F, surface #221C16, primary text #F5EFE6, accent #D98A3D (warm amber/copper — CTAs and active states only, never small body text). Spacing scale: 4/8/12/16/24/32/48px — tight within list items, generous around primary CTAs. Hierarchy should center on the single main action of the screen (navigate to a bar, log a cocktail as tried, understand a stat) rather than treating all elements as equal.
