'use client';

import { useEffect, useState } from 'react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';
import { useDispatch, useSelector } from 'react-redux';
import { productTypes } from '@/app/api/types/productTypes';
import { cartTypes } from '@/clientTypes/itemTypes';
import { addCart } from '@/state/redux/reducers/cartSlice';
import { FiArrowRight } from 'react-icons/fi';
import CartTotal from './CartTotal';
import Carts from './Carts';

type CartBtnType = {
  product: productTypes;
  clss: string;
};

const CartBtn = ({ product, clss }: CartBtnType) => {
  const { prod_id, prod_name, size, colour, prod_price, thumbnail, stock } =
    product;

  const dispatch = useDispatch();

  const carts = useSelector((state: { order: cartTypes }) => state.order);

  const btn_status = carts.ids.includes(product?.prod_id);
  const [open, setOpen] = useState(false);



  const handleClick = () => {
    const obj = {
      prod_id: prod_id ?? '',
      qty: 1,
      prod_name: prod_name ?? '',
      size: size?.[0] ?? '',
      colour: colour?.[0].hex ?? '',
      unit_price: prod_price ?? '',
      amount: prod_price ?? '',
      img: thumbnail ?? '',
      stock: stock ?? '0',
    };
    dispatch(addCart(obj));
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        disabled={btn_status}
        className={`${clss} disabled:opacity-20 disabled:cursor-not-allowed`}
        onClick={handleClick}
      >
        ADD TO CART <FiArrowRight />
      </SheetTrigger>
      <SheetContent side="right" className="w-[85%] sm:w-[40%] bg-white">
        <SheetTitle className="border-b border-b-gray-400 p-3">
          <span className="text-[24px]">Added to Cart!</span>
        </SheetTitle>
        <div className="h-full pb-10 overflow-y-scroll">
          <Carts />
          <CartTotal />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartBtn;
