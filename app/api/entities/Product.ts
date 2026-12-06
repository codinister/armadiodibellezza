import { productTypes } from '../types/productTypes';

class Product {
  private readonly prod_id: string;
  private prod_name: string;
  private prod_price: string;
  private thumbnail: string;
  private gallery: { image: string }[];
  private size: string;
  private colour: string;
  private stock: string;
  private cat: string;
  private date: Date;
  constructor(value: productTypes) {
    this.prod_id = value.prod_id;
    this.prod_name = value.prod_name;
    this.prod_price = value.prod_price;
    this.thumbnail = value.thumbnail;
    this.gallery = value.gallery;
    this.size = value.size;
    this.colour = value.colour;
    this.stock = value.stock;
    this.cat = value.cat;
    this.date = value.date;
  }

  getProdId() {
    return this.prod_id;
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

  getCat() {
    return this.cat;
  }

  getDate() {
    return this.date;
  }

  //Update Product

  updateProdName(value: string) {
    this.prod_name = value;
  }

  updateProdPrice(value: string) {
    this.prod_price = value;
  }

  updateThumbnail(value: string) {
    this.thumbnail = value;
  }

  updateGallery(value: { image: string }[]) {
    this.gallery = value;
  }

  updateSize(value: string) {
    this.size = value;
  }
  updateColour(value: string) {
    this.colour = value;
  }

  updateStock(value: string) {
    this.stock = value;
  }

  updateCat(value: string) {
    this.cat = value;
  }

  updateDate(value: Date) {
    this.date = value;
  }
}

export default Product;
