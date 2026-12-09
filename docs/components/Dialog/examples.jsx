// @example Default
// Title states the task; the primary action, bottom right, is named for the result.
<Dialog inline title="Edit case details" subtitle="CS-137 · Waiting on manager approval" onClose={() => {}}
  footer={[<Button key="c">Cancel</Button>, <Button key="s" variant="primary">Save changes</Button>]}>
  <TextField label="Title" defaultValue="Waiting on manager approval for credit" />
  <Select label="Priority" defaultValue="High" options={['Low', 'Medium', 'High']} />
</Dialog>

// @example Open from a button | height=360
// In an app, keep open state and pass onClose. Esc and the close button cancel.
function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Edit case</Button>
      {open && (
        <Dialog title="Edit case details" onClose={() => setOpen(false)}
          footer={[<Button key="c" onClick={() => setOpen(false)}>Cancel</Button>, <Button key="s" variant="primary" onClick={() => setOpen(false)}>Save</Button>]}>
          <TextField label="Title" defaultValue="Waiting on manager approval for credit" />
        </Dialog>
      )}
    </>
  );
}
