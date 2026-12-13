export type ProductInfoType = {
  swatches: { colour_name: string; hex: string }[];
  excerpt: string;
  price: string;
  prod_name: string;
  sizes: string[];
  prod_qty: string;
};

export type ProductGalleryType = {
  gallery: string[];
  img: string;
};
