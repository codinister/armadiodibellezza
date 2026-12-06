import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'delivery',
  title: 'Delivery Charges',
  type: 'document',
  fields: [
    defineField({
      name: 'dest',
      title: 'Destination',
      type: 'string',
      validation: (Rule) =>
        Rule.required().error('Destination field required!'),
    }),
    defineField({
      name: 'amount',
      title: 'Amount',
      type: 'string',
      validation: (Rule) => Rule.required().error('Amount field required!'),
    }),
  ],
});
