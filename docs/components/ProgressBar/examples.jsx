// @example Default | width=420
<ProgressBar label="Import customers" value={64} description="1,280 of 2,000 rows" />

// @example Warning | width=420
<ProgressBar label="Storage" value={92} tone="warning" />

// @example Indeterminate | width=420
// When the total isn't known.
<ProgressBar label="Generating report" indeterminate />
