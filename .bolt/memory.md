# Project memory

## Product intent & audience

- "Heard" system — restaurant/hospitality order-flow product with Guest (customer, phone-oriented) and Line (kitchen/staff, desktop) modes.
- Currently building the **Guest side only**; Line work is out of scope for now.
- Flow being built screen-by-screen across sequential chats; Screen 1 (menu/ordering screen) is done. More screens follow.

## Brand personality & voice

- System-native, component-driven; practical/operational tone. UI speaks through the design system, not bespoke styling.

## Visual design & UX direction

- **Hard constraint**: build only from `rail/components` and `rail/tokens.css` — no external colors, sizes, spacing, or ad-hoc styles.
- **Color tokens**: Guest = paprika/gold palette; Line = dark cool-gray/indigo (unused for now).
- **Density tiers**: comfortable (phone) and compact — both versions of the Guest build must exist side by side; density switching via tokens/classes.
- **Environment variants**: standard, high-glare. Token categories: color, density, environment, radius, elevation, icon size.
- **Components in use**: Card, ListRow, Dialog, Select, Checkbox, Input, Stepper, Tabs, Button, Toast, Badge, Ticket, Logo; header/sections/stack/inline layout helpers.
- Prefer composing existing components/token classes over new CSS.

## Decisions, constraints & rationale

- Screen 1 (Guest menu) spec, implemented in both densities:
  - Top: restaurant name, address, order-completion time (speed estimate).
  - Reorder card showing the user's last order with reorder action.
  - Scrollable menu of real menu items as cards; category tabs.
  - Item click → customization Dialog: Select options, Checkbox add-ons, special-instructions Input, quantity Stepper; Cancel / Add-to-cart actions.
  - Sticky footer: item count, price, disclaimer with restaurant/service fee, "Go to order" button.
  - Toast confirmation on add.
- Density switcher included at top to toggle comfortable/compact builds.
- Rationale: consistency with the Heard design system; persona/density changes are token-driven, never bespoke.

## Open questions & assumptions

- "Go to order" destination screen not yet defined — expected as the next chat in the flow.
- Restaurant identity, real menu data source, and fee/price specifics are placeholders pending user input.
- Framework/runtime for consuming the CSS sources is still unknown.
- Assumed domain is restaurant/hospitality (Guest/Line/Ticket terms) — confirmed in practice by the menu/order flow.