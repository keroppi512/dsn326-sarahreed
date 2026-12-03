# Project memory

## Product intent & audience

- "Heard" system — restaurant/hospitality order-flow product with Guest (customer, phone-oriented) and Line (kitchen/staff, desktop) modes.
- Currently building the **Guest side only**; Line work is out of scope for now.
- Flow built screen-by-screen across sequential chats; Screen 1 (menu/ordering) and order review done. **Step 2: Pickup time screen** now also done. More screens may follow.

## Brand personality & voice

- System-native, component-driven; practical/operational tone. UI speaks through the design system, not bespoke styling.

## Visual design & UX direction

- **Hard constraint**: build only from `rail/components` and `rail/tokens.css` — no external colors, sizes, spacing, or ad-hoc styles.
- **Color tokens**: Guest = paprika/gold palette; Line = dark cool-gray/indigo (unused for now).
- **Density tiers**: comfortable (phone) and compact — both versions must exist side by side; density switching via tokens/classes.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- Prefer composing existing components/token classes over new CSS.

## Decisions, constraints & rationale

- Screen 1 (Guest menu) implemented in both densities:
  - Top: restaurant name, address, order-completion time; reorder card with last order.
  - Scrollable menu cards with category tabs; item click → customization Dialog (Select options, Checkbox add-ons, special-instructions Input, quantity Stepper; Cancel / Add to cart).
  - Sticky footer: item count, price, fee disclaimer, "Go to order" button; Toast on add; density switcher at top.
- **Order review screen** (reached via "Go to your order"):
  - Step indicator, item cards, promo code area, subtotal, service fee, tax, total, pickup-time button.
  - Backed by a **shared real cart model** used by both menu and order view — cards reflect actual cart items, quantities, add-ons, and saved special instructions.
  - Stepper on each card increases/decreases quantity (removal at zero allowed); special-instructions field pre-populated from what the user entered during customization.
- **Step 2: Pickup time screen** (reached via "Choose a pickup time" button):
  - Contains readiness estimate, pickup-time selector, phone number field, current cart total, and "Add a tip" button.
  - "Back" button returns to the order review screen.
  - Cart total is **synchronized live** with the shared cart model — reflects changes made on the order review screen.
- Preview/runtime: original Python-based launcher replaced with a Node-based built-in static server (no new packages); preview works, UI code untouched.

## Open questions & assumptions

- Restaurant identity, real menu data source, and fee/price specifics (service fee, tax rates) are placeholders pending user input.
- Promo code behavior (validation, discounts) not yet defined — UI area exists only.
- Pickup-time selection behavior (confirming/advancing to next step) not yet specified — Step 2 ends at "Add a tip"; destination beyond that is undefined.
- Tip flow, phone number validation, and readiness-estimate logic not yet specified.
- Underlying framework/runtime for consuming the CSS sources remains not fully identified; only the Node static-server launcher is known to work here.