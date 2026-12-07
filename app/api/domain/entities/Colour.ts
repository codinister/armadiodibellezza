import type { colourTypes } from '../../types/colourTypes';

class Colour {
  private readonly col_id: string;
  private colour_name: string;
  private hex: string;

  constructor(val: colourTypes) {
    this.col_id = val.col_id;
    this.colour_name = val.colour_name;
    this.hex = val.hex;
  }

  getColId() {
    return this.col_id;
  }
  getColourName() {
    return this.colour_name;
  }
  getHex() {
    return this.hex;
  }

  //Update Colour
  updateColourName(val: string) {
    this.colour_name = val;
  }
  updateHex(val: string) {
    this.hex = val;
  }
}

export default Colour;
