# Project memory

## Product intent & audience

- "Heard" system — restaurant/hospitality order-flow product with Guest (customer, phone-oriented) and Line (kitchen/staff, desktop) modes.
- Currently building the **Guest side only**; Line work is out of scope for now.
- Guest flow is **five complete steps**: 1) menu/ordering, 2) order review, 3) pickup time, 4) tip, 5) payment, plus a **confirmation screen** after "Place order".

## Brand personality & voice

- System-native, component-driven; practical/operational tone. UI speaks through the design system, not bespoke styling.

## Visual design & UX direction

- **Hard constraint**: build only from `rail/components` and `rail/tokens.css` — no external colors, sizes, spacing, or ad-hoc styles. Token values themselves cannot be edited.
- **Color tokens**: Guest = paprika/gold palette; Line = dark cool-gray/indigo (unused for now).
- **Page background**: `surface/default` (cards on `surface/raised`); cards read mostly via border/shadow.
- **Surface backgrounds unified**: base/structural surfaces (page, cards, dialogs, sticky footers, inputs, selectors) use `surface/default`; interactive/status backgrounds keep their own tokens.
- **Density is responsive**: phone below **768px**, tablet/laptop at 768px+, re-evaluated live on resize (covers rotation). All screens work in both layouts.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- **Dialog on phones**: customization Dialog goes **nearly full-screen on phones** (form scrolls independently). Desktop/tablet unchanged.
- **Header convention**: one top header per step screen — no duplicated heading in content.
- **Compact menu header**: restaurant details left-aligned; cart action upper-right with live item-count badge; category tabs right side beneath, interactive, wrapping, right-aligned next to the "Go to your order" button; header sticks on scroll.
- **Card content aligns with card header**: inner rows share edges with the card heading.
- **Promo area**: input + Apply on one row aligned to the label; Apply shows an "available at checkout" notice.
- **Item card prices**: right-aligned on far edge, top line shared with "Popular" tag. Both densities, menu and order review.
- **Order review line pricing**: combined line price only; updates live with stepper. Both densities.
- **Breakdown/total alignment**: breakdown amounts right-aligned flush to card edge; sticky footer **Total** also right-aligned; live updates.
- **Payment options as buttons**: selection via primary brand fill; details folded into labels; "Place order" enables only after selection.
- **Non-interactive affordance rule**: order-progress tabs must not read as buttons — no hover state, neutral cursor, active step keeps bold underline.
- **Inline validation pattern**: red border + red helper line; descriptive, actionable, screen-reader-announced messages; errors clear once valid.
- **Fee display**: service-fee line in breakdowns; at 0%: "$-.--" in disabled token, disclosure hidden from sticky bar.
- **Visual emphasis**: tertiary button variant is the low-emphasis styling; secondary features visually quiet.
- **Reorder card**: "Order again" quiet tertiary link on the card's top row far right (next to "Last order" tag), no button row, both layouts.
- **Pickup-time dropdown**: enabled custom select with real options (as soon as possible, in 30 min, in 1 hr, today 5:30 PM, today 6:00 PM); helper text notes times are estimates.

## Decisions, constraints & rationale

- **Pickup time options**: previously a disabled dropdown; user asked to enable it and add options when none existed. Options are placeholder relative/absolute times; selection updates field, stays selected, and syncs across layouts.
- **Page background history**: cards flattened to `surface/default`, page briefly `surface/subtle`, then reverted to `surface/default` at user request.
- **De-emphasized reorder card**: tertiary link inline on top row; behavior unchanged (fills the order).
- **Shared session across layouts**: cart/quantities, current screen/step, tip (incl. custom), pickup time selection, payment choice, phone number, and fee percentage carry across 768px.
- **Dynamic service fee**: single shared percentage through all renderers; default 12%; resets on reload. Set via gear icon — top-right phone, bottom-left tablet/laptop — in a settings Dialog with 0–100 input and standard validation.
- Screen 1 (menu): restaurant header, compact reorder card, scrollable menu cards with category tabs, customization Dialog, sticky footer cart bar; compact layout uses top-right cart button + count badge.
- **Cart line merging**: identical items merge into one Stepper line (cap 10); "Order again" pre-fills merged quantities.
- **Drink size pattern**: 16 oz / 24 oz (+$1.25), driven from item base price.
- **Order review**: step indicator, item cards with combined pricing, promo area, subtotal/fees/tax/total, pickup-time button; backed by shared real cart model.
- **Pickup time screen**: readiness estimate, enabled pickup-time selector (see above), phone number field with **blocking validation** before tip (exactly 10 digits, flexible formats, rejects leading 0/1 area codes).
- **Tip screen**: selectable amounts, custom entry, "No tip", live total updates.
- **Payment screen**: Apple Pay, Visa ending 4471, new card, cash at pickup.
- **Confirmation screen**: generated confirmation number (e.g. "LB-482913"), total paid, text-confirmation note. "Start a new order" resets session across both layouts.
- **Alignment via scoped rules** pushing amounts to card edges rather than left-packed gaps.

## Open questions & assumptions

- Restaurant identity, real menu data source, fee/price specifics are placeholders; fee eventually restaurant-configurable.
- Promo code behavior not yet defined — UI area exists only.
- **Pickup-time options are placeholders** — real availability logic/backend TBD; readiness-estimate logic unspecified.
- Payment methods and confirmation number/text are placeholders; no real backend.
- Underlying framework/runtime for consuming the CSS sources not fully identified; Node static-server launcher works.
- Unresolved: whether compact layout should keep a sticky footer cart bar alongside the top-right cart button.
- Open: whether fee percentage should persist across reloads (currently session-only).
- Open: whether other dialogs (beyond customization) should go near full-screen on phones.
- Open: whether high-glare environment needs its own page-background handling now that page background is `surface/default`.