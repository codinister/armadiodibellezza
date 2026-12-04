'use client';

import { products } from '@/state/data/data';
import { useState } from 'react';
import { FiArrowRight, FiHeart } from 'react-icons/fi';

const ProductCard = ({
  product,
  onAdd,
}: {
  product: (typeof products)[number];
  onAdd: () => void;
}) => {
  const [liked, setLiked] = useState(false);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          className={`wish-button ${liked ? 'is-liked' : ''}`}
          aria-label="Add to wishlist"
          onClick={() => setLiked(!liked)}
        >
          <FiHeart />
        </button>
        <button className="quick-add" onClick={onAdd}>
          ADD TO BAG <FiArrowRight />
        </button>
      </div>
      <p className="product-category">{product.category}</p>
      <h3>{product.name}</h3>
      <p className="product-price">{product.price}</p>
    </article>
  );
};

export default ProductCard;
