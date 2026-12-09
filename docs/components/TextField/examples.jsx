// @example Default | width=360
// A label, and a description when the field needs explaining.
<TextField label="Order ID" defaultValue="ORD-48213" description="Shown on the customer’s invoice." />

// @example Required | width=360
<TextField label="Case title" required placeholder="Describe the issue" />

// @example Error | width=360
// Say what's wrong and how to fix it.
<TextField label="Credit" defaultValue="120" suffix="%" error="Enter a value up to 100." />

// @example Disabled | width=360
<TextField label="Customer ID" defaultValue="5508214470" disabled />
