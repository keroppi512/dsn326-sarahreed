# Project memory

## Product intent & audience

- "Heard" system — restaurant/hospitality order-flow product with Guest (customer, phone-oriented) and Line (kitchen/staff, desktop) modes.
- Currently building the **Guest side only**; Line work is out of scope for now.
- Guest flow is **five complete steps**: 1) menu/ordering, 2) order review, 3) pickup time, 4) tip, 5) payment, plus a **confirmation screen** after "Place order".

## Brand personality & voice

- System-native, component-driven; practical/operational tone. UI speaks through the design system, not bespoke styling.

## Visual design & UX direction

- **Hard constraint**: build only from `rail/components` and `rail/tokens.css` — no external colors, sizes, spacing, or ad-hoc styles.
- **Color tokens**: Guest = paprika/gold palette; Line = dark cool-gray/indigo (unused for now).
- **Density is responsive, not manual**: layout chosen automatically from window width — phone below **768px**, tablet/laptop at 768px+ — re-evaluated live on resize (covers device rotation). All screens work in both layouts.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- **Header convention**: one top header per step screen — no duplicated heading in the content area.
- **Compact menu header layout**: restaurant details left-aligned; cart action upper-right with live item-count badge; category tabs right side beneath the cart button, interactive, wrapping (user dislikes visible overflow on category navigation).
- **Cart button + tabs alignment**: in the header row, tabs stay right-aligned with the "Go to your order" button immediately to their right (adjacent to the Drinks tab); the button has a bit of space below it so it doesn't sit on the header underline. Header (incl. cart button) sticks on scroll.
- **Card content aligns with card header**: inner content rows (e.g. promo input + Apply button) should share edges with the card's heading above — established pattern via the promo row restructure.
- **Promo area**: input and Apply button sit together on one row, edges aligned with the "Promo code" label; both layouts. Apply shows an "available at checkout" notice.
- **Item card price alignment**: prices right-aligned on the far edge of item cards, sharing a top line with the "Popular" tag when present, otherwise the item name. Both densities, menu and order review.
- **Order review line pricing**: item cards show only the combined line price (e.g. "$8.50" for qty 2) — no parenthetical unit price; updates live with the stepper. Both densities.
- **Breakdown/total price alignment**: all price amounts in breakdown cards (subtotal, service fee, tax, payment-screen rows) right-aligned flush to the card's right edge, forming a uniform price column. The big **Total** in the sticky footer bar (cart, pickup, tip, payment screens) is also right-aligned. Both layouts; values update live.
- **Payment options as buttons**: real Rail buttons with shared typography; selection state via primary brand fill; details folded into labels. "Place order" enables only after a method is selected.
- **Non-interactive affordance rule**: order-progress tabs must not read as buttons — no hover state, neutral arrow cursor, active step keeps bold underline; status indicator only.
- **Inline validation pattern**: design system error styling (red border + red helper line); descriptive, actionable, screen-reader-announced messages; errors clear once valid.
- **Fee breakdown display**: service-fee line in cart breakdowns. At 0% fee: amount shows "$-.--", fee line in disabled color token; fee disclosure line on the sticky cart bar disappears entirely. Nonzero fees render normally.

## Decisions, constraints & rationale

- **Shared session across layouts**: cart contents/quantities, current screen/checkout step, tip selection (including "Custom"), payment choice, phone number, and fee percentage all carry over across 768px. Rationale: rotation/resizing must preserve everything.
- **Dynamic service fee**: fee percentage is a single shared value threaded through all screen renderers; totals and fee lines recalculate live in both layouts. Default 12%; resets on reload (not persisted). Set via a gear icon — **top-right in phone layout, bottom-left in tablet/laptop layout** — opening a settings Dialog with a 0–100 percentage input using standard red error validation.
- Screen 1 (menu): restaurant header, reorder card, scrollable menu cards with category tabs, customization Dialog, sticky footer cart bar; compact layout uses top-right cart button + count badge.
- **Cart line merging**: identical items combine into a single cart line with the quantity in the item's Stepper. Repeat adds bump the existing line's stepper (capped at 10); "Order again" pre-fills merged quantities. Lines stay separate only when they genuinely differ (size, add-ons, special instructions).
- **Drink size pattern**: sizeable drinks share one size set — 16 oz / 24 oz (+$1.25) — driven dynamically from each item's base price.
- **Order review**: step indicator, item cards with combined line pricing, promo area, subtotal/fees/tax/total, pickup-time button. Backed by the shared real cart model; steppers adjust quantity (removal at zero).
- **Pickup time screen**: readiness estimate, pickup-time selector, phone number field with **blocking validation** before advancing to tip. Requires exactly 10 digits (accepts formats like 302-867-5309, +1 302 867 5309); rejects leading 0/1 area codes. Error clears when valid.
- **Tip screen**: selectable amounts, custom entry, "No tip" option, live total updates.
- **Payment screen**: Apple Pay, Visa ending 4471, new credit/debit card, cash at pickup.
- **Confirmation screen**: freshly generated confirmation number (e.g. "LB-482913"), total paid, text-confirmation note. **"Start a new order"** empties the cart and resets the whole session across both layouts.
- **Alignment implemented via scoped rules** pushing amounts/edges to the card boundary rather than left-packed gaps; footer totals handled separately from breakdown rows.

## Open questions & assumptions

- Restaurant identity, real menu data source, and fee/price specifics are placeholders pending user input. Fee percentage is admin-testable via the gear dialog; eventually restaurant-configurable.
- Promo code behavior (validation, discounts) not yet defined — UI area exists only; Apply currently shows an "available at checkout" notice.
- Pickup-time confirmation and readiness-estimate logic not yet specified.
- Payment methods and confirmation number/text confirmation are placeholders; no real backend.
- Underlying framework/runtime for consuming the CSS sources remains not fully identified; only the Node static-server launcher is known to work.
- Unresolved: whether compact layout should keep a sticky footer cart bar alongside the top-right cart button.
- Open: whether fee percentage should persist across page reloads (currently session-only).