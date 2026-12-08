import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'clothe',
  title: 'Clothe',
  type: 'document',
  fields: [
    defineField({
      name: 'prod',
      title: 'ADD CLOTHE',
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
