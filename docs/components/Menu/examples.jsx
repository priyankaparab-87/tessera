// @example Default
// Sections, icons, shortcuts, a checked item and a destructive item last.
<Menu width={240} items={[
  { section: 'Case' },
  { id: 'a', label: 'Assign to me', icon: 'user', shortcut: 'A' },
  { id: 'e', label: 'Edit details', icon: 'edit', shortcut: 'E' },
  { id: 'l', label: 'Copy link', icon: 'link' },
  { id: 'w', label: 'Watching', checked: true },
  { divider: true },
  { id: 'd', label: 'Delete case', icon: 'trash', tone: 'critical' },
]} />
