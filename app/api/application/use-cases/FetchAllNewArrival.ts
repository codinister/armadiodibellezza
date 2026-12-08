import { DataFetchingRepository } from '../ports';

class FetchAllNewArrival {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchProduct('new_arrival');

    return result
  }
}

export default FetchAllNewArrival;
