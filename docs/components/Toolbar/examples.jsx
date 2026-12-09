// @example Default | align=stretch
// start and end slots for view controls and actions.
<div style={{ border: '1px solid var(--border)', borderRadius: 10, background: 'var(--surface)' }}>
  <Toolbar
    start={[
      <SegmentedControl key="1" size="sm" defaultValue="b" items={[{ id: 'l', label: 'List' }, { id: 'b', label: 'Board' }]} />,
      <Divider key="2" vertical />,
      <Button key="3" size="sm" variant="tertiary" iconStart="sort">Sort</Button>,
    ]}
    end={[
      <ToggleButton key="1" size="sm" icon="columns" label="Columns" />,
      <Button key="2" size="sm" iconStart="download">Export</Button>,
    ]}
  />
</div>
