# Project memory

## Product intent & audience

- "Heard" system — restaurant/hospitality order-flow product with Guest (customer, phone-oriented) and Line (kitchen/staff, desktop) modes.
- Currently building the **Guest side only**; Line work is out of scope for now.
- Guest flow is **five complete steps**: 1) menu/ordering, 2) order review, 3) pickup time, 4) tip, 5) payment, plus a **confirmation screen** after "Place order".

## Brand personality & voice

- System-native, component-driven; practical/operational tone. UI speaks through the design system, not bespoke styling.

## Visual design & UX direction

- **Hard constraint**: build only from `rail/components` and `rail/tokens.css` — no external colors, sizes, spacing, or ad-hoc styles. Token values cannot be edited.
- **Color tokens**: Guest = paprika/gold palette; Line = dark cool-gray/indigo (unused for now).
- **Page background**: `surface/default` (cards on `surface/raised`); interactive/status backgrounds keep their own tokens.
- **Density is responsive**: phone below **768px**, tablet/laptop at 768px+, re-evaluated live on resize. All screens work in both layouts.
- **Target sizes are environment-controlled, not density-controlled** (clarified to user): standard environment = 44px minimum / 48px comfortable targets in both densities; only high-glare (Line, unused) raises them to 56/64px.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- Customization Dialog goes **nearly full-screen on phones** (form scrolls independently); desktop/tablet unchanged.
- **Header convention**: one top header per step screen — no duplicated heading in content.
- **Compact menu header**: restaurant details left; cart action upper-right with live count badge; wrapping right-aligned category tabs beside "Go to your order" button; header sticks on scroll.
- Card inner content aligns with card header edges; item-card prices right-aligned on far edge sharing top line with "Popular" tag (both densities, menu + review).
- Order review shows combined line price only, live-updating with stepper; breakdown amounts and sticky-footer Total right-aligned flush to card edge.
- Payment options are buttons with primary brand fill; details folded into labels; "Place order" enables only after selection.
- **Non-interactive affordance rule**: order-progress tabs must not read as buttons — no hover state, neutral cursor, active step keeps bold underline.
- **Inline validation pattern**: red border + red helper line; descriptive, actionable, screen-reader-announced; errors clear once valid.
- Fee line in breakdowns; at 0%: "$-.--" in disabled token, disclosure hidden from sticky bar.
- Tertiary button is the low-emphasis styling; secondary features visually quiet (reorder = quiet tertiary link on card top row far right).
- Gear-icon settings dialog contains an **abandonment funnel readout**: distinct-session counts per step, placed-vs-abandoned summary; refreshes on dialog open; shows a message if tracking backend is unavailable. Fee control in same dialog.
- Settings access is **password-gated**: gear icon opens a "Staff access" Dialog (password field, error line for wrong entry, Cancel/X/backdrop/Escape exits); correct password opens settings. Client-side only — a deterrent, not real security. No stored password values in memory.
- **Offline banner**: persistent warning toast-style banner (no dismiss, no auto-dismiss) near top of screen while offline: "You're offline. Your order is safe — we'll reconnect automatically." Hidden on reconnect; shows immediately if page loads offline. Floats above sticky cart bar. Built via Toast styling with a dedicated region before the script tags (build swaps CDN path to bundled copy — anchor at source, not output).

## Decisions, constraints & rationale

- **Pickup time options**: enabled with placeholder options (asap, 30 min, 1 hr, today 5:30/6:00 PM); helper text notes times are estimates; selection syncs across layouts.
- Page background history: cards flattened to `surface/default`, page briefly `surface/subtle`, reverted to `surface/default` at user request.
- **Shared session across layouts**: cart/quantities, current screen/step, tip (incl. custom), pickup time, phone number, and fee percentage carry across 768px.
- **Dynamic service fee**: single shared percentage through all renderers; default 12%; session-only (resets on reload); set via settings Dialog. **Cap is 18** — helper text, input limit, and save validation all enforce 0–18 whole numbers.
- Screen 1 (menu): restaurant header, compact reorder card, scrollable menu cards with category tabs, customization Dialog, sticky footer cart bar.
- **Cart line merging**: identical items merge into one Stepper line (cap 10); "Order again" pre-fills merged quantities. Drink sizes: 16 oz / 24 oz (+$1.25) from base price.
- Pickup-time screen: readiness estimate, phone field with **blocking validation** before tip (exactly 10 digits, flexible formats, rejects leading 0/1 area codes).
- Tip screen: selectable amounts, custom entry, "No tip", live totals. Payment: Apple Pay, Visa ending 4471, new card, cash.
- Confirmation: generated number (e.g. "LB-482913"), total paid, text-confirmation note. "Start a new order" resets session and starts a **new tracking session**.
- **Abandonment tracking (Supabase)**: every step arrival recorded under an anonymous session id; leaving before completion marks the last step abandoned. Funnel report in settings dialog. Env keys injected at serve/build time; tracker exposes `STEP_ORDER`; "Start a new order" triggers `startNewSession`.
- **Tracking reliability fix**: Supabase client library **bundled with the app** (external CDN script removed; config injection kept) in dev server and build, plus a guard so library failure can't crash the page. Republish required to take effect.
- **Funnel count dedupe fix**: report counts **distinct sessions per step** (older duplicate rows remain; counts self-correct). Republish required.
- Alignment achieved via scoped rules pushing amounts to card edges, not left-packed gaps.
- **Offline detection**: implemented per approved proposal — browser online/offline events toggle the banner. Known limitation (user informed): device-only signal, can't detect "Wi-Fi connected but internet down" cases. Republish needed to go live.

## Open questions & assumptions

- Restaurant identity, real menu data source, fee/price specifics are placeholders; fee eventually restaurant-configurable.
- Promo code behavior not yet defined — UI area exists only.
- Pickup-time options, readiness estimate, payment methods, confirmation number/text are placeholders; no real backend beyond Supabase tracking.
- Unresolved: whether compact layout keeps sticky footer cart bar alongside top-right cart button.
- Open: fee persistence across reloads (currently session-only); other dialogs going near full-screen on phones; high-glare page-background handling.
- Open: whether the password gate should be hardened server-side if it ever protects something sensitive; user informed of client-side limitation.
- Awaiting user confirmation that tracking, corrected funnel counts, the password gate, the 18% fee cap, and the new offline banner work after republish; if "not connected" persists, suspect browser-level blocking (e.g. privacy extension on the Supabase domain).