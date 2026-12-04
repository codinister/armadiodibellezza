'use client';


import { FiArrowRight } from 'react-icons/fi';
import ProductCard from './ProductCard';
import { products } from '@/state/data/data';
import { useState } from 'react';

const Sectionfive = () => {
  const [cart, setCart] = useState(0);

  const addToBag = () => setCart((count) => count + 1);

  return (
    <section className="featured-section" id="featured">
      <div className="featured-title">
        <p className="eyebrow">THE PIECES YOU'LL LOVE</p>
        <h2>FEATURED PRODUCTS</h2>
        <span className="heading-rule" />
      </div>
      <div className="p-6 flex gap-6 sm:flex-row flex-col">
        {products.map((product) => (
          <div key={product.name} className="flex-1">
          <ProductCard  product={product} onAdd={addToBag} />
          </div>
        ))}
      </div>
      <a href="#shop" className="button button-outline featured-more">
        SHOP ALL PRODUCTS <FiArrowRight />
      </a>
    </section>
  );
};

export default Sectionfive;
