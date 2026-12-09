// @example Sizes
<div style={{ display: 'flex', gap: 16, alignItems: 'center', color: 'var(--text-accent)' }}>
  <Spinner size={16} /><Spinner /><Spinner size={24} />
</div>

// @example With a label
// Say what's loading.
<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
  <Spinner size={16} /><span className="ui" style={{ color: 'var(--text-muted)' }}>Loading cases</span>
</div>
