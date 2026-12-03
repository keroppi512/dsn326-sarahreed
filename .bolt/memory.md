# Project memory

## Product intent & audience

- "Heard" system — restaurant/hospitality order-flow product with Guest (customer, phone-oriented) and Line (kitchen/staff, desktop) modes.
- Currently building the **Guest side only**; Line work is out of scope for now.
- Sequential screen-by-screen flow: menu/ordering (Screen 1), order review, **Step 2 pickup time**, and **Step 3 tip screen** now done. More screens may follow.

## Brand personality & voice

- System-native, component-driven; practical/operational tone. UI speaks through the design system, not bespoke styling.

## Visual design & UX direction

- **Hard constraint**: build only from `rail/components` and `rail/tokens.css` — no external colors, sizes, spacing, or ad-hoc styles.
- **Color tokens**: Guest = paprika/gold palette; Line = dark cool-gray/indigo (unused for now).
- **Density tiers**: comfortable (phone) and compact — both must exist side by side; density switching via tokens/classes.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- Prefer composing existing components/token classes over new CSS.
- **Header convention**: one top header per step screen — do not duplicate a second heading in the content area (established on tip screen).

## Decisions, constraints & rationale

- Screen 1 (Guest menu) in both densities: restaurant header, reorder card, scrollable menu cards with category tabs, customization Dialog, sticky footer cart bar, Toast on add, density switcher.
- **Order review screen**: step indicator, item cards, promo area, subtotal/fees/tax/total, pickup-time button. Backed by a **shared real cart model** used by both menu and order view; steppers adjust quantity (removal at zero), special instructions pre-populated from customization.
- **Step 2 pickup time screen**: readiness estimate, pickup-time selector, phone number field, live-synced cart total, "Add a tip" button, Back to order review.
- **Step 3 tip screen** (via "Add a tip"):
  - Single top header only (no second "Add a tip" heading in content).
  - Selectable tip amounts, custom tip entry, "No tip" option, live total updates, Back navigation.
  - "Go to payment" button currently ends in a payment-handoff message; real payment flow not yet built.
- Preview/runtime: Node-based built-in static server (no new packages); preview works, UI code untouched.

## Open questions & assumptions

- Restaurant identity, real menu data source, and fee/price specifics (service fee, tax rates) are placeholders pending user input.
- Promo code behavior (validation, discounts) not yet defined — UI area exists only.
- Pickup-time selection confirmation behavior not yet specified.
- Phone number validation and readiness-estimate logic not yet specified.
- Tip screen's "Go to payment" destination/payment flow is undefined beyond the handoff message.
- Underlying framework/runtime for consuming the CSS sources remains not fully identified; only the Node static-server launcher is known to work here.