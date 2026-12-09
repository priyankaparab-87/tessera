// @example Default | align=stretch
// Columns take a key and a label; right-aligned columns set figures in the numeric font.
<Table
  columns={[
    { key: 'id', label: 'Case', nowrap: true },
    { key: 'title', label: 'Title' },
    { key: 'amount', label: 'Amount', align: 'right' },
  ]}
  rows={[
    { id: 'CS-136', title: 'Refund requested for a damaged item', amount: '€24.00' },
    { id: 'CS-137', title: 'Waiting on manager approval for credit', amount: '€310.00' },
    { id: 'CS-138', title: 'Replacement shipped and confirmed', amount: '€0.00' },
  ]}
/>

// @example Selection, sorting and pagination | align=stretch
// selectable adds row checkboxes, sortable columns sort on click, and footer holds Pagination.
<Table
  selectable
  rowActions
  defaultSelected={['CS-137']}
  columns={[
    { key: 'id', label: 'Case', sortable: true, render: (r) => <Link href="#">{r.id}</Link> },
    { key: 'title', label: 'Title' },
    { key: 'priority', label: 'Priority', render: (r) => <Badge tone={r.tone}>{r.priority}</Badge> },
    { key: 'updated', label: 'Updated', align: 'right', sortable: true },
  ]}
  rows={[
    { id: 'CS-136', title: 'Refund requested for a damaged item', priority: 'Low', tone: 'neutral', updated: '1 Sep 2026' },
    { id: 'CS-137', title: 'Waiting on manager approval for credit', priority: 'High', tone: 'critical', updated: '2 Sep 2026' },
    { id: 'CS-138', title: 'Replacement shipped and confirmed', priority: 'Medium', tone: 'warning', updated: '3 Sep 2026' },
  ]}
  footer={<Pagination defaultPage={1} pageCount={13} total={312} pageSize={25} />}
/>

// @example Compact | align=stretch
// density="compact" for long lists and side panels.
<Table
  density="compact"
  columns={[{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }]}
  rows={[{ name: 'Ana Ortiz', role: 'Agent' }, { name: 'Lina Park', role: 'Manager' }, { name: 'Tom Becker', role: 'Agent' }]}
/>

// @example Empty | align=stretch
// Say why it's empty.
<Table columns={[{ key: 'id', label: 'Case' }, { key: 'title', label: 'Title' }]} rows={[]} emptyText="No cases match these filters." />
