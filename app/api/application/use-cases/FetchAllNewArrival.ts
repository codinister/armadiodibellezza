import { DataFetchingRepository } from '../ports';

class FetchAllNewArrival {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllNewArrival();

    return result
  }
}

export default FetchAllNewArrival;
