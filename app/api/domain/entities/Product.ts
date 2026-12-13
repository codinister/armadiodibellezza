import type { productTypes } from '../../types/productTypes';

class Product {
  private readonly prod_id: string;
  private type: string;
  private cat: string;
  private prod_name: string;
  private prod_price: string;
  private thumbnail: string;
  private gallery: string[];
  private size: string[];
  private colour: {
    colour_name: string; 
    hex: string;
  }[];
  private stock: string;
  private desc: string;

  constructor(val: productTypes) {
    this.prod_id = val.prod_id;
    this.type = val.type;
    this.cat = val.cat;
    this.prod_name = val.prod_name;
    this.prod_price = val.prod_price;
    this.thumbnail = val.thumbnail;
    this.gallery = val.gallery;
    this.size = val.size;
    this.colour = val.colour;
    this.stock = val.stock;
    this.desc = val.desc;
  }

  getProdId() {
    return this.prod_id;
  }

  getType() {
    return this.type;
  }

  getCat() {
    return this.cat;
  }

  getProdName() {
    return this.prod_name;
  }

  getProdPrice() {
    return this.prod_price;
  }

  getThumbnail() {
    return this.thumbnail;
  }

  getGallery() {
    return this.gallery;
  }

  getSize() {
    return this.size;
  }

  getColour() {
    return this.colour;
  }

  getStock() {
    return this.stock;
  }

  getDesc() {
    return this.desc;
  }
}

export default Product;
