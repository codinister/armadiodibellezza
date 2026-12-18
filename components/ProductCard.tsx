'use client';

import { productTypes } from '@/app/api/types/productTypes';
import Image from 'next/image';
import Link from 'next/link';
import Currency from './Currency';
import CartBtn from './cart/CartBtn';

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
          <CartBtn
            clss="quick-add"
            product={{
              prod_qty: 1,
              prod_id: product?.prod_id ?? '',
              prod_name: product?.prod_name ?? '',
              size: product.size?.[0] ?? '',
              colour: product.colour?.[0]?.hex ?? '',
              prod_price: product.prod_price ?? '',
              thumbnail: product.thumbnail ?? '',
              stock: product.stock ?? '',
            }}
          />
        </div>

        <p className="product-category">{product.cat}</p>
        <h3>{product.prod_name}</h3>
        <p className="product-price">
          <Currency /> {product.prod_price}
        </p>
      </article>
    </>
  );
};

export default ProductCard;
