'use client';

import ProductListing from '@/components/product-page/ProductListing';
import useGetQuery from '@/state/query/useGetQuery';

const Product = () => {
  const { isPending, isError, data, error } = useGetQuery(
    'productssdd',
    `products`,
  );

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  const products = { ...data?.data, title: 'All Products' };

  return (
    <section className="section-shell">
      <ProductListing prod={products} />
    </section>
  );
};

export default Product;
