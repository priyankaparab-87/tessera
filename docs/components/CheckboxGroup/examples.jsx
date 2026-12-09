// @example Default | width=320
// Several independent choices under one label.
<CheckboxGroup label="Notify me about" defaultValue={['new', 'esc']} options={[
  { value: 'new', label: 'New cases assigned to me' },
  { value: 'esc', label: 'Escalations' },
  { value: 'closed', label: 'Cases closed by others' },
]} />
