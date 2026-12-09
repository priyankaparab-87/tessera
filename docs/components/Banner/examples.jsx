// @example Tones | align=stretch
// Page-wide messages about the whole app or account.
<>
  <Banner tone="info" title="Scheduled maintenance" action={<Button size="sm">Details</Button>}>Saturday 02:00–03:00 UTC. Exports will pause.</Banner>
  <Banner tone="warning" dismissible>Your trial ends in 3 days.</Banner>
  <Banner tone="critical" title="Payments are failing." action={<Button size="sm">View status</Button>}>New orders can’t be charged.</Banner>
</>
