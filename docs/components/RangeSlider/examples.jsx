// @example Default | width=360
// Two thumbs pick a range; format controls how values read.
<RangeSlider label="Amount" min={0} max={10000} step={1000} defaultValue={[2000, 6000]} format={function (n) { return '€' + n.toLocaleString('en-GB') + (n === 10000 ? '+' : ''); }} />

// @example Disabled | width=360
<RangeSlider label="Discount" defaultValue={[10, 40]} unit="%" disabled />
