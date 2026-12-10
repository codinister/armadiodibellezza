
import Delivery from '../domain/entities/Delivery';
import Product from '../domain/entities/Product';
import Sales from '../domain/entities/Sales';
import Settings from '../domain/entities/Settings';
import Slider from '../domain/entities/Slider';
import type { pageTypes } from '../types/pageTypes';

export interface DataFetchingRepository {
  fetchAllCategory(): Promise<string[]>;
  fetchAllTypes(): Promise<string[]>;
  fetchAllDelivery(): Promise<Delivery>;
  fetchAllSales(): Promise<Sales>;
  fetchAllSettings(): Promise<Settings>;
  fetchAllSlider(): Promise<Slider>;
  fetchAllPages(): Promise<pageTypes>;
  fetchAllProducts(): Promise<Product>;
  fetchProduct(prod: string): Promise<Product>;
}
