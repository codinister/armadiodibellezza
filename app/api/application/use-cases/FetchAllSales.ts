import { DataFetchingRepository } from '../ports';

class FetchAllSales {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllSales();

    return result
  }
}

export default FetchAllSales;
