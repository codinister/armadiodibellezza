import { DataFetchingRepository } from '../ports';

class FetchAllDelivery {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllDelivery();

    return result
  }
}

export default FetchAllDelivery;






