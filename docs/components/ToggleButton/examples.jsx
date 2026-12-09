// @example Default
// An on/off state that applies straight away, such as starring or watching.
<>
  <ToggleButton icon="star" defaultPressed>Starred</ToggleButton>
  <ToggleButton icon="eye">Watch</ToggleButton>
</>

// @example Icon only
// Pass label instead of children; it becomes the tooltip.
<>
  <ToggleButton icon="columns" label="Show columns" />
  <ToggleButton icon="list" label="Compact rows" size="sm" defaultPressed />
</>
