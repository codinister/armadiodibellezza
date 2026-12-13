import { productTypes } from '@/app/api/types/productTypes';
import ProductCard from '../ProductCard';

export default function ProductGrid({
  products,
}: {
  products: productTypes[];
}) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-8">
      {products.map((product) => (
        <ProductCard key={product.prod_id} product={product} />
      ))}
    </div>
  );
}
