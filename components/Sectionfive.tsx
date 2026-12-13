'use client';


import { FiArrowRight } from 'react-icons/fi';
import ProductCard from './ProductCard';
import useGetQuery from '@/state/query/useGetQuery';
import { productTypes } from '@/app/api/types/productTypes';
import Link from 'next/link';

const Sectionfive = () => {




    const { isPending, isError, data, error } = useGetQuery(
    'featuredproduct',
    'products/type/featured',
  );

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  const products = data?.data;

  return (
    <section className="featured-section" id="featured">
      <div className="featured-title">
        <p className="eyebrow">THE PIECES YOU&apos;LL LOVE</p>
        <h2>FEATURED PRODUCTS</h2>
        <span className="heading-rule" />
      </div>
      <div className="p-6 flex gap-6 sm:flex-row flex-col">
        {products && products.product.map((product: productTypes) => (
          <div key={product.prod_id} className="flex-1">
          <ProductCard  product={product} />
          </div>
        ))}
      </div>
      <Link href="/product/featured" className="button button-outline featured-more">
        SHOP ALL FEATURED <FiArrowRight />
      </Link>
    </section>
  );
};

export default Sectionfive;
