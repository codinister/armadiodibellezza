import type { sizeTypes } from '../../types/sizeTypes';

class Size {
  private readonly sz_id: string;
  private size_name: string;

  constructor(val: sizeTypes) {
    this.sz_id = val.sz_id;
    this.size_name = val.size_name;
  }
  getSizeId() {
    return this.sz_id;
  }
  getSizeName() {
    return this.size_name;
  }
}

export default Size;
