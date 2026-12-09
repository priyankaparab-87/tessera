// @example Default | align=stretch
// Search, filter menus, and chips for the filters applied.
<FilterBar searchPlaceholder="Search cases by number or customer" moreFilters filters={[
  { id: 't', label: 'Type', options: ['Refund', 'Credit', 'Replacement'] },
  { id: 'p', label: 'Priority', options: ['Low', 'Medium', 'High'] },
  { id: 'a', label: 'Assignee', options: ['Ana Ortiz', 'Lina Park'] },
]} chips={['Priority: High', 'Assignee: Lina Park']} />
