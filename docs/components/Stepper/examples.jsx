// @example Horizontal | align=stretch
// Shows where someone is in a multi-step flow.
<Stepper current={1} steps={[{ label: 'Customer' }, { label: 'Items' }, { label: 'Resolution' }, { label: 'Review' }]} />

// @example Vertical | width=320
// Descriptions add a timestamp or status under each step.
<Stepper orientation="vertical" current={2} steps={[{ label: 'Request received', description: '1 Sep, 08:56' }, { label: 'Approved', description: '2 Sep, 10:12' }, { label: 'Replacement shipping', description: 'In progress' }, { label: 'Closed' }]} />
