// @example Default | width=416
<DateRangePicker label="Created" defaultValue={[new Date(2026, 11, 1), new Date(2026, 11, 7)]} />

// @example Open with presets | align=start | height=420
// Presets on the left; Clear and Confirm at the bottom.
<DateRangePicker label="Created" defaultValue={[new Date(2026, 11, 1), new Date(2026, 11, 7)]} open />

// @example With time | width=416
// withTime adds a start and end time; presets={false} hides the presets.
<DateRangePicker label="Maintenance window" withTime presets={false} defaultValue={[new Date(2026, 11, 10, 9, 0), new Date(2026, 11, 12, 17, 30)]} />
