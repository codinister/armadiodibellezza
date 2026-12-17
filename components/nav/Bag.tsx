'use client';

import { cartTypes } from '@/clientTypes/itemTypes';
import { useState } from 'react';
import { FiShoppingBag } from 'react-icons/fi';
import { useSelector } from 'react-redux';

const Bag = () => {
  const cart = useSelector((state: { order: cartTypes }) => state.order);

  return (
    <button
      className="icon-button bag-trigger"
      aria-label={`Shopping bag, ${cart.count} items`}
    >
      {cart.count && (
        <>
          <FiShoppingBag />
          <span className="bag-count">{cart.count}</span>
        </>
      )}
    </button>
  );
};

export default Bag;
