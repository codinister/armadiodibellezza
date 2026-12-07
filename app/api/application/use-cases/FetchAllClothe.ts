import { DataFetchingRepository } from '../ports';

class FetchAllClothe {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllClothe();

    return result
  }
}

export default FetchAllClothe

