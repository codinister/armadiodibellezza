'use client';

import ProductListing from '@/components/product-page/ProductListing';
import useGetQuery from '@/state/query/useGetQuery';
import { useParams } from 'next/navigation';

const Cat = () => {

  const { slug } = useParams();

    const { isPending, isError, data, error } = useGetQuery(
    `${slug}`,
    `products/cat/${slug}`,
  );

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  const products = {...data?.data, title: slug}


  return (
    <section className="section-shell">
      <ProductListing prod={products} />
    </section>
  );
};

export default Cat;
