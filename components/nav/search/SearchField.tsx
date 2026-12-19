'use client';

import { productTypes } from '@/app/api/types/productTypes';
import fetch from '@/state/query/fetch';
import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

type SearchFieldTypes = {
  setSearchResults: (value: productTypes[]) => void;
};

export default function SearchField({ setSearchResults }: SearchFieldTypes) {
  const [query, setQuery] = useState('');

  async function handleSubmit(event: React.ChangeEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    const data = await fetch({
      url: `/products/search/${trimmedQuery}`,
    });

    const result = data?.data.product ?? [];

    setSearchResults(result);
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex w-full items-center gap-2 rounded-lg border border-gray-300 bg-white p-1.5 shadow-sm transition focus-within:border-gray-900 focus-within:ring-2 focus-within:ring-gray-900/10 mt-5"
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
        className="h-11 min-w-0 flex-1 border-0 bg-transparent px-2 text-sm text-gray-900 outline-none placeholder:text-gray-400"
      />

      <button
        type="submit"
        disabled={!query.trim()}
        className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Search
      </button>
    </form>
  );
}
