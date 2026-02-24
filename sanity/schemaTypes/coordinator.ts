export default {
  name: 'coordinator',
  type: 'document',
  title: 'State Coordinator',
  fields: [
    { name: 'name', type: 'string', title: 'Full Name' },
    { name: 'state', type: 'string', title: 'State' },
    { name: 'college', type: 'string', title: 'Medical College' },
    { name: 'image', type: 'image', title: 'Profile Image', options: { hotspot: true } },
  ]
}