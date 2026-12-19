'use client';

import { itemTypes } from '@/clientTypes/itemTypes';
import { updateQty } from '@/state/redux/reducers/cartSlice';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { useDispatch } from 'react-redux';

export default function QuantityControl({ item }: { item: itemTypes }) {
  const dispatch = useDispatch();

  const decrementalFn = () => {
    const qty = Number(item?.qty) - 1;
    dispatch(updateQty({ prod_id: item?.prod_id, qty: qty < 1 ? 1 : qty }));
  };

  const incrementalFn = () => {
    const qty = Number(item?.qty) + 1;
    dispatch(
      updateQty({
        prod_id: item?.prod_id,
        qty: qty >= Number(item.stock) ? Number(item?.stock) : qty,
      }),
    );
  };

  const quantity = item?.qty > 0 ? item?.qty : 1;
  return (
    <div className="inline-flex h-9 items-center border border-[#dedede] bg-white">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => decrementalFn()}
        className="grid size-8 place-items-center text-[#666] hover:text-[#ed555a] disabled:opacity-30"
      >
        <FiMinus size={12} />
      </button>

      <span
        aria-live="polite"
        className="min-w-7 text-center text-sm tabular-nums"
      >
        {quantity}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => incrementalFn()}
        className="grid size-8 place-items-center text-[#666] hover:text-[#ed555a]"
      >
        <FiPlus size={12} />
      </button>
    </div>
  );
}
