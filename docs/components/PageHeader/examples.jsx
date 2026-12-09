// @example Default | align=stretch
// Breadcrumbs, title, meta, actions and tabs for a record page.
<PageHeader
  breadcrumbs={[{ label: 'Customers', href: '#' }, { label: 'Dana Whitfield', href: '#' }, { label: 'Cases' }]}
  title="Dana Whitfield"
  badge={<Badge tone="accent">VIP</Badge>}
  description="Northwind · Customer since Mar 2021"
  meta={[<span key="1">Local time 11:26</span>, <span key="2">Single sign-on</span>]}
  actions={[<Button key="1">Edit</Button>, <Button key="2" variant="primary" iconStart="plus">Create case</Button>]}
  tabs={<Tabs defaultValue="cases" items={[{ id: 'orders', label: 'Orders', count: 7 }, { id: 'notes', label: 'Notes' }, { id: 'cases', label: 'Cases', count: 5 }, { id: 'addr', label: 'Addresses', count: 4 }]} />}
/>

// @example Simple | align=stretch
<PageHeader title="Cases" actions={<Button variant="primary" iconStart="plus">Create case</Button>} />
