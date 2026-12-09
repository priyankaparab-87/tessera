// @example Default | width=360
// Pick several options; each shows as a removable tag.
<MultiSelect label="Labels" defaultValue={['Refund', 'Damaged']} options={['Refund', 'Damaged', 'Late delivery', 'Wrong item', 'VIP']} />

// @example Open | width=360 | height=330
// Checked options stay in the list so people can uncheck them.
<MultiSelect label="Labels" open defaultValue={['Refund', 'Damaged']} options={['Refund', 'Damaged', 'Late delivery', 'Wrong item', 'VIP']} />
