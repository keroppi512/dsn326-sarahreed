# Project memory

## Product intent & audience

- "Heard" system — restaurant/hospitality order-flow product with Guest (customer, phone-oriented) and Line (kitchen/staff, desktop) modes.
- Currently building the **Guest side only**; Line work is out of scope for now.
- Flow built screen-by-screen across sequential chats; Screen 1 (menu/ordering screen) is done. More screens follow.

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
- Preview/runtime: the launcher originally relied on Python networking, which is unavailable in this environment. Replaced with a Node-based built-in static server (no new packages); project now starts and preview works. UI code untouched by this fix.

## Open questions & assumptions

- "Go to order" destination screen not yet defined — expected as the next chat in the flow.
- Restaurant identity, real menu data source, and fee/price specifics are placeholders pending user input.
- Underlying framework/runtime for consuming the CSS sources remains not fully identified; only the Node static-server launcher is known to work here.