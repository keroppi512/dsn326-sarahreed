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
- **Density tiers**: comfortable (phone) and compact — both must exist side by side; all new screens must work in both densities.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- **Header convention**: one top header per step screen — no duplicated heading in the content area (e.g. compact menu has no duplicate "Menu" heading).
- **Compact (tablet/laptop) menu header layout** (per reference screenshots): restaurant details left-aligned; **cart action in the upper-right corner with a live item-count badge**; **category tabs on the right side beneath the cart button**, full right-side width, interactive buttons. Saves vertical space for menu items. Functions unchanged.
- **Compact tabs sizing preference**: tabs area should be expanded both vertically and horizontally so **no scrollbars are visible** — tabs wrap instead of scrolling horizontally; user dislikes visible overflow on category navigation.
- **Item card price alignment**: prices right-aligned on the far edge of item cards, sharing a top line with whatever leads the card — the "Popular" tag when present (name below), otherwise the item name itself. Applies to menu and order review; both densities.
- **Payment options as buttons** (user preference): payment methods rendered as real Rail buttons with shared button typography; selection state via primary brand fill; details (e.g. "Fastest", "Saved on this phone") folded into button labels. "Place order" enables only after a method is selected.

## Decisions, constraints & rationale

- Screen 1 (menu): restaurant header, reorder card, scrollable menu cards with category tabs, customization Dialog, sticky footer cart bar, Toast on add, density switcher. Compact layout replaces sticky footer cart bar with the top-right cart button + count badge.
- **Drink size pattern**: sizeable drinks (Horchata, Agua Fresca) share the same size option set — 16 oz / 24 oz (+$1.25) — driven dynamically from each item's own base price rather than duplicated per-item config.
- **Order review**: step indicator, item cards, promo area, subtotal/fees/tax/total, pickup-time button. Backed by a **shared real cart model**; steppers adjust quantity (removal at zero), special instructions pre-populated from customization. Cart count badge reflects this shared model.
- **Pickup time screen**: readiness estimate, pickup-time selector, phone number field, live-synced cart total, "Add a tip" button, back navigation.
- **Tip screen**: selectable tip amounts, custom tip entry, "No tip" option, live total updates.
- **Payment screen**: Apple Pay, Visa ending 4471, new credit/debit card, cash at pickup.
- **Confirmation screen**: order placed state, freshly generated confirmation number (e.g. "LB-482913"), total paid, note about a text confirmation. **"Start a new order"** empties the cart, resets payment choice, and returns to the menu.
- **Compact tabs fix**: replaced the auto-sized right column / horizontal-overflow tabs with a wider two-column header balance, full-width tabs, and wrapping behavior so the navigation grows in both directions instead of scrolling.
- Preview/runtime: Node-based built-in static server (no new packages); preview works, UI code untouched.

## Open questions & assumptions

- Restaurant identity, real menu data source, and fee/price specifics (service fee, tax rates) are placeholders pending user input.
- Promo code behavior (validation, discounts) not yet defined — UI area exists only.
- Pickup-time confirmation, phone number validation, and readiness-estimate logic not yet specified.
- Payment methods (Visa 4471, Apple Pay) are placeholder data; confirmation number and "text confirmation" are placeholder behavior, not wired to a real backend.
- Underlying framework/runtime for consuming the CSS sources remains not fully identified; only the Node static-server launcher is known to work here.
- Unclear whether the compact menu should keep a sticky footer cart bar alongside the new top-right cart button, or whether the top-right button fully replaces it in both densities.