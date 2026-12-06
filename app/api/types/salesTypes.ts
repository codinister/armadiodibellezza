import { productTypes } from "./productTypes";

export type salesTypes = {
  s_id: string;
  date: Date;
  cust_name: string;
  cust_phone: string;
  cust_email: string;
  cust_location: string;
  cust_delivery: string;
  items: productTypes[]
};
