// @example Tones | align=stretch
// Inline messages about part of the page. The title says what happened.
<>
  <Alert tone="info" title="Your export is running">You can leave this page. We’ll email you when the file is ready.</Alert>
  <Alert tone="success" title="Case closed" />
  <Alert tone="warning" title="Credit approval pending">A manager approves credits over 20%.</Alert>
  <Alert tone="critical" title="Couldn’t save the case">Check your connection and try again.</Alert>
</>

// @example With an action | align=stretch
// A button for the next step; dismissible adds a close button.
<>
  <Alert tone="critical" title="Couldn’t save the case" action={<Button size="sm">Try again</Button>}>Check your connection and try again.</Alert>
  <Alert tone="success" title="Case closed" dismissible />
</>
