import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'hair',
  title: 'Hair',
  type: 'document',
  fields: [
    defineField({
      name: 'prod',
      title: 'ADD HAIR PRODUCT',
      type: 'product',
    }),
  ],
  preview: {
    select: {
      media: 'prod.thumbnail',
      title: 'prod.prod_name',
    },
  },
});
