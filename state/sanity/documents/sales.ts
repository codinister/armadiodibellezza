import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'sales',
  title: 'Sales',
  type: 'document',
  readOnly: true,
  fields: [
    defineField({
      name: 'order_id',
      title: 'Order ID',
      type: 'string',
    }),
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
      name: 'delivery_cost',
      title: 'Delivery Cost',
      type: 'string',
    }),
    defineField({
      name: 'total',
      title: 'Total',
      type: 'string',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      initialValue: 'PENDING',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        {
          type: 'itemlist',
          options: {
            disableNew: true,
          },
        },
      ],
    }),
  ],
});
