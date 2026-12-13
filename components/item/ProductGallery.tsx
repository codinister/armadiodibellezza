
'use client';

import { useState } from 'react';
import Image from 'next/image';
import data from '@/data/product.json';
import { ProductGalleryType } from '@/clientTypes/itemTypes';

type ProductGalleryTypes = {
  prodgallery: ProductGalleryType;
};

export default function ProductGallery({ prodgallery }: ProductGalleryTypes) {
  const [active, setActive] = useState(0);

  const images = data.product.images;
  const { gallery, img } = prodgallery;

  return (
    <div className="min-w-0">
      {/* Main Product Image */}
      <div className="product-image relative aspect-[.98] overflow-hidden">
        <Image
          src={active ? gallery[active]: img}
          alt={data.product.title}
          fill
          priority={active === 0}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {/* Product Thumbnails */}
      <div className="mt-3 grid grid-cols-3 gap-3 sm:gap-4">
        {gallery?.slice(0,3).map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View product image ${index + 1}`}
            aria-pressed={active === index}
            className={`relative aspect-[1.15] overflow-hidden border ${
              active === index
                ? 'border-black'
                : 'border-transparent'
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 640px) 33vw, 150px"
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
