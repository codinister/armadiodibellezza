import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'pages',
  title: 'Pages',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('Title field required!'),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      validation: (Rule) => Rule.required().error('Body field required!'),
      type: 'blockContent',
    })
 
  ],
});
