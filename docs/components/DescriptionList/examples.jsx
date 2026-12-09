// @example Default | width=420
// Term and value side by side, for record details.
<DescriptionList items={[
  { term: 'Customer ID', description: <CopyInline value="5508214470" /> },
  { term: 'Email', description: 'dana@example.com' },
  { term: 'Login', description: 'Single sign-on' },
  { term: 'Customer since', description: 'Mar 2021' },
]} />

// @example Stacked in columns | width=420
<DescriptionList layout="stacked" columns={2} items={[
  { term: 'Order', description: 'ORD-48213' }, { term: 'Total', description: '€ 412.50' },
  { term: 'Placed', description: '28 Aug 2026' }, { term: 'Channel', description: 'Web' },
]} />
