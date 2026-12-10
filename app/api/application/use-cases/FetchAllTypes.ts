import { DataFetchingRepository } from '../ports';

class FetchAllTypes {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllTypes();

    return result;
  }
}

export default FetchAllTypes
