# Project memory

## Product intent & audience

- "Heard" system — appears to be a restaurant/hospitality order-flow product.
- Two primary personas/modes:
  - **Guest**: customer-facing, phone-oriented experience.
  - **Line**: kitchen/staff-facing, desktop-oriented experience.
- Mode switching is a CSS class change; both modes draw from the same token set.

## Brand personality & voice

- System-native, component-driven; UI speaks in the voice of the design system rather than custom styling.
- Practical and operational (tickets, orders, line work) rather than marketing-oriented.

## Visual design & UX direction

- **Allowed build sources (hard constraint)**: only `rail/components` and `rail/tokens.css`. No external colors, sizes, spacing, or ad-hoc styles.
- **Color tokens**:
  - Guest: paprika / gold palette.
  - Line: dark cool-gray / indigo palette.
- **Density tiers**: comfortable (phone), compact (desktop), service.
- **Environment variants**: standard, high-glare.
- **Token categories**: color, density, environment, radius, elevation, icon size.
- **Available components**: Button, Input, Select, Checkbox, Switch, Stepper, Badge, Card, ListRow, Dialog, Toast, Tabs, Ticket, Logo.
- **Layout helpers**: header, sections, stack/inline spacing utilities; type styles included.
- Prefer composing existing components and token classes over writing new CSS.

## Decisions, constraints & rationale

- All UI must be constructed exclusively from `rail/components` and `rail/tokens.css` — no other style sources permitted.
- Rationale: ensure visual/behavioral consistency with the Heard design system; persona switches are token-driven, not bespoke.

## Open questions & assumptions

- Specific feature/page to build has not yet been specified.
- Assumed the product domain is restaurant/hospitality based on "Guest", "Line", "Ticket" terminology — to confirm as features are defined.
- Framework/runtime (if any) for consuming these CSS sources is not yet known.