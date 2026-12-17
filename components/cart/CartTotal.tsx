'use react';

import Link from 'next/link';
import { Button } from '../ui/button';
import { useSelector } from 'react-redux';
import { cartTypes } from '@/clientTypes/itemTypes';
import Currency from '../Currency';

const CartTotal = () => {
  const carts = useSelector((state: { order: cartTypes }) => state.order);

  return (
    <div className="mt-4 px-4">
      <div className="flex justify-between mb-4">
        <div>
          <h6>Est. Total</h6>
          <p className="text-gray-600">Delivery is calculated in checkout</p>
        </div>
        <div>
          <h6>
            <Currency/> {carts.amount}
          </h6>
        </div>
      </div>
      <Link href="/checkout">
        <Button className="w-full">Checkout</Button>
      </Link>
    </div>
  );
};

export default CartTotal;
