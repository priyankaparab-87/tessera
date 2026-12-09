// @example Default | width=280
<DatePicker label="Follow-up" placeholder="Select date" />

// @example Open | width=280 | height=420
// The calendar opens under the field.
<DatePicker label="Due date" defaultValue={new Date(2026, 11, 14)} open />

// @example With time | width=280
// withTime adds a 24-hour time selection.
<DatePicker label="Publish at" withTime defaultValue={new Date(2026, 11, 14, 14, 30)} description="Date and time, 24-hour" />
