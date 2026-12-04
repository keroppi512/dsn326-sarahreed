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
- **Density is responsive, not manual**: the Comfortable/Compact toggles were removed. Layout is chosen automatically from window width — phone layout below **768px**, tablet/laptop layout at 768px+ — re-evaluated live on resize (covers device rotation). All screens must work in both layouts.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- **Header convention**: one top header per step screen — no duplicated heading in the content area.
- **Compact menu header layout**: restaurant details left-aligned; cart action upper-right with live item-count badge; category tabs right side beneath the cart button, full right-side width, interactive, wrapping (user dislikes visible overflow on category navigation).
- **Item card price alignment**: prices right-aligned on the far edge of item cards, sharing a top line with the "Popular" tag when present, otherwise the item name. Both densities, menu and order review.
- **Order review line pricing**: item cards show only the combined line price (e.g. "$8.50" for qty 2) — **no parenthetical unit price**; updates live with the stepper. Both densities.
- **Payment options as buttons**: real Rail buttons with shared typography; selection state via primary brand fill; details folded into labels. "Place order" enables only after a method is selected.
- **Non-interactive affordance rule**: order-progress tabs (Review Cart, Pickup Time, Add Tip, Payment) must not read as buttons — no hover state, neutral arrow cursor, active step keeps bold underline; status indicator only.
- **Inline validation pattern**: design system error styling (red border + red helper line); descriptive, actionable, screen-reader-announced messages; errors clear once valid.

## Decisions, constraints & rationale

- Screen 1 (menu): restaurant header, reorder card, scrollable menu cards with category tabs, customization Dialog, sticky footer cart bar, Toast on add. Compact layout replaces sticky footer with top-right cart button + count badge.
- **Cart line merging**: identical items combine into a single cart line with the quantity in the item's Stepper — no duplicate rows. Repeat adds bump the existing line's stepper (capped at 10); "Order again" pre-fills merged quantities. Lines stay separate only when they genuinely differ (size, add-ons, special instructions). Rationale: cleaner cart, less noise.
- **Drink size pattern**: sizeable drinks share one size set — 16 oz / 24 oz (+$1.25) — driven dynamically from each item's base price.
- **Order review**: step indicator, item cards with combined line pricing, promo area, subtotal/fees/tax/total, pickup-time button. Backed by a **shared real cart model**; steppers adjust quantity (removal at zero); cart badge reflects the shared model.
- **Pickup time screen**: readiness estimate, pickup-time selector, phone number field with **blocking validation** before advancing to tip. Requires exactly 10 digits (accepts formats like 302-867-5309, +1 302 867 5309); rejects leading 0/1 area codes. Error clears when valid.
- **Tip screen**: selectable amounts, custom entry, "No tip" option, live total updates.
- **Payment screen**: Apple Pay, Visa ending 4471, new credit/debit card, cash at pickup.
- **Confirmation screen**: freshly generated confirmation number (e.g. "LB-482913"), total paid, text-confirmation note. **"Start a new order"** empties the cart, resets payment choice, returns to menu.
- Preview/runtime: Node-based built-in static server (no new packages); UI code untouched.

## Open questions & assumptions

- Restaurant identity, real menu data source, and fee/price specifics are placeholders pending user input.
- Promo code behavior (validation, discounts) not yet defined — UI area exists only.
- Pickup-time confirmation and readiness-estimate logic not yet specified.
- Payment methods and confirmation number/text confirmation are placeholders; no real backend.
- Underlying framework/runtime for consuming the CSS sources remains not fully identified; only the Node static-server launcher is known to work.
- **Cart state across breakpoint crossing**: each layout renders its own screen copy, so cart contents do not carry over when resizing across 768px. User was offered sharing one cart model between the two copies — awaiting decision.
- Unresolved from earlier: whether compact layout should keep a sticky footer cart bar alongside the top-right cart button.