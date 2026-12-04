'use client';

import { useState } from 'react';
import { FiShoppingBag } from 'react-icons/fi';

const Bag = () => {
  const [cart, setCart] = useState(0);
  return (
    <button
      className="icon-button bag-trigger"
      aria-label={`Shopping bag, ${cart} items`}
    >
      <FiShoppingBag />
      <span className="bag-count">{cart}</span>
    </button>
  );
};

export default Bag;
