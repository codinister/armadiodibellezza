'use client';

import { cartTypes } from '@/clientTypes/itemTypes';
import CartPage from '@/components/cart/CartPage';
import BreadcrumbBanner from '@/components/item/BreadcrumbBanner';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';

const Checkout = () => {
  const router = useRouter();

  const carts = useSelector((state: { order: cartTypes }) => state.order);

  const arr = Object.values(carts.cart).length;



  useEffect(()=>{
  if (!arr) {
    router.push('/');
  }
  }, [arr, router])

  return (
    <main className="section-shell">
      <BreadcrumbBanner title="Checkout" />
      <CartPage />
    </main>
  );
};

export default Checkout;
