import { DataFetchingRepository } from '../ports';

class FetchAllSettings {
  constructor(private data: DataFetchingRepository) {}

  async execute() {
    const result = await this.data.fetchAllSettings();

    return result
  }
}

export default FetchAllSettings;
