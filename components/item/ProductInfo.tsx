'use client';
import { useState } from 'react';
import {
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiPlus,
  FiMinus,
  FiShare2,
} from 'react-icons/fi';
import Currency from '../Currency';
import type { cartTypes, ProductInfoType } from '@/clientTypes/itemTypes';
import { usePathname } from 'next/navigation';
import FacebookShare from '../share/FacebookShare';
import TwitterShare from '../share/TwitterShare';
import LinkedinShare from '../share/LinkedinShare';
import Share from '../share/Share';
import { useSelector } from 'react-redux';

type ProductInfoTypes = {
  prodInfo: ProductInfoType;
};

export default function ProductInfo({ prodInfo }: ProductInfoTypes) {
  const { prod_name, swatches, excerpt, price, sizes, prod_qty, prod_id } =
    prodInfo;

  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState(0);
  const [added, setAdded] = useState(false);

  const [selectedSize, setSelectedSize] = useState(sizes[0]);

  const path = usePathname();
  const url = 'https://www.armadiodibellezza.com' + path;

  const carts = useSelector((state: { order: cartTypes }) => state.order);

  const btn_status = carts.ids.includes(prod_id);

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
          {swatches.map(
            (
              swatch: {
                hex: string;
                colour_name: string;
              },
              index,
            ) => (
              <button
                key={swatch.hex}
                onClick={() => setColor(index)}
                aria-label={`Choose color ${index}`}
                aria-pressed={color === index}
                className={`h-3.75 w-3.75 rounded-full ring-offset-2 ${color === index ? 'ring-1 ring-[#555]' : ''}`}
                style={{ backgroundColor: swatch.hex }}
              />
            ),
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="text-[10px] uppercase tracking-[.12em]">Quantity</span>
        <div className="flex items-center gap-4 border border-[#eee] px-3 py-2 text-[12px]">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            <FiMinus />
          </button>
          <span>{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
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
              onClick={() => setSelectedSize(size)}
              aria-pressed={selectedSize === size}
              className={`min-w-9 border px-3 py-2 text-[12px] transition-colors ${
                selectedSize === size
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
        <button
        disabled={btn_status}
          onClick={() => setAdded(true)}
          className="bg-black px-7 py-3 text-[11px] uppercase tracking-[.12em] 
          text-white enabled:hover:bg-[#bd4d58] disabled:opacity-20 disabled:cursor-not-allowed"
        >
          {added ? 'Added to cart' : 'Add to cart'}
        </button>
        <span className="text-[11px] text-[#777]">
          {added
            ? `${quantity} item${quantity > 1 ? 's' : ''} in your bag`
            : ''}
        </span>
      </div>
      <p className="mt-4 text-[11px] uppercase">
        <span className="text-[#888]">Available:</span> {prod_qty}
        <span className="text-[#6c9c65]"></span>
      </p>
    </section>
  );
}
