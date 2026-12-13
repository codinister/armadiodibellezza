'use client';

import { useMemo, useState } from 'react';
import FilterSidebar from './FilterSidebar';
import ProductGrid from './ProductGrid';
import { FiGrid, FiList, FiChevronDown, FiChevronRight } from 'react-icons/fi';
import BreadcrumbBanner from '../item/BreadcrumbBanner';
import { productTypes } from '@/app/api/types/productTypes';
import Image from 'next/image';

type ProductListingType = {
  prod: {
    product: productTypes[];
    colour: {
      colour_name: string; 
      hex: string;
    }[];
    size: string[];
    price: string[];
    title: string;
  };
};

export default function ProductListing({ prod }: ProductListingType) {
  const [sort, setSort] = useState('default');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);

  const products = useMemo(() => {
    const sorted = [...prod.product];
    if (sort === 'price-low')
      sorted.sort((a, b) => Number(a.prod_price) - Number(b.prod_price));
    if (sort === 'price-high')
      sorted.sort((a, b) => Number(a.prod_price) - Number(a.prod_price));
    if (sort === 'name')
      sorted.sort((a, b) => a.prod_name.localeCompare(b.prod_name));
    return sorted;
  }, [sort]);

  const visible = page === 1 ? products.slice(0, 9) : products.slice(9);

  return (
    <div className="mx-auto max-w-360  pb-20 pt-7">
      <BreadcrumbBanner title={prod?.title} />

      <div className="grid grid-cols-1 gap-7 md:grid-cols-[205px_minmax(0,1fr)] lg:gap-8">
        <FilterSidebar
          size={prod?.size}
          colour={prod?.colour}
          price={prod?.price}
        />

        <section className="min-w-0">
          <div className="mb-3 flex min-h-7.5 flex-wrap items-center justify-between gap-3 border-b border-[#eee] pb-3">
            <div className="flex items-center gap-3 text-[#999]">
              <button
                aria-label="Grid view"
                onClick={() => setView('grid')}
                className={view === 'grid' ? 'text-[#d66a69]' : ''}
              >
                <FiGrid size={15} />
              </button>

              <button
                aria-label="List view"
                onClick={() => setView('list')}
                className={view === 'list' ? 'text-[#d66a69]' : ''}
              >
                <FiList size={16} />
              </button>

              <label className="ml-2 flex items-center gap-2 text-[10px] text-[#777]">
                Sort by:
                <span className="relative">
                  <select
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setPage(1);
                    }}
                    className="appearance-none bg-transparent pr-4 text-[10px] text-[#777] outline-none"
                  >
                    <option value="default">Relevance</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                    <option value="name">Product name</option>
                  </select>
                  <FiChevronDown
                    className="pointer-events-none absolute right-0 top-0.5"
                    size={11}
                  />
                </span>
              </label>
            </div>
            <p className="text-[10px] text-[#999]">There are 12 products.</p>
          </div>

          <div className={view === 'grid' ? '' : 'space-y-4'}>
            {view === 'grid' ? (
              <ProductGrid products={visible as productTypes[]} />
            ) : (
              visible.map((p) => (
                <div
                  key={p.prod_id}
                  className="flex gap-4 border-b border-[#eee] pb-4"
                >
                  <div className="relative h-28 w-24 shrink-0 bg-[#f6f6f6]">
                    <Image
                      src={p.thumbnail}
                      alt={p.prod_name}
                      fill
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="pt-3">
                    <h3 className="text-xs font-medium">{p.prod_name}</h3>
                    <p className="mt-2 text-xs text-[#777]">
                      ${Number(p.prod_price).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="mt-7 flex items-center justify-between border-t border-[#eee] pt-4 text-[10px] text-[#999]">
            <span>Showing {page === 1 ? '1-9' : '10-12'} of 12 item(s)</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPage(1)}
                disabled={page === 1}
                className={page === 1 ? 'text-[#d66a69]' : 'hover:text-black'}
              >
                1
              </button>
              <button
                onClick={() => setPage(2)}
                disabled={page === 2}
                className={page === 2 ? 'text-[#d66a69]' : 'hover:text-black'}
              >
                2
              </button>
              <button
                aria-label="Next page"
                onClick={() => setPage(page === 1 ? 2 : 1)}
              >
                <FiChevronRight size={13} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
