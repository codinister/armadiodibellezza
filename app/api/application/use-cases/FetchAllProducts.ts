import { DataFetchingRepository } from '../ports';

class FetchAllProducts {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllProducts();

    return result
  }
}

export default FetchAllProducts

