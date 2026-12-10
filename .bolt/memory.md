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
- **Page vs card contrast**: in the Guest theme, `surface/default` is a warm off-white nearly identical to card white, so the **page background uses `surface/subtle`** (light warm gray, same token set) so white cards visibly stand out — both layouts. Cards use `surface/raised`.
- **Surface backgrounds unified**: all base/structural surfaces (cards, dialogs, sticky footers, inputs, selectors) use `surface/default`. Interactive/status backgrounds (buttons, selected, hover, errors, success) keep their own tokens for meaning/contrast.
- **Density is responsive**: phone below **768px**, tablet/laptop at 768px+, re-evaluated live on resize (covers rotation). All screens work in both layouts.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- **Dialog on phones**: customization Dialog goes **nearly full-screen on phones** (form scrolls independently; controls stay visible). Desktop/tablet unchanged.
- **Header convention**: one top header per step screen — no duplicated heading in content.
- **Compact menu header**: restaurant details left-aligned; cart action upper-right with live item-count badge; category tabs right side beneath it, interactive, wrapping (user dislikes visible overflow on category nav). Tabs right-aligned with the "Go to your order" button immediately right; space below so it doesn't sit on the header underline. Header (incl. cart button) sticks on scroll.
- **Card content aligns with card header**: inner rows (e.g. promo input + Apply) share edges with the card heading.
- **Promo area**: input + Apply on one row aligned to the "Promo code" label; both layouts; Apply shows an "available at checkout" notice.
- **Item card prices**: right-aligned on far edge, top line shared with "Popular" tag (or item name). Both densities, menu and order review.
- **Order review line pricing**: combined line price only — no parenthetical unit price; updates live with stepper. Both densities.
- **Breakdown/total alignment**: all breakdown amounts right-aligned flush to card edge (uniform price column); sticky footer **Total** also right-aligned. Both layouts; values update live.
- **Payment options as buttons**: real Rail buttons; selection via primary brand fill; details folded into labels. "Place order" enables only after selection.
- **Non-interactive affordance rule**: order-progress tabs must not read as buttons — no hover state, neutral cursor, active step keeps bold underline.
- **Inline validation pattern**: system error styling (red border + red helper line); descriptive, actionable, screen-reader-announced messages; errors clear once valid.
- **Fee display**: service-fee line in cart breakdowns. At 0%: "$-.--" in disabled token; fee disclosure disappears from sticky cart bar. Nonzero fees render normally.
- **Visual emphasis**: tertiary button variant is the low-emphasis action styling; user prefers secondary features visually quiet.
- **Reorder card layout**: "Order again" link sits on the card's top row at the far right edge (next to the "Last order" tag), with no separate button row — card is compact with tighter padding in both layouts.

## Decisions, constraints & rationale

- **Page background choice**: cards remained white-on-white because Guest `surface/default` ≈ card white; fixed by using `surface/subtle` for the page background (tokens can't be edited, so a deeper in-system shade was chosen). Applies to both layouts.
- **De-emphasized reorder card**: "Order again" is a quiet tertiary text-style link placed inline at the far right of the card's top row; removing the button row keeps the card vertically compact. Behavior unchanged (fills the order).
- **Shared session across layouts**: cart contents/quantities, current screen/step, tip (incl. "Custom"), payment choice, phone number, and fee percentage carry over across 768px.
- **Dynamic service fee**: single shared fee percentage through all renderers; totals recalc live. Default 12%; resets on reload. Set via gear icon — **top-right in phone layout, bottom-left in tablet/laptop** — opening a settings Dialog with a 0–100 percentage input using standard error validation.
- Screen 1 (menu): restaurant header, compact reorder card, scrollable menu cards with category tabs, customization Dialog (near full-screen on phones), sticky footer cart bar; compact layout uses top-right cart button + count badge.
- **Cart line merging**: identical items combine into one line with a Stepper (capped at 10); repeat adds bump the line; "Order again" pre-fills merged quantities. Lines stay separate only when genuinely different.
- **Drink size pattern**: 16 oz / 24 oz (+$1.25), driven dynamically from item base price.
- **Order review**: step indicator, item cards with combined line pricing, promo area, subtotal/fees/tax/total, pickup-time button; backed by the shared real cart model (stepper removal at zero).
- **Pickup time screen**: readiness estimate, pickup-time selector, phone number field with **blocking validation** before tip (exactly 10 digits, flexible formats, rejects leading 0/1 area codes; error clears when valid).
- **Tip screen**: selectable amounts, custom entry, "No tip", live total updates.
- **Payment screen**: Apple Pay, Visa ending 4471, new credit/debit card, cash at pickup.
- **Confirmation screen**: freshly generated confirmation number (e.g. "LB-482913"), total paid, text-confirmation note. **"Start a new order"** empties the cart and resets the session across both layouts.
- **Alignment via scoped rules** pushing amounts/edges to card boundary rather than left-packed gaps; footer totals handled separately from breakdown rows.

## Open questions & assumptions

- Restaurant identity, real menu data source, and fee/price specifics are placeholders; fee percentage eventually restaurant-configurable.
- Promo code behavior (validation, discounts) not yet defined — UI area exists only.
- Pickup-time confirmation and readiness-estimate logic not yet specified.
- Payment methods and confirmation number/text confirmation are placeholders; no real backend.
- Underlying framework/runtime for consuming the CSS sources remains not fully identified; only the Node static-server launcher is known to work.
- Unresolved: whether compact layout should keep a sticky footer cart bar alongside the top-right cart button.
- Open: whether fee percentage should persist across page reloads (currently session-only).
- Open: whether other dialogs (beyond customization) should also go near full-screen on phones.
- Open: whether other base surfaces (dialogs, sticky footers, inputs) should also shift off `surface/default` now that the page uses `surface/subtle`, and whether high-glare environment needs its own page-background handling.
- Resolved: surfaces flattened to `surface/default` per earlier user request, but page background was subsequently moved to `surface/subtle` to restore card …