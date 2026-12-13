import SanityDataFetchingRepository from '../../infrastructure/SanityDataFetchingRepository';

class FetchProductById {
  constructor(private data: SanityDataFetchingRepository) {}

  async execute(id: string) {
    const res = await this.data.fetchProductById(id);

    return {
      prod_id: res.getProdId(),
      type: res.getType(),
      cat: res.getCat(),
      prod_name: res.getProdName(),
      prod_price: res.getProdPrice(),
      thumbnail: res.getThumbnail(),
      gallery: res.getGallery(),
      size: res.getSize(),
      colour: res.getColour(),
      stock: res.getStock(),
      desc: res.getDesc(),
    };
  }
}

export default FetchProductById;
