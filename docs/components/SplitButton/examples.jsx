// @example Default
// One main action, with related variations behind the arrow.
<SplitButton items={[
  { id: 'd', label: 'Save as draft', icon: 'file' },
  { id: 's', label: 'Save and close', icon: 'check' },
  { divider: true },
  { id: 'x', label: 'Discard', icon: 'trash', tone: 'critical' },
]}>Save</SplitButton>

// @example Open | height=270 | align=start
// The menu lists the variations; destructive ones go last.
<SplitButton open items={[
  { id: 'd', label: 'Save as draft', icon: 'file' },
  { id: 's', label: 'Save and close', icon: 'check' },
  { divider: true },
  { id: 'x', label: 'Discard', icon: 'trash', tone: 'critical' },
]}>Save</SplitButton>
