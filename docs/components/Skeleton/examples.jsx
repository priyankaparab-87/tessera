// @example Default | width=520
// Match the shape of the content that's loading.
<div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
  <Skeleton variant="circle" width={40} height={40} />
  <div style={{ flex: 1 }}><Skeleton width="40%" /><Skeleton lines={3} /></div>
</div>

// @example Rectangle
<Skeleton variant="rect" width={200} height={96} />
