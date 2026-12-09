// @example Default | width=520
// Say why it's empty and what to do next.
<EmptyState icon="board" title="No cases waiting for approval" action={<Button variant="primary" iconStart="plus">Create case</Button>}>Cases appear here when a credit or refund needs a manager’s sign-off.</EmptyState>

// @example No results | width=420
// Small size, for search and filter results.
<EmptyState size="sm" icon="search" title="No results" secondaryAction={<Button size="sm">Clear filters</Button>}>Try a different search or remove a filter.</EmptyState>
