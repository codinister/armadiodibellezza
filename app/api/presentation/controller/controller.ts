import FetchAllClothe from '../../application/use-cases/FetchAllClothe';
import FetchAllColour from '../../application/use-cases/FetchAllColour';
import FetchAllDelivery from '../../application/use-cases/FetchAllDelivery';
import FetchAllFeatured from '../../application/use-cases/FetchAllFeatured';
import FetchAllHair from '../../application/use-cases/FetchAllHair';
import FetchAllNewArrival from '../../application/use-cases/FetchAllNewArrival';
import FetchAllPages from '../../application/use-cases/FetchAllPages';
import FetchAllProducts from '../../application/use-cases/FetchAllProducts';
import FetchAllSales from '../../application/use-cases/FetchAllSales';
import FetchAllSettings from '../../application/use-cases/FetchAllSettings';
import FetchAllSize from '../../application/use-cases/FetchAllSize';
import FetchAllSlider from '../../application/use-cases/FetchAllSlider';
import FetchItem from '../../application/use-cases/FetchItem';
import SanityDataFetchingRepository from '../../infrastructure/SanityDataFetchingRepository';

const data = new SanityDataFetchingRepository();

export const fetchAllProducts = async () => {
  return await new FetchAllProducts(data).execute();
};

export const fetchItem = async (id: string) => {
  return await new FetchItem(data).execute(id);
};

export const fetchAllColour = async () => {
  return await new FetchAllColour(data).execute();
};

export const fetchAllDelivery = async () => {
  return await new FetchAllDelivery(data).execute();
};

export const fetchAllClothe = async () => {
  return await new FetchAllClothe(data).execute();
};

export const fetchAllPages = async () => {
  return await new FetchAllPages(data).execute();
};

export const fetchAllFeatured = async () => {
  return await new FetchAllFeatured(data).execute();
};

export const fetchAllHair = async () => {
  return await new FetchAllHair(data).execute();
};

export const fetchAllNewArrival = async () => {
  return await new FetchAllNewArrival(data).execute();
};

export const fetchAllSales = async () => {
  return await new FetchAllSales(data).execute();
};

export const fetchAllSettings = async () => {
  return await new FetchAllSettings(data).execute();
};

export const fetchAllSize = async () => {
  return await new FetchAllSize(data).execute();
};

export const fetchAllSlider = async () => {
  return await new FetchAllSlider(data).execute();
};
