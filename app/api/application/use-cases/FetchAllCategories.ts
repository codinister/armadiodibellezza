import { DataFetchingRepository } from '../ports';

class FetchAllCategories {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllCategory();

    return result;
  }
}

export default FetchAllCategories;
