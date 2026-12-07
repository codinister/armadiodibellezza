import { DataFetchingRepository } from '../ports';

class FetchAllHair {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllHair();

    return result
  }
}

export default FetchAllHair;
