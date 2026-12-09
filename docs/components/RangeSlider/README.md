# RangeSlider

Pick a minimum and a maximum on one track. Two handles share one `accent` fill between them; the selected range shows beside the label in the numeric font.

- `value` / `defaultValue` is `[min, max]`; `onChange` gets the new pair. The handles can't cross.
- `format` sets how each end reads in the label and to screen readers (currency, units, "10,000+").
- Each handle is its own range input, labelled "<label> minimum" and "<label> maximum", so arrow keys, Home and End work on each.

## When to use
Filter or choose by a band of values: an amount range, a price band, a size range.

## Use something else
One value → Slider. Exact numbers people type → two NumberFields. Dates → DateRangePicker.

## Do
- Show the selected range (on by default) and pass `format` for currency or units.
- Pick a `step` that gives about 10–20 stops; say in the label when the top end means "and above".

## Don't
- Don't use it for ranges with more than ~100 meaningful steps.
- Don't hide the range text; the handles alone don't say the values.
