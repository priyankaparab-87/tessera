// @example Default | width=320
// Nested items; arrow keys expand, collapse and move.
<TreeView defaultExpanded={['cat', 'print']} defaultValue="cards" items={[
  { id: 'cat', label: 'Catalogue', children: [
    { id: 'print', label: 'Print', children: [
      { id: 'cards', label: 'Business cards', icon: 'file', count: 24 },
      { id: 'fly', label: 'Flyers', icon: 'file', count: 12 },
    ] },
    { id: 'apparel', label: 'Apparel', children: [{ id: 't', label: 'T-shirts' }] },
  ] },
  { id: 'arch', label: 'Archive' },
]} />
