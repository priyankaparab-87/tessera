// @example Default | width=320
// One choice from a short list; descriptions explain each option.
<RadioGroup label="Refund method" defaultValue="orig" options={[
  { value: 'orig', label: 'Original payment', description: '3–5 business days' },
  { value: 'credit', label: 'Store credit', description: 'Available immediately' },
  { value: 'none', label: 'No refund', disabled: true },
]} />

// @example Horizontal
// orientation="horizontal" for two or three short options.
<RadioGroup label="Priority" orientation="horizontal" defaultValue="m" options={[
  { value: 'l', label: 'Low' }, { value: 'm', label: 'Medium' }, { value: 'h', label: 'High' },
]} />
