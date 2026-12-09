// @example Default | align=start
<SideNav items={[{ id: 'home', label: 'Dashboard', icon: 'home' }, { id: 'customers', label: 'Customers', icon: 'id-card', count: 12 }, { id: 'reports', label: 'Reports', icon: 'grid' }, { id: 'settings', label: 'Settings', icon: 'sliders' }]} />

// @example Collapsed | align=start
// Icons only, with the labels in tooltips.
<SideNav collapsed label="Main (collapsed)" items={[{ id: 'home', label: 'Dashboard', icon: 'home' }, { id: 'customers', label: 'Customers', icon: 'id-card' }, { id: 'reports', label: 'Reports', icon: 'grid' }]} />
