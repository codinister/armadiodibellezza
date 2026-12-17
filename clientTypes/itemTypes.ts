export type itemTypes = {
  prod_id: string;
  qty: number;
  prod_name: string;
  size: string;
  colour: string;
  unit_price: string;
  amount: string;
  img: string;
  stock: string
};




export type cartTypes = {
  cart: Record<string, itemTypes>;
  amount: number; 
  count: number;
  ids: string[];
};

export type ProductInfoType = {
  swatches: { colour_name: string; hex: string }[];
  excerpt: string;
  price: string;
  prod_name: string;
  sizes: string[];
  prod_qty: string;
  prod_id: string;
};

export type ProductGalleryType = {
  gallery: string[];
  img: string;
};
