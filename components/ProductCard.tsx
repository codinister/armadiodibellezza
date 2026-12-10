'use client';

import { productTypes } from '@/app/api/types/productTypes';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { FiArrowRight} from 'react-icons/fi';


const ProductCard = ({
  product,
  onAdd,
}: {
  product: productTypes;
  onAdd: () => void;
}) => {


  return (
    <>
      <article className="product-card">
        <div className="product-image-wrap">
          <Link href={`/item/${product?.prod_id}`}>
          <Image
            src={product.thumbnail || '/empty.jpg'}
            alt=""
            className="cursor-pointer product-image"
            width={400}
            height={400}
          />
          </Link>

          <span className="product-tag">New</span>

          <button className="quick-add" onClick={onAdd}>
            ADD TO BAG <FiArrowRight />
          </button>
        </div>

        <p className="product-category">{product.cat}</p>
        <h3>{product.prod_name}</h3>
        <p className="product-price">{product.prod_price}</p>
      </article>
    </>
  );
};

export default ProductCard;
