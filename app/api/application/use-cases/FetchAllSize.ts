import { DataFetchingRepository } from '../ports';

class FetchAllSize {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllSize();

    return result
  }
}

export default FetchAllSize;
