// @example Default | align=stretch
// Separates sections; subtle for lighter breaks.
<div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
  <span className="ui">Customer details</span>
  <Divider />
  <span className="ui">Associated company</span>
  <Divider subtle />
  <span className="ui">Notes</span>
</div>

// @example Vertical
// Between items in a row, such as toolbar groups.
<div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 24 }}>
  <span className="ui">List</span><Divider vertical /><span className="ui">Board</span>
</div>
