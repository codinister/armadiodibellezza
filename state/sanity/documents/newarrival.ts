import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'new_arrival',
  title: 'New Arrival',
  type: 'document',
  fields: [
    defineField({
      name: 'prod',
      title: 'ADD NEW PRODUCT',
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
