// @example Icon button | height=120
// Names an icon-only control, with its shortcut.
<div style={{ paddingTop: 40 }}>
  <Tooltip open content="Copy link" shortcut="⌘L"><IconButton icon="link" label="Copy link" variant="secondary" /></Tooltip>
</div>

// @example Extra detail | height=120
// The full value behind a short one.
<div style={{ paddingTop: 40 }}>
  <Tooltip open content="Created 2 Sep 2026, 10:12 by Ana Ortiz"><span className="ui" style={{ textDecoration: 'underline dotted' }}>2 days ago</span></Tooltip>
</div>
