'use client';

import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProductCard from './ProductCard';
import { useState } from 'react';
import useGetQuery from '@/state/query/useGetQuery';
import { productTypes } from '@/app/api/types/productTypes';
import Link from 'next/link';
import catNormalization from '@/utils/catNormalization';

const Sectionthree = () => {
  const [slide, setSlide] = useState(0);

  const [cart, setCart] = useState(0);

  const addToBag = () => setCart((count) => count + 1);

  const { isPending, isError, data, error } = useGetQuery(
    'newarrival',
    'newarrival',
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
    <section className="section-shell arrivals" id="shop">
      <div className="section-heading">
        <p className="eyebrow">FRESH FINDS, JUST FOR YOU</p>
        <h2>NEW ARRIVALS</h2>
        <span className="heading-rule" />
      </div>
      <div className="product-carousel-controls">
        <button
          aria-label="Previous products"
          onClick={() => setSlide(Math.max(0, slide - 1))}
        >
          <FiChevronLeft />
        </button>
        <button
          aria-label="Next products"
          onClick={() => setSlide(Math.min(1, slide + 1))}
        >
          <FiChevronRight />
        </button>
      </div>
      <div className="product-grid arrivals-grid" data-slide={slide}>
        {products.slice(slide, slide + 3).map((product: productTypes) => (

            <ProductCard   key={product.prod_id} product={product} onAdd={addToBag} />
        
        ))}
      </div>
      <Link href="/product/new_arrival" className="text-link centered-link">
        VIEW ALL NEW ARRIVALS <FiArrowRight />
      </Link>
    </section>
  );
};

export default Sectionthree;
