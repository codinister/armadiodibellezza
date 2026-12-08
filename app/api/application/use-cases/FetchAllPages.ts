import { DataFetchingRepository } from '../ports';

class FetchAllPages {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllPages();

    return result
  }
}

export default FetchAllPages;
