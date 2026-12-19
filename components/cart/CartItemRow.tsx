'use client';

import { itemTypes } from '@/clientTypes/itemTypes';
import Image from 'next/image';
import QuantityControl from './QuantityControl'

export default function CartItemRow({ item }: { item: itemTypes }) {
  return (
    <article className="grid grid-cols-[76px_minmax(0,1fr)] gap-4 border-b border-[#ededed] py-5 last:border-b-0 sm:grid-cols-[88px_minmax(0,1fr)_112px_112px] sm:items-center sm:gap-5">
      <div className="relative aspect-3/4 w-19 overflow-hidden bg-[#f7f5f3] sm:w-22">
        <Image
          src={item.img}
          alt={item.prod_name}
          fill
          sizes="88px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 self-center">
        <h3 className="text-sm font-medium text-[#292929]">{item.prod_name}</h3>
        <p className="mt-1 text-sm font-semibold text-[#ed555a]">
          {Number(item.unit_price)}
        </p>
        <p className="mt-2 text-sm text-[#555]">
          Color: <span className="text-[#ed555a]">{item.colour}</span>
        </p>
        <p className="mt-2 text-sm text-[#555]">
          Size: <span className="text-[#ed555a]">{item.size}</span>
        </p>
        <div className="mt-3 flex items-center gap-2 sm:hidden">
          <QuantityControl
            item={item}
          />
          <span className="ml-auto text-lg font-semibold text-[#ed555a]">
            {Number(item.unit_price) * item.qty}
          </span>
        </div>
      </div>
      <div className="hidden justify-center sm:flex">
        <QuantityControl
           item={item}
        />
      </div>
      <p className="hidden text-right text-xl font-semibold text-[#ed555a] sm:block">
        { Number(item.unit_price) * item.qty}
      </p>
    </article>
  );
}

