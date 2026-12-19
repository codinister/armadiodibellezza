import { FiSearch } from 'react-icons/fi';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';
import { useState } from 'react';
import ProductCategories from './search/ProductCategories';
import SearchField from './search/SearchField';
import { productTypes } from '@/app/api/types/productTypes';
import SearchResult from './search/SearchResult';

const Search = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearchResults] = useState<productTypes[]>([]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="icon-button search-trigger" aria-label="Search">
        <FiSearch />
      </SheetTrigger>
      <SheetContent className="h-screen overflow-y-scroll bg-white p-3">
        <SheetTitle></SheetTitle>
        <SearchField setSearchResults={setSearchResults} />
        {search.length > 0 ? (
          <SearchResult products={search} />
        ) : (
          <ProductCategories />
        )}
      </SheetContent>
    </Sheet>
  );
};

export default Search;
