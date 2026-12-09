// @example Default | width=420
// Multi-line text; maxLength shows a character count.
<TextArea label="Internal note" placeholder="Add context for the next agent" maxLength={280} description="Only your team can see this." />

// @example Error | width=420
// The error replaces the description and says how to fix it.
<TextArea label="Reason for credit" defaultValue="Item arrived damaged" error="Add at least 20 characters." required />
