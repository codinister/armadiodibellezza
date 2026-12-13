

export type productTypes = {
  prod_id: string; 
  type: string;
  cat: string;
  prod_name: string;
  prod_price: string;
  thumbnail: string;
  gallery: string[];
  size: string[];
  colour: {
    colour_name: string; 
    hex: string;
  }[];
  stock: string;
  desc: string;
};
