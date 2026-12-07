import type { clotheTypes } from '../../types/clotheTypes';
import type { productTypes } from '../../types/productTypes';

class Clothe {
  private readonly clth_id: string;
  private clothecat: string;
  private clothe_prod: productTypes[];

  constructor(val: clotheTypes) {
    this.clth_id = val.clth_id;
    this.clothecat = val.clothecat;
    this.clothe_prod = val.clothe_prod;
  }

  getId() {
    return this.clth_id;
  }

  getCat() {
    return this.clothecat;
  }

  getProducts() {
    return this.clothe_prod;
  }
}

export default Clothe;
