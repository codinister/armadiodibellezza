'use client';

import { cartTypes } from '@/clientTypes/itemTypes';
import { useState } from 'react';
import { FiShoppingBag } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';
import Carts from '../cart/Carts';
import CartTotal from '../cart/CartTotal';

const Bag = () => {
  const [open, setOpen] = useState(false);
  const cart = useSelector((state: { order: cartTypes }) => state.order);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
          className="icon-button bag-trigger"
          aria-label={`Shopping bag, ${cart.count} items`}
        >
          {cart.count > 0 && (
            <>
              <FiShoppingBag />
              <span className="bag-count">{cart.count}</span>
            </>
          )}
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

export default Bag;
