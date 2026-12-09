// @example Default | width=520
// Sections with a subtitle, meta and actions in the header.
<Accordion defaultOpen={['a']} items={[
  { id: 'a', title: 'Shipping', subtitle: '2 parcels · DHL Express', icon: 'file', meta: <Badge tone="warning">Delayed</Badge>, actions: <IconButton icon="more-horizontal" label="More for Shipping" size="sm" />, content: 'Parcel 2 is held at customs in Venlo. Expected release within one business day.' },
  { id: 'b', title: 'Billing', subtitle: 'Invoice INV-2207', icon: 'id-card', meta: '€1,240.00', content: 'Paid by card ending 4421.' },
  { id: 'c', title: 'Returns', subtitle: 'Not available for custom prints', icon: 'refresh', disabled: true, content: '' },
]} />

// @example Small, separated | width=420
<Accordion size="sm" variant="separated" defaultOpen={['x']} items={[
  { id: 'x', title: 'Line items', meta: '12', content: <DescriptionList size="sm" items={[{ term: 'Business cards', description: '500 × €0.18' }, { term: 'Flyers A5', description: '1,000 × €0.09' }]} /> },
  { id: 'y', title: 'Discounts', meta: '2', content: 'Volume 10%, loyalty 5%.' },
  { id: 'z', title: 'Notes', meta: '0', content: 'No notes yet.' },
]} />
