import { DataFetchingRepository } from '../ports';




class FetchProductByType {
  constructor(private data: DataFetchingRepository) {}

  async execute(type: string) {
    const result = await this.data.fetchProductByType(type);

    return result
  }
}

export default FetchProductByType
