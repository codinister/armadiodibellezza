import type { productTypes } from '../../types/productTypes';
import type { itemlistTypes, salesTypes } from '../../types/salesTypes';

class Sales {
  private readonly s_id: string;
  private readonly order_id: string;
  private items: itemlistTypes[];
  private date: Date;
  private cust_phone: string;
  private cust_name: string;
  private cust_location: string;
  private cust_email: string;
  private cust_delivery: string;
  private delivery_cost: string;
  private total: string;
  private status: string;

  constructor(val: salesTypes) {
    this.s_id = val.s_id;
    this.order_id = val.order_id;
    this.items = val.items;
    this.date = val.date;
    this.cust_phone = val.cust_phone;
    this.cust_name = val.cust_name;
    this.cust_location = val.cust_location;
    this.cust_email = val.cust_email;
    this.cust_delivery = val.cust_delivery;
    this.date = val.date;
    this.delivery_cost = val.delivery_cost;
    this.status = val.status;
    this.total = val.total;
  }

  getId() {
    return this.s_id;
  }

  getOrderId() {
    return this.order_id;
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

  getDeliveryCost() {
    return this.delivery_cost;
  }

  getTotal() {
    return this.total;
  }

  getStatus() {
    return this.status;
  }

  //Update Sales

  updateItems(val:  itemlistTypes[]) {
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

  updateDeliveryCost(val: string) {
    this.delivery_cost = val;
  }

  updateTotal(val: string) {
    this.total = val;
  }

  updateStatus(val: string) {
    this.status = val;
  }
}

export default Sales;
