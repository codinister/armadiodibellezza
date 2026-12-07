import { groq } from 'next-sanity';
import serverConfig from '@/state/sanity/serverConfig';
import { DataFetchingRepository } from '../application/ports';
import Colour from '../domain/entities/Colour';
import Delivery from '../domain/entities/Delivery';
import NewArrival from '../domain/entities/NewArrival';
import Hair from '../domain/entities/Hair';
import Featured from '../domain/entities/Featured';
import Clothe from '../domain/entities/Clothe';
import Sales from '../domain/entities/Sales';
import Settings from '../domain/entities/Settings';
import Size from '../domain/entities/Size';
import Slider from '../domain/entities/Slider';
import { colourTypes } from '../types/colourTypes';
import { deliveryTypes } from '../types/deliveryTypes';
import { clotheTypes } from '../types/clotheTypes';
import { featuredTypes } from '../types/featuredTypes';
import { hairTypes } from '../types/hairTypes';
import { newArrivalTypes } from '../types/newArrivalTypes';
import { salesTypes } from '../types/salesTypes';
import { sizeTypes } from '../types/sizeTypes';
import { sliderTypes } from '../types/sliderTypes';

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

  async fetchAllClothe(): Promise<Clothe> {
    const query = groq`*[_type == "clothe"] {
        'clth_id': _id,
        'clothecat': clothecat->cat_name,
        'clothe_prod': clothe_prod{
        ..., 
        'colour': colour[]->colour_name,
        'size': size[]->size_name,
        'thumbnail': thumbnail.asset->url, 
        'gallery': gallery[]{ 'image': image.asset->url }
        }

        
      }
    `;

    const result = await serverConfig.fetch(query);

    return result.map((v: clotheTypes) => {
      return new Clothe(v);
    });
  }

  async fetchAllFeatured(): Promise<Featured> {
    const query = groq`
      *[_type == "featured"] {
        'feat_id': _id,
        'featured_prod': featured_prod{
       ..., 
        'colour': colour[]->colour_name,
        'size': size[]->size_name,
        'thumbnail': thumbnail.asset->url, 
        'gallery': gallery[]{ 'image': image.asset->url }
        }
      }
    `;

    const result = await serverConfig.fetch(query);
    return result.map((v: featuredTypes) => {
      return new Featured(v);
    });
  }

  async fetchAllHair(): Promise<Hair> {
    const query = groq`
*[_type == "hair"] {
        'h_id': _id,
        'haircat': haircat->cat_name,
        'hair_prod':hair_prod{
         ..., 
        'colour': colour[]->colour_name,
        'size': size[]->size_name,
        'thumbnail': thumbnail.asset->url, 
        'gallery': gallery[]{ 'image': image.asset->url }
        }
      }
    `;

    const result = await serverConfig.fetch(query);

    return result.map((v: hairTypes) => {
      return new Hair(v);
    });
  }

  async fetchAllNewArrival(): Promise<NewArrival> {
    const query = groq`
      *[_type == "new_arrival"] {
        'na_id': _id,
        'newarrival_prod': newarrival_prod{
      ..., 
        'colour': colour[]->colour_name,
        'size': size[]->size_name,
        'thumbnail': thumbnail.asset->url, 
        'gallery': gallery[]{ 'image': image.asset->url }
        }
      }
    `;

    const result = await serverConfig.fetch(query);

    return result.map((v: newArrivalTypes) => {
      return new NewArrival(v);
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
}

export default SanityDataFetchingRepository;
