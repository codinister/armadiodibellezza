'use client';
import { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';
import Currency from '../Currency';
import type { cartTypes, ProductInfoType } from '@/clientTypes/itemTypes';
import { usePathname } from 'next/navigation';
import FacebookShare from '../share/FacebookShare';
import TwitterShare from '../share/TwitterShare';
import LinkedinShare from '../share/LinkedinShare';
import Share from '../share/Share';
import CartBtn from '../cart/CartBtn';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateColour,
  updateQty,
  updateSize,
} from '@/state/redux/reducers/cartSlice';

type ProductInfoTypes = {
  prodInfo: ProductInfoType;
};

export default function ProductInfo({ prodInfo }: ProductInfoTypes) {
  const {
    prod_qty,
    prod_name,
    swatches,
    excerpt,
    price,
    sizes,
    prod_id,
    thumbnail,
    stock,
  } = prodInfo;

  const [quantity, setQuantity] = useState(prod_qty);
  const [color, setColor] = useState(swatches[0]?.hex);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);

  const carts = useSelector((state: { order: cartTypes }) => state.order);

  const arr = carts?.ids;
  const item = carts.cart[prod_id];

  const dispatch = useDispatch();

  const path = usePathname();
  const url = 'https://www.armadiodibellezza.com' + path;

  const product = {
    prod_qty: quantity,
    prod_id,
    prod_name,
    size: selectedSize,
    colour: color,
    prod_price: price,
    thumbnail,
    stock,
  };

  const itemColor = item?.colour ?? color;
  const itemSize = item?.size ?? selectedSize;
  const itemQty = item?.qty ?? quantity;
  
  return (
    <section className="pt-1">
      <h1 className="product-title">{prod_name}</h1>

      <div className="mt-2 flex items-center gap-3 text-[11px] text-[#777]">
        <span>Share</span>
        <FacebookShare url={url} />
        <TwitterShare url={url} text={excerpt} />
        <LinkedinShare url={url} />
        <Share url={url} />
      </div>

      <p className="mt-2 text-[24px] font-semibold text-[#bd4d58]">
        <Currency /> {Number(price).toFixed(2)}
      </p>

      <p className="mt-6 max-w-127.5 text-[13px] leading-[1.8] text-[#555]">
        {excerpt}
      </p>

      <div className="mt-5">
        <p className="mb-2 text-[10px] uppercase tracking-[.12em]">Color</p>
        <div className="flex gap-3">
          {swatches.map((swatch: { hex: string; colour_name: string }) => {
            return (
              <button
                key={swatch.hex}
                onClick={() => {
                  if (arr.includes(prod_id)) {
                    dispatch(updateColour({ prod_id, colour: swatch.hex }));
                  } else {
                    setColor(swatch.hex);
                  }
                }}
                aria-label={`Choose color ${swatch.hex}`}
                aria-pressed={itemColor === swatch.hex}
                className={`h-3.75 w-3.75 rounded-full ring-offset-2 ${itemColor === swatch.hex ? 'ring-1 ring-[#555]' : ''}`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="text-[10px] uppercase tracking-[.12em]">Quantity</span>
        <div className="flex items-center gap-4 border border-[#eee] px-3 py-2 text-[12px]">
          <button
            onClick={() => {
              const qty = Number(quantity) - 1;
              const calc = qty < 1 ? 1 : qty;
              if (arr.includes(prod_id)) {
                dispatch(updateQty({ prod_id, qty: calc }));
              } else {
                setQuantity(calc);
              }
            }}

            aria-label="Decrease quantity"
          >
            <FiMinus />
          </button>
          <span>{itemQty}</span>
          <button
            onClick={() => {
              const qty = Number(quantity) + 1;
              const calc = qty > Number(stock) ? Number(stock) : qty;
              if (arr.includes(prod_id)) {
                dispatch(updateQty({ prod_id, qty: calc }));
              } else {
                setQuantity(calc);
              }
            }}
            aria-label="Increase quantity"
          >
            <FiPlus />
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <span className="text-[10px] uppercase tracking-[.12em]">Sizes</span>

        <div className="flex flex-wrap items-center gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                if (arr.includes(prod_id)) {
                  dispatch(updateSize({ prod_id, size }));
                } else {
                  setSelectedSize(size);
                }
              }}
              aria-pressed={itemSize === size}
              className={`min-w-9 border px-3 py-2 text-[12px] transition-colors ${
                itemSize === size
                  ? 'border-black bg-black text-white'
                  : 'border-[#eee] hover:border-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <CartBtn clss="itembtn" product={product} />
      </div>
      <p className="mt-4 text-[11px] uppercase">
        <span className="text-[#888]">Available:</span> {stock}
        <span className="text-[#6c9c65]"></span>
      </p>
    </section>
  );
}
