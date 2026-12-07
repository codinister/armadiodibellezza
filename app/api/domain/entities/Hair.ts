import type { hairTypes } from '../../types/hairTypes';
import type { productTypes } from '../../types/productTypes';

class Hair {
  private readonly h_id: string;
  private hair_prod: productTypes[];
  private haircat: string;

  constructor(val: hairTypes) {
    this.h_id = val.h_id;
    this.hair_prod = val.hair_prod;
    this.haircat = val.haircat;
  }

  getId() {
    return this.h_id;
  }

  getProducts() {
    return this.hair_prod;
  }

  getCat() {
    return this.haircat;
  }
}

export default Hair;
