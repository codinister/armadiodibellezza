'use client';
import { useState } from 'react';
import {
  FiFacebook,
  FiTwitter,
  FiHeart,
  FiPlus,
  FiMinus,
  FiShare2,
} from 'react-icons/fi';
import { FaPinterestP } from 'react-icons/fa';
import data from '@/data/product.json';

export default function ProductInfo() {
  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState(0);
  const [added, setAdded] = useState(false);

  const product = data.product;

  const swatches = ['#d9a5a8', '#242424', '#c9a24b', '#7da9c5'];

  const [selectedSize, setSelectedSize] = useState('M');

  return (
    <section className="pt-1">
      <h1 className="product-title">{product.title}</h1>

      <div className="mt-2 flex items-center gap-3 text-[11px] text-[#777]">
        <span>Share</span>
        <FiFacebook />
        <FiTwitter />
        <FaPinterestP />
        <FiShare2 />
      </div>

      <p className="mt-2 text-[24px] font-semibold text-[#bd4d58]">
        GHS {product.price.toFixed(2)}
      </p>

      <p className="mt-6 max-w-127.5 text-[13px] leading-[1.8] text-[#555]">
        {product.description}
      </p>

      <div className="mt-5">
        <p className="mb-2 text-[10px] uppercase tracking-[.12em]">Color</p>
        <div className="flex gap-3">
          {swatches.map((swatch, index) => (
            <button
              key={swatch}
              onClick={() => setColor(index)}
              aria-label={`Choose color ${product.colors[index]}`}
              aria-pressed={color === index}
              className={`h-3.75 w-3.75 rounded-full ring-offset-2 ${color === index ? 'ring-1 ring-[#555]' : ''}`}
              style={{ backgroundColor: swatch }}
            />
          ))}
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
          {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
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
          onClick={() => setAdded(true)}
          className="bg-black px-7 py-3 text-[11px] uppercase tracking-[.12em] text-white hover:bg-[#bd4d58]"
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
        <span className="text-[#888]">Condition:</span>{' '}
        <span className="text-[#bd4d58]">{product.condition}</span>
        <span className="mx-3 text-[#ddd]">|</span>
        <span className="text-[#888]">Available:</span>{' '}
        <span className="text-[#6c9c65]">{product.availability}</span>
      </p>
    </section>
  );
}
