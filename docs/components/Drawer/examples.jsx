// @example Default | align=stretch | height=440
// Shown inline here; in an app it slides in from the right.
<Drawer inline width={400} title="CS-137" subtitle="Waiting on manager approval for credit" onClose={function () {}} footer={[<Button key="1">Close</Button>, <Button key="2" variant="primary">Approve credit</Button>]}>
  <DescriptionList items={[
    { term: 'Customer', description: 'Dana Whitfield' }, { term: 'Order', description: 'ORD-48213' },
    { term: 'Assignee', description: 'Lina Park' }, { term: 'Priority', description: <Badge tone="critical">High</Badge> },
  ]} />
  <Alert tone="warning" title="Credit over 20%">Needs a manager’s approval.</Alert>
</Drawer>
