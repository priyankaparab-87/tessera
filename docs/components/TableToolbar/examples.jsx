// @example With a selection | align=stretch
// Replaces the toolbar while rows are selected.
<TableToolbar selectedCount={3} bulkActions={[
  <Button key="1" size="sm">Assign</Button>,
  <Button key="2" size="sm">Change status</Button>,
  <Button key="3" size="sm" tone="critical">Delete</Button>,
]} />
