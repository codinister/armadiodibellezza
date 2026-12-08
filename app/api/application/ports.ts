import Colour from '../domain/entities/Colour';
import Delivery from '../domain/entities/Delivery';
import Product from '../domain/entities/Product';
import Sales from '../domain/entities/Sales';
import Settings from '../domain/entities/Settings';
import Size from '../domain/entities/Size';
import Slider from '../domain/entities/Slider';
import { pageTypes } from '../types/pageTypes';

export interface DataFetchingRepository {
  fetchAllColour(): Promise<Colour>;
  fetchAllDelivery(): Promise<Delivery>;
  fetchAllSales(): Promise<Sales>;
  fetchAllSettings(): Promise<Settings>;
  fetchAllSize(): Promise<Size>;
  fetchAllSlider(): Promise<Slider>;
  fetchAllPages(): Promise<pageTypes>;
  fetchAllProducts(): Promise<Product>;
  fetchProduct(prod: string): Promise<Product>;
  fetchItem(id: string): Promise<Product>;
}
