// @example Default | width=300
// A side panel of filter groups, for when there are too many for a FilterBar.
<FilterPanel groups={[
  { id: 's', title: 'Status', options: ['Open', 'In progress', 'Waiting for customer', 'Closed'], selected: ['Open', 'In progress'] },
  { id: 'c', title: 'Channel', options: ['Email', 'Phone', 'Chat'] },
  { id: 'r', title: 'Region', options: ['Europe', 'North America', 'India'] },
]} />
