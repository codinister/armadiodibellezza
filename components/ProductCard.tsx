'use client';

import { productTypes } from '@/app/api/types/productTypes';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import Currency from './Currency';

const ProductCard = ({ product }: { product: productTypes }) => {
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

          <button className="quick-add">
            ADD TO BAG <FiArrowRight />
          </button>
        </div>

        <p className="product-category">{product.cat}</p>
        <h3>{product.prod_name}</h3>
        <p className="product-price"><Currency /> {product.prod_price}</p>
      </article>
    </>
  );
};

export default ProductCard;
