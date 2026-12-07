export type itemlistTypes = {
  qty: number;
  desc: string;
  size: string;
  colour: string;
  unit_price: string;
  amount: string;
};
export type salesTypes = {
  s_id: string;
  order_id: string;
  date: Date;
  cust_name: string;
  cust_phone: string;
  cust_email: string;
  cust_location: string;
  cust_delivery: string;
  items: itemlistTypes[];
  delivery_cost: string;
  total: string;
  status: 'PENDING' | 'PAID' | 'CANCELED';
};
