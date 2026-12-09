// @example Default | width=360
// A label, and a description when the field needs explaining.
<TextField label="Order ID" defaultValue="ORD-48213" description="Shown on the customer’s invoice." />

// @example Required | width=360
<TextField label="Case title" required placeholder="Describe the issue" />

// @example Error | width=360
// Say what's wrong and how to fix it.
<TextField label="Credit" defaultValue="120" suffix="%" error="Enter a value up to 100." />

// @example Prefix and suffix | width=360
// prefix and suffix hold units, currencies and fixed parts of a value, so people type only the part that changes.
<>
  <TextField label="Store URL" prefix="https://" defaultValue="shop.northwind.com" />
  <TextField label="Credit" prefix="€" defaultValue="120.00" />
  <TextField label="Discount" defaultValue="15" suffix="%" />
</>

// @example Clearable | width=360
// clearable shows a × once the field has a value. It empties the field and puts the cursor back in it.
<>
  <TextField label="Order ID" defaultValue="ORD-48213" clearable />
  <TextField label="Tracking number" prefix="#" defaultValue="JD014600006281" clearable />
</>

// @example Disabled | width=360
<TextField label="Customer ID" defaultValue="5508214470" disabled />
