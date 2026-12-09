// @example Default | width=420
// A title, actions, and any content.
<Card title="Associated company" actions={<IconButton icon="more-vertical" label="More actions" />}>
  <div className="ui" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>Company ID: <span className="mono">org_7Q2M9X4KD1</span><CopyButton value="org_7Q2M9X4KD1" /></div>
  <div className="ui">Primary contact: <Link href="#">Harbor Supply Co.</Link></div>
</Card>

// @example Compact and flat | width=320
// For cards in lists and grids.
<Card padding="compact" flat>
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Link href="#">CS-136</Link><Badge tone="critical">High</Badge></div>
  <div className="ui">Waiting on manager approval for credit</div>
  <div className="small" style={{ color: 'var(--text-muted)' }}>2 Sep 2026, 10:12</div>
</Card>
