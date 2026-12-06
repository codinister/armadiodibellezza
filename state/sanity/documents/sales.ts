import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'sales',
  title: 'Sales',
  type: 'document',
  readOnly: true,
  fields: [
    defineField({
      name: 'cust_name',
      title: 'Customer Name',
      type: 'string',
    }),
    defineField({
      name: 'cust_phone',
      title: 'Customer Phone',
      type: 'string',
    }),
    defineField({
      name: 'cust_email',
      title: 'Customer Email',
      type: 'string',
    }),
    defineField({
      name: 'cust_location',
      title: 'Customer Loxation',
      type: 'string',
    }),
    defineField({
      name: 'cust_delivery',
      title: 'Delivery destination',
      type: 'string',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        {
          type: 'product',
          options: {
            disableNew: true,
          },
        },
      ],
    }),
  ],
});
