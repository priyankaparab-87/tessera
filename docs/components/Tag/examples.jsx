// @example Default
<>
  <Tag>Refund</Tag>
  <Tag icon="star" tone="accent">VIP</Tag>
  <Tag size="sm">Small</Tag>
</>

// @example Removable
// onRemove adds a remove button.
<>
  <Tag onRemove={function () {}}>Damaged</Tag>
  <Tag avatar="Lina Park" onRemove={function () {}}>Lina Park</Tag>
</>

// @example Selected
<Tag selected>Selected</Tag>
