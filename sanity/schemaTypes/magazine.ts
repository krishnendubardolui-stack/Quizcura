export default {
  name: 'magazine',
  type: 'document',
  title: 'Magazine',
  fields: [
    { name: 'title', type: 'string', title: 'Edition Name' },
    { name: 'file', type: 'file', title: 'Upload PDF', options: { accept: 'application/pdf' } },
    { name: 'cover', type: 'image', title: 'Cover Image' },
  ]
}