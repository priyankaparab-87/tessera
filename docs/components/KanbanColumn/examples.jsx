// @example Default | align=start
// A column per status; tone colours the header dot.
<div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
  <KanbanColumn title="Open" tone="info">
    <KanbanCard id="CS-136" priority="Low" title="Refund requested for a damaged item" fields={[{ term: 'Order', description: 'ORD-48213' }]} updated="1 Sep, 08:56" assignee="Ana Ortiz" />
    <KanbanCard id="CS-137" priority="High" title="Waiting on manager approval for credit" updated="2 Sep, 10:12" assignee="Lina Park" />
  </KanbanColumn>
  <KanbanColumn title="In progress" tone="accent">
    <KanbanCard id="CS-138" priority="Medium" title="Replacement shipped and confirmed" updated="3 Sep, 16:45" assignee="Tom Becker" />
  </KanbanColumn>
</div>

// @example Empty | align=start
// An empty column keeps its place so cards can be dropped in.
<KanbanColumn title="Waiting for approval" tone="warning" />
