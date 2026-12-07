import type { deliveryTypes } from '../../types/deliveryTypes';

class Delivery {
  private readonly d_id: string;
  private amount: string;
  private date: Date;
  private dest: string;

  constructor(val: deliveryTypes) {
    this.d_id = val.d_id;
    this.amount = val.amount;
    this.date = val.date;
    this.dest = val.dest;
  }

  getId() {
    return this.d_id;
  }
  getAmount() {
    return this.amount;
  }

  getDate() {
    return this.date;
  }

  getDestination() {
    return this.dest;
  }
}

export default Delivery;
