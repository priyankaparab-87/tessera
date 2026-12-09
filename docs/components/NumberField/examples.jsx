// @example Default | width=240
// Steppers and arrow keys change the value by step.
<NumberField label="Quantity" defaultValue={250} min={0} step={50} />

// @example Prefix and suffix | width=240
// Units go in prefix or suffix, not in the label.
<>
  <NumberField label="Unit price" defaultValue={4.5} prefix="€" step={0.5} />
  <NumberField label="Credit" defaultValue={15} suffix="%" min={0} max={100} />
</>
