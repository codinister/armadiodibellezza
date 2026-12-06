import { productTypes } from '../types/productTypes';
import { salesTypes } from '../types/salesTypes';

class Sales {
  private readonly s_id: string;
  private items: productTypes[];
  private date: Date;
  private cust_phone: string;
  private cust_name: string;
  private cust_location: string;
  private cust_email: string;
  private cust_delivery: string;

  constructor(val: salesTypes) {
    this.s_id = val.s_id;
    this.items = val.items;
    this.date = val.date;
    this.cust_phone = val.cust_phone;
    this.cust_name = val.cust_name;
    this.cust_location = val.cust_location;
    this.cust_email = val.cust_email;
    this.cust_delivery = val.cust_delivery;
    this.date = val.date;
  }

  getId() {
    return this.s_id;
  }

  getItems() {
    return this.items;
  }

  getDate() {
    return this.date;
  }

  getPhone() {
    return this.cust_phone;
  }

  getName() {
    return this.cust_name;
  }

  getLocation() {
    return this.cust_location;
  }

  getEmail() {
    return this.cust_email;
  }

  getDelivery() {
    return this.cust_delivery;
  }

  //Update Sales

  updateItems(val: productTypes[]) {
    this.items = val;
  }

  updateDate(val: Date) {
    this.date = val;
  }

  updatePhone(val: string) {
    this.cust_phone = val;
  }

  updateName(val: string) {
    this.cust_name = val;
  }

  updateLocation(val: string) {
    this.cust_location = val;
  }

  updateEmail(val: string) {
    this.cust_email = val;
  }

  updateDelivery(val: string) {
    this.cust_delivery = val;
  }
}

export default Sales;
