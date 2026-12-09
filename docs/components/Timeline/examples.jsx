// @example Activity | width=520 | height=320
// Newest first. Events arrive one at a time here, as they would on a live case.
function Example() {
  const events = [
    { id: 'created', title: 'Case created from email', time: '1 Sep, 08:56', icon: 'mail' },
    { id: 'priority', title: 'Priority changed to High', time: '1 Sep, 09:02', icon: 'arrow-up', tone: 'warning' },
    { id: 'note', title: <span><b>Ana Ortiz</b> added a note</span>, time: '1 Sep, 17:40', avatar: 'Ana Ortiz', body: 'Customer sent photos of the damaged box.' },
    { id: 'credit', title: <span><b>Lina Park</b> approved the credit</span>, time: '2 Sep, 10:12', icon: 'check', tone: 'success' },
  ];
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [shown, setShown] = React.useState(reduce ? events.length : 1);
  const [run, setRun] = React.useState(0);
  React.useEffect(() => {
    if (reduce) return;
    setShown(1);
    const timers = events.slice(1).map((_, i) => setTimeout(() => setShown(i + 2), 1200 + i * 1200));
    return () => timers.forEach(clearTimeout);
  }, [run]);
  const done = shown === events.length;
  return (
    <div className="tl-live">
      <style>{`.tl-live .ts-timeline__item { animation: tl-in .32s cubic-bezier(.2,.8,.2,1) both }
@keyframes tl-in { from { opacity: 0; transform: translateY(-6px) } }
@media (prefers-reduced-motion: reduce) { .tl-live .ts-timeline__item { animation: none } }`}</style>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 16 }}>
        <span className="small" style={{ color: 'var(--text-muted)' }} aria-live="polite">{done ? 'All events loaded' : 'New events arriving…'}</span>
        <Button size="sm" variant="tertiary" iconStart="refresh" disabled={!done} onClick={() => setRun(run + 1)}>Run again</Button>
      </div>
      <Timeline label="Case activity" items={events.slice(0, shown).reverse()} />
    </div>
  );
}

// @example Order progress | align=stretch
// Each stage goes from not started to in progress to done, and the next one starts as the last finishes. It plays once; Run again replays it.
function Example() {
  const steps = [
    { icon: 'file', title: 'Order', doing: 'Placing the order', doneTitle: 'Order placed', at: '1 Sep, 08:56', },
    { icon: 'eye', title: 'Proof approval', doing: 'Waiting for proof approval', doneTitle: 'Proof approved', at: '1 Sep, 14:20' },
    { icon: 'grid', title: 'Printing', doing: 'Printing', doneTitle: 'Printed', at: '2 Sep, 16:05' },
    { icon: 'upload', title: 'Shipping', doing: 'On its way', doneTitle: 'Shipped', at: '3 Sep, 11:30' },
    { icon: 'home', title: 'Delivery', doing: 'Out for delivery', doneTitle: 'Delivered', at: '6 Sep, 13:48' },
  ];
  const last = steps.length + 1;
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [phase, setPhase] = React.useState(reduce ? last : 0);
  const [run, setRun] = React.useState(0);
  React.useEffect(() => {
    if (reduce) return;
    setPhase(0);
    const timers = [];
    for (let p = 1; p <= last; p++) timers.push(setTimeout(() => setPhase(p), 400 + (p - 1) * 1300));
    return () => timers.forEach(clearTimeout);
  }, [run]);
  // phase p: stages before p - 1 are done, stage p - 1 is in progress
  const items = steps.map((s, i) => {
    if (i < phase - 1) return { id: s.title, title: s.doneTitle, time: s.at, icon: 'check', tone: 'success' };
    if (i === phase - 1) return { id: s.title, title: s.title, time: 'In progress', icon: 'refresh', tone: 'accent', current: true, doing: s.doing };
    return { id: s.title, title: s.title, time: 'Not started', icon: s.icon, upcoming: true };
  });
  const active = items.find(it => it.current);
  const done = phase === last;
  return (
    <div className="tl-live">
      <style>{`.tl-live .ts-timeline__marker { transition: background-color .3s, color .3s, border-color .3s, box-shadow .3s }
.tl-live .is-current .ts-timeline__marker svg { animation: tl-spin 1.1s linear infinite }
@keyframes tl-spin { to { transform: rotate(360deg) } }
@media (prefers-reduced-motion: reduce) { .tl-live .is-current .ts-timeline__marker svg { animation: none } }`}</style>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 16 }}>
        <span className="small" style={{ color: 'var(--text-muted)' }} aria-live="polite">{done ? 'Order delivered' : active ? active.doing + '…' : 'Order not placed yet'}</span>
        <Button size="sm" variant="tertiary" iconStart="refresh" disabled={!done} onClick={() => setRun(run + 1)}>Run again</Button>
      </div>
      <Timeline orientation="horizontal" label="Order progress" items={items} />
    </div>
  );
}
