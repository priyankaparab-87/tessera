// @example Default | align=stretch
// positive says whether the change is good; it isn't always "up".
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
  <Stat label="Open cases" value="128" delta="+12" period="vs last week" positive={false} help="Cases not yet closed" />
  <Stat label="Median first reply" value="1h 42m" delta="-18%" period="vs last week" positive />
  <Stat label="CSAT" value="94%" delta="+2 pts" period="30d" />
  <Stat label="Refunds" value="€ 8.2k" delta="0%" trend="flat" period="30d" />
</div>
