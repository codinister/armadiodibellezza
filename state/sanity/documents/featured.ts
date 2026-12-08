import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'featured',
  title: 'Featured',
  type: 'document',
  fields: [
    defineField({
      name: 'prod',
      title: 'ADD FEATURED PRODUCT',
      type: 'product',
    })
  ],
  preview: {
    select: {
      media: 'prod.thumbnail',
      title: 'prod.prod_name',
    },
  },
});
