'use client';
import { useState } from 'react';
// const tabs = ['Description', 'Product Details', 'Reviews'];

const tabs = ['Description', '.', ''];

export default function ProductTabs({desc}: {desc: string}) {
  const [active, setActive] = useState('Description');
  return (
    <section className="page-shell mt-50 border-t border-[#eee] pt-2">
      <div className="flex gap-7 border-b border-[#eee]">
        {tabs.map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={active === tab}
            onClick={() => setActive(tab)}
            className="tab-button"
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="min-h-28 py-5 text-[12px] leading-[1.9] text-[#666]">
        {active === 'Description' && (
          <p>
        {desc}
          </p>
        )}
        {active === 'Product Details' && (
          <p>
            Product: Also get our sneak peeks. Available in multiple color
            options. Condition: New. Availability: In stock. Please check the
            product options before adding this item to your shopping bag.
          </p>
        )}
        {active === 'Reviews' && (
          <p>There are no reviews yet. Be the first to review this product.</p>
        )}
      </div>
    </section>
  );
}
