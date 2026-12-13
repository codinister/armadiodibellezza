
import Delivery from '../domain/entities/Delivery';
import Product from '../domain/entities/Product';
import Sales from '../domain/entities/Sales';
import Settings from '../domain/entities/Settings';
import Slider from '../domain/entities/Slider';
import type { pageTypes } from '../types/pageTypes';
import { productTypes } from '../types/productTypes';

export interface DataFetchingRepository {
  fetchAllCategory(): Promise<string[]>;
  fetchAllTypes(): Promise<string[]>;
  fetchAllDelivery(): Promise<Delivery>;
  fetchAllSales(): Promise<Sales>;
  fetchAllSettings(): Promise<Settings>;
  fetchAllSlider(): Promise<Slider>;
  fetchAllPages(): Promise<pageTypes>;
  fetchAllProducts(): Promise<Product>;
  fetchProductByType(type: string): Promise<Product>;
  fetchProductById(prod_id: string): Promise<Product>
}
