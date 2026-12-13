import FilterGroup from './FilterGroup';

type FilterSidebarType = {
  size: string[];
  colour: {
    colour_name: string;
    hex: string;
  }[];
  price: string[];
};

export default function FilterSidebar({
  size,
  colour,
  price,
}: FilterSidebarType) {


  
  const filterGroups = [
    {
      title: 'Size',
      options: size,
    },
    {
      title: 'Color',
      options: colour.map((v) => v.colour_name),
      swatches: colour.map((v) => v.hex),
    },
    {
      title: 'Price',
      options: price
    },
  ];

  return (
    <aside className="w-full shrink-0 md:w-51.25">
      <div className="border-x border-b border-[#eee] px-4 pb-4">
        <div className="flex items-center justify-between border-b border-[#eee] py-4">
          <h2 className="text-[13px] font-bold tracking-[.08em]">FILTER BY</h2>

          <button
            className="text-[10px] text-[#888]"
            onClick={() =>
              document
                .querySelectorAll<HTMLInputElement>(
                  'aside input[type="checkbox"]',
                )
                .forEach((input) => (input.checked = false))
            }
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
