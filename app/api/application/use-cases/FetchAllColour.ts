import { DataFetchingRepository } from '../ports';

class FetchAllColour {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllColour();

    return result
  }
}

export default FetchAllColour;






