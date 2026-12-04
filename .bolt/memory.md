# Project memory

## Product intent & audience

- "Heard" system — restaurant/hospitality order-flow product with Guest (customer, phone-oriented) and Line (kitchen/staff, desktop) modes.
- Currently building the **Guest side only**; Line work is out of scope for now.
- Guest flow is now **five complete steps**: 1) menu/ordering, 2) order review, 3) pickup time, 4) tip, 5) payment, plus a **confirmation screen** after "Place order".

## Brand personality & voice

- System-native, component-driven; practical/operational tone. UI speaks through the design system, not bespoke styling.

## Visual design & UX direction

- **Hard constraint**: build only from `rail/components` and `rail/tokens.css` — no external colors, sizes, spacing, or ad-hoc styles.
- **Color tokens**: Guest = paprika/gold palette; Line = dark cool-gray/indigo (unused for now).
- **Density tiers**: comfortable (phone) and compact — both must exist side by side; all new screens must work in both densities (each preview builds its own copy of a screen).
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- **Header convention**: one top header per step screen — no duplicated heading in the content area.
- **Compact (tablet/laptop) menu header layout**: restaurant details left-aligned; cart action upper-right with live item-count badge; category tabs right side beneath the cart button, full right-side width, interactive, wrapping (no visible scrollbars/overflow) — user dislikes visible overflow on category navigation.
- **Item card price alignment**: prices right-aligned on the far edge of item cards, sharing a top line with the "Popular" tag when present (name below), otherwise the item name. Applies to menu and order review; both densities.
- **Payment options as buttons**: real Rail buttons with shared typography; selection state via primary brand fill; details folded into labels. "Place order" enables only after a method is selected.
- **Non-interactive affordance rule**: order-progress tabs (Review Cart, Pickup Time, Add Tip, Payment) must not read as buttons — hover state disabled, neutral arrow cursor, active step keeps bold underline; they function as a status indicator. Menu category tabs and real buttons keep normal hover/click behavior.
- **Inline validation pattern**: use the design system's built-in error styling (red border + red helper line) for invalid input; error messages are descriptive, actionable, and announced to screen readers; errors clear once the value becomes valid.

## Decisions, constraints & rationale

- Screen 1 (menu): restaurant header, reorder card, scrollable menu cards with category tabs, customization Dialog, sticky footer cart bar, Toast on add, density switcher. Compact replaces sticky footer with the top-right cart button + count badge.
- **Drink size pattern**: sizeable drinks (Horchata, Agua Fresca) share one size set — 16 oz / 24 oz (+$1.25) — driven dynamically from each item's base price.
- **Order review**: step indicator, item cards, promo area, subtotal/fees/tax/total, pickup-time button. Backed by a **shared real cart model**; steppers adjust quantity (removal at zero), special instructions pre-populated; cart badge reflects the shared model.
- **Pickup time screen**: readiness estimate, pickup-time selector, phone number field with **validation**, live cart total, "Add a tip" button, back navigation.
- **Phone number validation (blocking)**: "Add a tip" checks the field before advancing; empty field → "A phone number is required so we can text your order updates."; invalid string → "That doesn't look like a valid phone number. Enter 10 digits, like (302) 867-5309." Requires exactly 10 digits (accepts formats like 302-867-5309, +1 302 867 5309); rejects leading 0/1 area codes (not valid US numbers). Error clears when a valid number is typed. Rationale: prevent bad data from proceeding through checkout.
- **Tip screen**: selectable amounts, custom entry, "No tip" option, live total updates.
- **Payment screen**: Apple Pay, Visa ending 4471, new credit/debit card, cash at pickup.
- **Confirmation screen**: freshly generated confirmation number (e.g. "LB-482913"), total paid, text-confirmation note. **"Start a new order"** empties the cart, resets payment choice, returns to menu.
- **Compact tabs fix**: wider two-column header balance, full-width wrapping tabs instead of auto-sized column / horizontal overflow.
- **Progress-tab hover removal**: scoped no-hover treatment to non-clickable progress tab spans only, to prevent customers assuming they can tap to progress.
- Preview/runtime: Node-based built-in static server (no new packages); preview works, UI code untouched.

## Open questions & assumptions

- Restaurant identity, real menu data source, and fee/price specifics (service fee, tax rates) are placeholders pending user input.
- Promo code behavior (validation, discounts) not yet defined — UI area exists only.
- Pickup-time confirmation and readiness-estimate logic not yet specified.
- Payment methods (Visa 4471, Apple Pay) are placeholder data; confirmation number and "text confirmation" not wired to a real backend.
- Underlying framework/runtime for consuming the CSS sources remains not fully identified; only the Node static-server launcher is known to work.
- Unclear whether compact menu should keep a sticky footer cart bar alongside the top-right cart button, or whether the button fully replaces it in both densities.