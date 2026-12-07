import Clothe from '../domain/entities/Clothe';
import Colour from '../domain/entities/Colour';
import Delivery from '../domain/entities/Delivery';
import Featured from '../domain/entities/Featured';
import Hair from '../domain/entities/Hair';
import NewArrival from '../domain/entities/NewArrival';
import Sales from '../domain/entities/Sales';
import Settings from '../domain/entities/Settings';
import Size from '../domain/entities/Size';
import Slider from '../domain/entities/Slider';

export interface DataFetchingRepository {
  fetchAllColour(): Promise<Colour>;
  fetchAllDelivery(): Promise<Delivery>;
  fetchAllClothe(): Promise<Clothe>;
  fetchAllFeatured(): Promise<Featured>;
  fetchAllHair(): Promise<Hair>;
  fetchAllNewArrival(): Promise<NewArrival>;
  fetchAllSales(): Promise<Sales>;
  fetchAllSettings(): Promise<Settings>;
  fetchAllSize(): Promise<Size>;
  fetchAllSlider(): Promise<Slider>;
}
