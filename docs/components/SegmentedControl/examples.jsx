// @example Default
// Switch between views of the same data.
<SegmentedControl label="View" defaultValue="board" items={[
  { id: 'list', label: 'List', icon: 'list' },
  { id: 'board', label: 'Board', icon: 'board' },
  { id: 'cal', label: 'Calendar', icon: 'calendar' },
]} />

// @example Small
// size="sm" in toolbars and chart headers.
<SegmentedControl label="Range" size="sm" defaultValue="30" items={[
  { id: '7', label: '7d' }, { id: '30', label: '30d' }, { id: '90', label: '90d' }, { id: 'all', label: 'All' },
]} />
