// @example Activity | width=520
// Newest first. Events can have an icon or an avatar and a body.
<Timeline label="Case activity" items={[
  { title: <span><b>Lina Park</b> approved the credit</span>, time: '2 Sep, 10:12', icon: 'check', tone: 'success' },
  { title: <span><b>Ana Ortiz</b> added a note</span>, time: '1 Sep, 17:40', avatar: 'Ana Ortiz', body: 'Customer sent photos of the damaged box.' },
  { title: 'Priority changed to High', time: '1 Sep, 09:02', icon: 'arrow-up', tone: 'warning' },
  { title: 'Case created from email', time: '1 Sep, 08:56', icon: 'mail' },
]} />

// @example Horizontal | align=stretch
// For a fixed sequence of stages with current and upcoming steps.
<Timeline orientation="horizontal" label="Order progress" items={[
  { title: 'Order placed', time: '1 Sep, 08:56', icon: 'check', tone: 'success' },
  { title: 'Proof approved', time: '1 Sep, 14:20', icon: 'check', tone: 'success' },
  { title: 'Printing', time: 'Started 2 Sep, 09:00', icon: 'refresh', tone: 'accent', current: true },
  { title: 'Shipped', time: 'Expected 4 Sep', icon: 'upload', upcoming: true },
  { title: 'Delivered', time: 'Expected 6 Sep', icon: 'home', upcoming: true },
]} />
