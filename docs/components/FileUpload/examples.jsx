// @example Default | align=stretch
// A drop zone with the accepted types and size limit in the hint.
<FileUpload label="Attachments" multiple hint="PDF, JPG or PNG up to 10 MB" />

// @example With files | align=stretch
// Each file shows its size; one still uploading shows progress.
<FileUpload label="Attachments" multiple hint="PDF, JPG or PNG up to 10 MB"
  files={[
    { name: 'damage-photo-1.jpg', size: 2457600 },
    { name: 'invoice-48213.pdf', size: 182000, progress: 64 },
  ]} />

// @example Error | align=stretch
// Errors sit on the file that failed, not in a separate alert.
<FileUpload label="Attachments" hint="PDF, JPG or PNG up to 10 MB"
  files={[{ name: 'video.mov', size: 0, error: 'File type not supported' }]} />
