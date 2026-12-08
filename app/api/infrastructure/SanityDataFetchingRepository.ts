import { groq } from 'next-sanity';
import serverConfig from '@/state/sanity/serverConfig';
import { DataFetchingRepository } from '../application/ports';
import Colour from '../domain/entities/Colour';
import Delivery from '../domain/entities/Delivery';
import Sales from '../domain/entities/Sales';
import Settings from '../domain/entities/Settings';
import Size from '../domain/entities/Size';
import Slider from '../domain/entities/Slider';
import { colourTypes } from '../types/colourTypes';
import { deliveryTypes } from '../types/deliveryTypes';
import { salesTypes } from '../types/salesTypes';
import { sizeTypes } from '../types/sizeTypes';
import { sliderTypes } from '../types/sliderTypes';
import { pageTypes } from '../types/pageTypes';
import Product from '../domain/entities/Product';
import { productTypes } from '../types/productTypes';

const PRODUCT_QUERY = groq`*[_type == $prod]{
        'prod_id': _id,
          ...prod{
          ..., 
          'cat': cat->cat_name,
          'colour': colour[]->colour_name,
          'size': size[]->size_name,
          'thumbnail': thumbnail.asset->url, 
          'gallery': gallery[].asset->url
          }
      }
    `;

class SanityDataFetchingRepository implements DataFetchingRepository {
  async fetchAllColour(): Promise<Colour> {
    const query = groq`
      *[_type == "colour"] {
        "col_id": _id,
        colour_name,
        hex
      }
    `;

    const result = await serverConfig.fetch(query);

    return result.map((v: colourTypes) => {
      return new Colour(v);
    });
  }

  async fetchAllDelivery(): Promise<Delivery> {
    const query = groq`
      *[_type == "delivery"] {
        'd_id': _id,
        amount,
        'date': _createdAt,
        dest
      }
    `;

    const result = await serverConfig.fetch(query);

    return result.map((v: deliveryTypes) => {
      return new Delivery(v);
    });
  }

  async fetchAllSales(): Promise<Sales> {
    const query = groq`
      *[_type == "sales"] {
          ...,
          's_id': _id,
          'date': _createdAt,
          'items': sales.items.itemlist
      }
    `;

    const result = await serverConfig.fetch(query);

    return result.map((v: salesTypes) => {
      return new Sales(v);
    });
  }

  async fetchAllSettings(): Promise<Settings> {
    const query = groq`
      *[_type == "settings"]{
        ...,
        'sett_id': _id,
        'logo': logo.asset->url
      }
    `;

    const [result] = await serverConfig.fetch(query);

    return new Settings(result);
  }

  async fetchAllSize(): Promise<Size> {
    const query = groq`
      *[_type == "size"] {
        'sz_id': _id,
        size_name
      }
    `;

    const result = await serverConfig.fetch(query);
    return result.map((v: sizeTypes) => {
      return new Size(v);
    });
  }

  async fetchAllPages(): Promise<pageTypes> {
    const query = groq`*[_type == "pages"]`;

    const result = await serverConfig.fetch(query);
    return result;
  }

  async fetchAllSlider(): Promise<Slider> {
    const query = groq`
      *[_type == "slider"] {
        'sld_id': _id,
        title,
        'image': image.asset->url
      }
    `;

    const result = await serverConfig.fetch(query);

    return result.map((v: sliderTypes) => {
      return new Slider(v);
    });
  }

  async fetchItem(id: string): Promise<Product> {
    const ITEM_QUERY = groq`*[_id  == $id]{
        'prod_id': _id,
        ...prod{
        ..., 
        'cat': cat->cat_name,
        'colour': colour[]->colour_name,
        'size': size[]->size_name,
        'thumbnail': thumbnail.asset->url, 
         'gallery': gallery[].asset->url
        }
      }
    `;

    const [result] = await serverConfig.fetch(ITEM_QUERY, { id });

    return new Product(result);
  }

  async fetchAllProducts(): Promise<Product> {
    const ALL_PRODUCTS_QUERY = groq`*[_type in ['hair','clothe','featured','newarrival']]{
        'prod_id': _id,
        ...prod{
         ..., 
        'cat': cat->cat_name,
        'colour': colour[]->colour_name,
        'size': size[]->size_name,
        'thumbnail': thumbnail.asset->url, 
          'gallery': gallery[].asset->url
        }
      }
    `;

    const result = await serverConfig.fetch(ALL_PRODUCTS_QUERY);

    return result.map((v: productTypes) => {
      return new Product(v);
    });
  }

  async fetchProduct(prod: string): Promise<Product> {
    const result = await serverConfig.fetch(PRODUCT_QUERY, {
      prod,
    });
    return result.map((v: productTypes) => {
      return new Product(v);
    });
  }
}

export default SanityDataFetchingRepository;
