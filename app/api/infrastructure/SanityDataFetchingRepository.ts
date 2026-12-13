import { groq } from 'next-sanity';
import serverConfig from '@/state/sanity/serverConfig';
import { DataFetchingRepository } from '../application/ports';
import Delivery from '../domain/entities/Delivery';
import Sales from '../domain/entities/Sales';
import Settings from '../domain/entities/Settings';
import Slider from '../domain/entities/Slider';
import { deliveryTypes } from '../types/deliveryTypes';
import { salesTypes } from '../types/salesTypes';
import { sliderTypes } from '../types/sliderTypes';
import { pageTypes } from '../types/pageTypes';
import Product from '../domain/entities/Product';
import { productTypes } from '../types/productTypes';
import CapitalizeFirstChar from '../domain/value-objects/CapitalizeFirstChar';


const PRODUCT_QUERY_BY_ID = groq`*[_id == $prod_id]{
        'prod_id': _id,
        'type': _type,
          ...prod{
          ..., 
          'cat': cat->cat_name,
          'colour': colour[]->{colour_name, hex},
          'size': size[]->size_name,
          'thumbnail': thumbnail.asset->url, 
          'gallery': gallery[].asset->url
          }
      }
    `;


const PRODUCT_QUERY = groq`*[_type == $type]{
        'prod_id': _id,
        'type': _type,
          ...prod{
          ..., 
          'cat': cat->cat_name,
          'colour': colour[]->{colour_name,hex},
          'size': size[]->size_name,
          'thumbnail': thumbnail.asset->url, 
          'gallery': gallery[].asset->url
          }
      }
    `;

class SanityDataFetchingRepository implements DataFetchingRepository {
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

    async fetchAllCategory(): Promise<string[]> {
    const data = await this.fetchAllProducts();
    const arr = new Set(Object.values(data).map((v: { cat: string }) => v.cat));
    return [...arr];
  }

  async fetchAllProducts(): Promise<Product> {
    const ALL_PRODUCTS_QUERY = groq`*[_type in ['hair','clothe','featured','new_arrival']]{
        'prod_id': _id,
        'type': _type,
        ...prod{
         ..., 
        'cat': cat->cat_name,
        'colour': colour[]->{colour_name, hex},
        'size': size[]->size_name,
        'thumbnail': thumbnail.asset->url, 
          'gallery': gallery[].asset->url
        }
      }
    `;

    const result = await serverConfig.fetch(ALL_PRODUCTS_QUERY);

    return result.map((v: productTypes) => {
return this.queryOutput(v)
    });
  }



  async fetchAllTypes(): Promise<string[]> {
    const data = await this.fetchAllProducts();
    const arr = new Set(
      Object.values(data).map((v: { type: string }) => v.type),
    );
    return [...arr];
  }

  async fetchProductByType(type: string): Promise<Product> {
    const result = await serverConfig.fetch(PRODUCT_QUERY, {
      type,
    });
    return result.map((v: productTypes) => {
    return this.queryOutput(v)
    });
  }

    async fetchProductById(prod_id: string): Promise<Product> {
    const [result] = await serverConfig.fetch(PRODUCT_QUERY_BY_ID, {
      prod_id,
    });

     return this.queryOutput(result)
    
  }


  

  queryOutput(v: productTypes){
     return new Product({
        ...v,
        type: new CapitalizeFirstChar(v.type).getName(),
        cat: new CapitalizeFirstChar(v.cat).getName(),
        prod_name: new CapitalizeFirstChar(v.prod_name).getName()
      });
  }
}

export default SanityDataFetchingRepository;
