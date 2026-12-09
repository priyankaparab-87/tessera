// @example Default
<MenuButton items={[{ id: 'csv', label: 'Export CSV', icon: 'download' }, { id: 'xlsx', label: 'Export Excel', icon: 'download' }]}>Export</MenuButton>

// @example Open | align=start | height=260
<MenuButton open items={[
  { id: 'csv', label: 'Export CSV', icon: 'download' },
  { id: 'xlsx', label: 'Export Excel', icon: 'download' },
  { divider: true },
  { id: 'sched', label: 'Schedule export…', icon: 'clock' },
]}>Export</MenuButton>

// @example Icon only
// For row and card actions; label is read by screen readers.
<MenuButton icon="more-vertical" label="Case actions" items={[{ id: 'a', label: 'Assign to me' }, { id: 'd', label: 'Delete case', tone: 'critical' }]} />
