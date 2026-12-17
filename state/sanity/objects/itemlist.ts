import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'itemlist',
  type: 'object',
  title: 'Item List',

  fields: [
    defineField({
      name: 'prod_id',
      type: 'string',
      title: 'Product ID',
    }),
    defineField({
      name: 'qty',
      type: 'number',
      title: 'Qty',
    }),

    defineField({
      name: 'prod_name',
      type: 'string',
      title: 'Product Name',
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
    defineField({
      name: 'img',
      type: 'string',
      title: 'Image',
    }),
  ],
});
