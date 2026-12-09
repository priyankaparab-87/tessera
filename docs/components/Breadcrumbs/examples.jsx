// @example Default
// The last item is the current page and isn't a link.
<Breadcrumbs items={[{ label: 'Dashboard', href: '#' }, { label: 'Northwind', href: '#' }, { label: 'Dana Whitfield', href: '#' }, { label: 'Cases' }]} />

// @example Collapsed | height=260 | align=start
// For deep trails, maxItems collapses the middle levels into a menu. The first item and the current page always stay visible.
<Breadcrumbs maxItems={4} itemsBeforeCollapse={2} menuOpen items={[
  { label: 'Dashboard', href: '#' },
  { label: 'Customers', href: '#' },
  { label: 'Northwind', href: '#' },
  { label: 'Europe', href: '#' },
  { label: 'Netherlands', href: '#' },
  { label: 'Dana Whitfield', href: '#' },
  { label: 'Cases', href: '#' },
  { label: 'CS-137' },
]} />
