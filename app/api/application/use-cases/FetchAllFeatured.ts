import { DataFetchingRepository } from '../ports';

class FetchAllFeatured {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchProduct('featured');

    return result
  }
}

export default FetchAllFeatured;
