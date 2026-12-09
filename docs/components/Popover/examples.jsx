// @example Default | align=start | height=230
// A small form or detail anchored to a trigger.
<Popover open title="Snooze case" trigger={<Button iconStart="clock">Snooze</Button>} footer={[<Button key="1" size="sm">Cancel</Button>, <Button key="2" size="sm" variant="primary">Snooze</Button>]}>
  <Select label="Until" defaultValue="Tomorrow, 09:00" options={['Tomorrow, 09:00', 'Next Monday', 'Custom…']} />
</Popover>
