// @example Default
// Secondary is the everyday button. Use primary once per view for the main action.
<Button variant="primary" iconStart="plus">Create case</Button>

// @example Variants
// Primary for the main action, secondary for the rest, tertiary for low-emphasis actions in toolbars and tables.
<>
  <Button variant="primary">Save changes</Button>
  <Button>Export</Button>
  <Button variant="tertiary" iconStart="filter">Filters</Button>
</>

// @example Critical
// For destructive actions. Name the action and confirm it first.
<Button variant="primary" tone="critical" iconStart="trash">Delete case</Button>

// @example Sizes
// sm in toolbars, filter bars and tables; md by default; lg only for the main action on sparse pages.
<>
  <Button size="sm">Small</Button>
  <Button>Medium</Button>
  <Button size="lg">Large</Button>
</>

// @example Loading and disabled
// loading swaps the leading icon for a spinner and blocks clicks; keep the label.
<>
  <Button variant="primary" loading>Saving</Button>
  <Button disabled>Export</Button>
</>
