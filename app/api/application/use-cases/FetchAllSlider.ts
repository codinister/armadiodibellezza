import { DataFetchingRepository } from '../ports';

class FetchAllSlider {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllSlider();

    return result
  }
}

export default FetchAllSlider;
