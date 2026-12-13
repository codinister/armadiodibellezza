import FetchAllCategories from '../../application/use-cases/FetchAllCategories';
import FetchAllDelivery from '../../application/use-cases/FetchAllDelivery';
import FetchAllPages from '../../application/use-cases/FetchAllPages';
import FetchAllProducts from '../../application/use-cases/FetchAllProducts';
import FetchAllSales from '../../application/use-cases/FetchAllSales';
import FetchAllSettings from '../../application/use-cases/FetchAllSettings';
import FetchAllSlider from '../../application/use-cases/FetchAllSlider';
import FetchAllTypes from '../../application/use-cases/FetchAllTypes';
import FetchUniqueCats from '../../application/use-cases/FetchProductByCat';
import FetchProductById from '../../application/use-cases/FetchProductById';
import FetchProductByType from '../../application/use-cases/FetchProductByType';
import SanityDataFetchingRepository from '../../infrastructure/SanityDataFetchingRepository';

const data = new SanityDataFetchingRepository();

export const fetchAllProducts = async () => {
  return await new FetchAllProducts(data).execute();
};

export const fetchProductById = async (id: string) => {
  return await new FetchProductById(data).execute(id);
};

export const fetchUniqueCats = async () => {
  return await new FetchUniqueCats(data).execute();
};

export const fetchAllCategories = async () => {
  return await new FetchAllCategories(data).execute();
};

export const fetchAllTypes = async () => {
  return await new FetchAllTypes(data).execute();
};

export const fetchAllDelivery = async () => {
  return await new FetchAllDelivery(data).execute();
};

export const fetchAllPages = async () => {
  return await new FetchAllPages(data).execute();
};

export const fetchProductByType = async (slug: string) => {
  return await new FetchProductByType(data).execute(slug);
};

export const fetchAllSales = async () => {
  return await new FetchAllSales(data).execute();
};

export const fetchAllSettings = async () => {
  return await new FetchAllSettings(data).execute();
};

export const fetchAllSlider = async () => {
  return await new FetchAllSlider(data).execute();
};
