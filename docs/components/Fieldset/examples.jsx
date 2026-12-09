// @example Default | width=560
// Groups related fields under a legend; columns lays them out in a grid.
<Fieldset legend="Shipping address" description="Used for replacements and returns." columns={2}>
  <TextField label="Street" />
  <TextField label="City" />
  <TextField label="Postcode" />
  <Select label="Country" defaultValue="Netherlands" options={['Netherlands', 'Germany', 'India']} />
</Fieldset>
