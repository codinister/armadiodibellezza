'use client';

import { useMemo, useState } from 'react';
import FilterSidebar from './FilterSidebar';
import ProductGrid from './ProductGrid';
import { FiGrid, FiList, FiChevronDown, FiChevronRight } from 'react-icons/fi';
import BreadcrumbBanner from '../item/BreadcrumbBanner';
import type { productTypes } from '@/app/api/types/productTypes';

import Image from 'next/image';
import Currency from '../Currency';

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

type FilterType = {
  size: string[];
  colour: string[];
  price: string[];
};

export default function ProductListing({ prod }: ProductListingType) {
  const [sort, setSort] = useState('default');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);

  const [selectedFilters, setSelectedFilters] = useState<FilterType>({
    size: [],
    colour: [],
    price: [],
  });

  const productsPerPage = 9;

  const getProductSizes = (product: productTypes): string[] =>
    product.size?.map((v) => v) ?? [];

  const getProductColours = (product: productTypes): string[] =>
    product.colour?.map((v) => v.colour_name) ?? [];

  const getPriceRange = (range: string) => {
    const numbers = range.match(/\\d+(?:\\.\\d+)?/g);

    if (!numbers) return null;

    const min = Number(numbers[0]);
    const max = Number(numbers[1]);

    return {
      min,
      max: numbers.length > 1 ? max : Infinity,
    };
  };

  const handleFilterChange = (group: keyof FilterType, value: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [group]: prev[group].includes(value)
        ? prev[group].filter((item) => item !== value)
        : [...prev[group], value],
    }));

    setPage(1);
  };

  const clearFilters = () => {
    setSelectedFilters({ size: [], colour: [], price: [] });
    setPage(1);
  };

  const products = useMemo(() => {
    let filtered = [...prod.product];

    if (selectedFilters.size.length) {
      filtered = filtered.filter((product) =>
        getProductSizes(product).some((size) =>
          selectedFilters.size.includes(size),
        ),
      );
    }

    if (selectedFilters.colour.length) {
      filtered = filtered.filter((product) =>
        getProductColours(product).some((colour) =>
          selectedFilters.colour.includes(colour),
        ),
      );
    }

    if (selectedFilters.price.length) {
      filtered = filtered.filter((product) => {
        const productPrice = Number(product.prod_price);

        return selectedFilters.price.some((range) => {
          const parsed = Number(range);
          return (
            parsed !== null && productPrice >= parsed && productPrice <= parsed
          );
        });
      });
    }

    if (sort === 'price-low') {
      filtered.sort((a, b) => Number(a.prod_price) - Number(b.prod_price));
    }

    if (sort === 'price-high') {
      filtered.sort((a, b) => Number(b.prod_price) - Number(a.prod_price));
    }

    if (sort === 'name') {
      filtered.sort((a, b) => a.prod_name.localeCompare(b.prod_name));
    }

    return filtered;
  }, [prod.product, selectedFilters, sort]);

  const totalPages = Math.ceil(products.length / productsPerPage);
  const visible = products.slice(
    (page - 1) * productsPerPage,
    page * productsPerPage,
  );

  const startItem = products.length ? (page - 1) * productsPerPage + 1 : 0;
  const endItem = Math.min(page * productsPerPage, products.length);

  return (
    <div className="mx-auto max-w-360 pb-20 pt-7">
      <BreadcrumbBanner title={prod?.title} />

      <div className="grid grid-cols-1 gap-7 md:grid-cols-[205px_minmax(0,1fr)] lg:gap-8">
        <FilterSidebar
          size={prod.size}
          colour={prod.colour}
          price={prod.price}
          selectedFilters={selectedFilters}
          onFilterChange={handleFilterChange}
          onClearFilters={clearFilters}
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

            <p className="text-[10px] text-[#999]">
              There are {products.length} products.
            </p>
          </div>

          <div className={view === 'grid' ? '' : 'space-y-4'}>
            {products.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-sm text-[#777]">No products found.</p>
                <button
                  onClick={clearFilters}
                  className="mt-3 text-xs text-[#d66a69] underline"
                >
                  Clear filters
                </button>
              </div>
            ) : view === 'grid' ? (
              <ProductGrid products={visible} />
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
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="pt-3">
                    <h3 className="text-xs font-medium">{p.prod_name}</h3>
                    <p className="mt-2 text-xs text-[#777]">
                      <Currency />
                      {Number(p.prod_price).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {products.length > 0 && (
            <div className="mt-7 flex items-center justify-between border-t border-[#eee] pt-4 text-[10px] text-[#999]">
              <span>
                Showing {startItem}-{endItem} of {products.length} item(s)
              </span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPage(1)}
                  disabled={page === 1}
                  className={page === 1 ? 'text-[#d66a69]' : 'hover:text-black'}
                >
                  1
                </button>

                {totalPages > 1 && (
                  <button
                    onClick={() => setPage(totalPages)}
                    disabled={page === totalPages}
                    className={
                      page === totalPages
                        ? 'text-[#d66a69]'
                        : 'hover:text-black'
                    }
                  >
                    {totalPages}
                  </button>
                )}

                <button
                  aria-label="Next page"
                  disabled={page === totalPages}
                  onClick={() =>
                    setPage((prev) => Math.min(prev + 1, totalPages))
                  }
                >
                  <FiChevronRight size={13} />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
