// @example Default | align=stretch
// Switches between views of the same object; counts are optional.
<Tabs label="Customer records" defaultValue="cases" items={[
  { id: 'orders', label: 'Orders', count: 7 }, { id: 'notes', label: 'Notes' }, { id: 'quotes', label: 'Quotes' },
  { id: 'cases', label: 'Cases', count: 5 }, { id: 'addresses', label: 'Addresses', count: 4 },
]} />
