// @example Default
// Tertiary by default. The label is required: it becomes the tooltip and the accessible name.
<IconButton icon="more-vertical" label="More actions" />

// @example Variants
// Secondary and primary for icon-only actions that need more weight; critical for destructive ones.
<>
  <IconButton icon="edit" label="Edit" variant="secondary" />
  <IconButton icon="plus" label="Add" variant="primary" />
  <IconButton icon="trash" label="Delete" tone="critical" />
</>

// @example Sizes and disabled
// sm inside table rows and tags.
<>
  <IconButton icon="close" label="Close" size="sm" />
  <IconButton icon="close" label="Close" />
  <IconButton icon="refresh" label="Refresh" disabled />
</>
