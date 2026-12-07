import type { featuredTypes } from '../../types/featuredTypes';
import type { productTypes } from '../../types/productTypes';

class Featured {
  private readonly feat_id: string;
  private featured_prod: productTypes[];

  constructor(val: featuredTypes) {
    this.feat_id = val.feat_id;
    this.featured_prod = val.featured_prod;
  }

  getId() {
    return this.feat_id;
  }

  getProducts() {
    return this.featured_prod;
  }
}

export default Featured;
