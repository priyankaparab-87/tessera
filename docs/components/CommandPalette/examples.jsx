// @example Default | align=stretch | height=440
// Shown inline here; in an app it opens over the page with ⌘K.
<CommandPalette inline groups={[
  { title: 'Go to', items: [{ label: 'Cases', icon: 'board', shortcut: 'G C' }, { label: 'Customers', icon: 'users', shortcut: 'G U' }, { label: 'Reports', icon: 'grid' }] },
  { title: 'Actions', items: [{ label: 'Create case', icon: 'plus', shortcut: 'C' }, { label: 'Assign to me', icon: 'user' }, { label: 'Export current view', icon: 'download' }] },
]} />
