import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'cat_name',
      title: 'Cat Name',
      type: 'string',
      validation: Rule => Rule.required().error('Cat name required1')
    }),
  ],
});
