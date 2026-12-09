// @example Default | width=420
<List bordered items={[
  { avatar: 'Dana Whitfield', title: 'Dana Whitfield', description: 'dana@example.com', meta: '3 cases' },
  { avatar: 'Sam Lee', title: 'Sam Lee', description: 'sam@example.com', meta: '1 case' },
  { avatar: 'Priya Raman', title: 'Priya Raman', description: 'priya@example.com', meta: '—' },
]} />

// @example Selectable | width=420
// Rows act as options; one can be selected.
<List bordered selectable items={[
  { icon: 'file', title: 'invoice-48213.pdf', description: '182 KB', selected: true },
  { icon: 'file', title: 'damage-photo-1.jpg', description: '2.4 MB' },
  { icon: 'folder', title: 'Shipping labels', description: '4 files' },
]} />
