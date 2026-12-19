'use client';

import { productTypes } from '@/app/api/types/productTypes';
import ProductCard from '@/components/ProductCard';

type SearchResultType = {
  products: productTypes[];
};

const SearchResult = ({ products }: SearchResultType) => {
  return (
    <div className="grid grid-cols-2 gap-1">
      {products.map((v, k) => (
        <ProductCard key={k} product={v} />
      ))}
    </div>
  );
};

export default SearchResult;
