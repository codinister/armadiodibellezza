import { DataFetchingRepository } from '../ports';

class FetchUniqueCats {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllProducts();

    const data = Object.values(result).reduce((a, b) => {
      a[b.cat] = b;
      return a;
    }, {});

    return Object.values(data);
  }
}

export default FetchUniqueCats
