import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'itemlist',
  type: 'object',
  title: 'Item List',

  fields: [
    defineField({
      name: 'qty',
      type: 'number',
      title: 'Qty',
    }),

    defineField({
      name: 'desc',
      type: 'string',
      title: 'Description',
    }),

    defineField({
      name: 'size',
      type: 'string',
      title: 'Size',
    }),

    defineField({
      name: 'colour',
      type: 'string',
      title: 'Colour',
    }),

    defineField({
      name: 'unit_price',
      type: 'string',
      title: 'Unit Price',
    }),

    defineField({
      name: 'amount',
      type: 'string',
      title: 'Amount',
    }),
  ],
});
