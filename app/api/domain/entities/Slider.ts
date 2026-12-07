import type { sliderTypes } from '../../types/sliderTypes';

class Slider {
  private readonly sld_id: string;
  private image: string;
  private title: string;
  constructor(val: sliderTypes) {
    this.sld_id = val.sld_id;
    this.image = val.image;
    this.title = val.title;
  }
  getSliderId() {
    return this.sld_id;
  }

  getImage() {
    return this.image;
  }

  getTitle() {
    return this.title;
  }
}

export default Slider;
