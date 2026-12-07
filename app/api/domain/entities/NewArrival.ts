import { newArrivalTypes } from '../../types/newArrivalTypes';
import type { productTypes } from '../../types/productTypes';

class NewArrival {
  private readonly na_id: string;
  private newarrival_prod: productTypes[];

  constructor(val: newArrivalTypes) {
    this.na_id = val.na_id;
    this.newarrival_prod = val.newarrival_prod;
  }

  getId() {
    return this.na_id;
  }
  getProducts() {
    return this.newarrival_prod;
  }
}

export default NewArrival;
