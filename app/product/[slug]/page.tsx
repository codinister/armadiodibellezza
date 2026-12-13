'use client';

import ProductListing from '@/components/product-page/ProductListing';
import useGetQuery from '@/state/query/useGetQuery';
import { useParams } from 'next/navigation';

const Product = () => {

const {slug} = useParams()


  const { isPending, isError, data, error } = useGetQuery(
    `products${slug}`,
    `products/type/${slug}`,
  );

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  const products = { ...data?.data, title: slug };

  return (
    <section className="section-shell">
      <ProductListing prod={products} />
    </section>
  );
};

export default Product;
