'use client';

import { cartTypes, itemTypes } from '@/clientTypes/itemTypes';
import { removeCart, updateQty } from '@/state/redux/reducers/cartSlice';
import { FaPlus } from 'react-icons/fa';
import { FaMinus } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import Currency from '../Currency';
import { MdClose } from 'react-icons/md';
import Link from 'next/link';


const CartItems = ({ item }: { item: itemTypes }) => {

  const dispatch = useDispatch();


  const deletecartFn = (prod_id: string) => {
    dispatch(removeCart({ prod_id }));
  };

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

  return (
    <div className="flex gap-2 p-4">
      <Link href={`/item/${item?.prod_id}`}
        className="relative h-40 flex-1 rounded-lg"
        style={{
          backgroundImage: `url(${item.img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'top',
        }}
      >
        <span
          className="w-6 h-6 rounded-full bg-red-500 text-white flex justify-center items-center absolute top-2 left-2 cursor-pointer"
          title="Remove"
          onClick={() => deletecartFn(item.prod_id)}
        >
          <MdClose />
        </span>
      </Link>
      <div className="flex-3">
        <strong>{item?.prod_name}</strong>
        <p>
          <Currency />
          {item?.unit_price}
        </p>
        <p>Size: {item?.size}</p>
        <p className="flex gap-3">
          <span>Colour:</span>
          <span
            className="block w-6 h-6 rounded-full"
            style={{
              backgroundColor: `${item?.colour}`,
            }}
          ></span>
        </p>





        <div className="flex gap-1 mt-4">
          <button
            className="cursor-pointer border border-gray-500 rounded-sm w-10 h-6 flex justify-center items-center text-sm  text-gray-500 hover:bg-primary hover:text-white"
            onClick={() => decrementalFn()}
          >
            <FaMinus />
          </button>
          <span>{item?.qty > 0 ? item?.qty : 1}</span>
          <button
            className="cursor-pointer border border-gray-500 rounded-sm w-10 h-6 flex justify-center items-center text-sm hover:bg-primary hover:text-white text-gray-500 "
            onClick={() => incrementalFn()}
          >
            <FaPlus />
          </button>
        </div>




      </div>
    </div>
  );
};

export default CartItems;
