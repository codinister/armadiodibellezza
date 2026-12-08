import { DataFetchingRepository } from '../ports';

class FetchItem {
  
  constructor(private data: DataFetchingRepository) {}

  async execute(id: string) {
    const result = await this.data.fetchItem(id);
    return result;
  }

}

export default FetchItem;
