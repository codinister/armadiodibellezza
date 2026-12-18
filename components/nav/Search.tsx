import { FiSearch } from 'react-icons/fi';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';
import { useState } from 'react';

const Search = () => {

  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="icon-button search-trigger" aria-label="Search">
        <FiSearch />
      </SheetTrigger>
      <SheetContent className="h-screen overflow-y-scroll bg-white">
        <SheetTitle></SheetTitle>
        SEARCH CONTENT
      </SheetContent>
    </Sheet>
  );
};

export default Search;
