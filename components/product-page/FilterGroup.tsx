'use client';

import { useState } from 'react';

function FilterGroup({
  title,
  options,
  swatches,
}: {
  title: string;
  options: string[];
  swatches?: string[];
}) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  return (
    <section className="border-b border-[#ededed] py-4 last:border-0">
      <h3 className="mb-3 text-[11px] font-bold tracking-[.04em]">{title}</h3>

      <div className="space-y-2">
        {options.map((option, i) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 text-[10px] text-[#777]"
          >
            <input
              type="checkbox"
              checked={selectedOption === option}
              onChange={() =>
                setSelectedOption(selectedOption === option ? null : option)
              }
              className="h-2.75 w-2.75 accent-black"
            />

            {swatches && (
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#ddd]"
                style={{ backgroundColor: swatches[i] }}
              />
            )}

            <span>{option}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

export default FilterGroup;
