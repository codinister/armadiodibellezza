'use client';

import { productTypes } from '@/app/api/types/productTypes';
import fetch from '@/state/query/fetch';
import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

type SearchFieldTypes = {
  setSearchResults: (value: productTypes[]) => void;
};

export default function SearchField({ setSearchResults }: SearchFieldTypes) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuery = query.trim();
    if (!trimmedQuery || loading) return;

    setLoading(true);

    try {
      const data = await fetch({
        url: `/products/search/${encodeURIComponent(trimmedQuery)}`,
      });

      const result = data?.data.product ?? [];

      setSearchResults(result);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="mt-5 flex w-full items-center gap-2 rounded-lg border border-gray-300 bg-white p-1.5 shadow-sm transition focus-within:border-gray-900 focus-within:ring-2 focus-within:ring-gray-900/10"
    >
      <FiSearch
        aria-hidden="true"
        className="ml-3 shrink-0 text-xl text-gray-500"
      />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        disabled={loading}
        className="h-11 min-w-0 flex-1 border-0 bg-transparent px-2 text-sm text-gray-900 outline-none placeholder:text-gray-400"
      />

      <button
        type="submit"
        disabled={!query.trim() || loading}
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? (
          <>
            <AiOutlineLoading3Quarters className="animate-spin text-base" />
            Searching...
          </>
        ) : (
          'Search'
        )}
      </button>
    </form>
  );
}