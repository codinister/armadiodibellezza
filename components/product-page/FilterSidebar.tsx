import FilterGroup from './FilterGroup';

type FilterSidebarType = {
  size: string[];
  colour: {
    colour_name: string;
    hex: string;
  }[];
  price: string[];
  selectedFilters: {
    size: string[];
    colour: string[];
    price: string[];
  };
  onFilterChange: (
    group: 'size' | 'colour' | 'price',
    value: string
  ) => void;
  onClearFilters: () => void;
};

export default function FilterSidebar({
  size,
  colour,
  price,
  selectedFilters,
  onFilterChange,
  onClearFilters,
}: FilterSidebarType) {
  const filterGroups = [
    {
      title: 'Size',
      options: size,
      selected: selectedFilters.size,
      onChange: (value: string) => onFilterChange('size', value),
    },
    {
      title: 'Color',
      options: colour.map((v) => v.colour_name),
      swatches: colour.map((v) => v.hex),
      selected: selectedFilters.colour,
      onChange: (value: string) => onFilterChange('colour', value),
    },
    {
      title: 'Price',
      options: price,
      selected: selectedFilters.price,
      onChange: (value: string) => onFilterChange('price', value),
    },
  ];

  return (
    <aside className="w-full shrink-0 md:w-51.25">
      <div className="border-x border-b border-[#eee] px-4 pb-4">
        <div className="flex items-center justify-between border-b border-[#eee] py-4">
          <h2 className="text-[13px] font-bold tracking-[.08em]">FILTER BY</h2>

          <button
            type="button"
            className="text-[10px] text-[#888]"
            onClick={onClearFilters}
          >
            × Clear all
          </button>
        </div>

        {filterGroups.map((group) => (
          <FilterGroup key={group.title} {...group} />
        ))}
      </div>
    </aside>
  );
}
