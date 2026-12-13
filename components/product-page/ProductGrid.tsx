import type { productTypes } from '@/app/api/types/productTypes';

import ProductCard from '../ProductCard';

export default function ProductGrid({
  products,
}: {
  products: productTypes[];
}) {
  return (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
      {products.map((p) => (
        <ProductCard product={p} key={p.prod_id} />
      ))}
    </div>
  );
}
