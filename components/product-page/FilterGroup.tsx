type FilterGroupProps = {
  title: string;
  options: string[];
  swatches?: string[];
  selected: string[];
  onChange: (value: string) => void;
};

export default function FilterGroup({
  title,
  options,
  swatches,
  selected,
  onChange,
}: FilterGroupProps) {
  return (
    <div className="border-b border-[#eee] py-4">
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[.08em]">
        {title}
      </h3>

      <div className="space-y-3">
        {options.map((option, index) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 text-[11px] text-[#777]"
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onChange(option)}
              className="h-3 w-3 accent-[#d66a69]"
            />

            {swatches && (
              <span
                className="h-3 w-3 rounded-full border border-[#ddd]"
                style={{ backgroundColor: swatches[index] }}
              />
            )}

            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
