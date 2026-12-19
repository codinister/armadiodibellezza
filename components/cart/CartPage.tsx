'use client';

import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';
import CartItemRow from '@/components/cart/CartItemRow';
import OrderSummary from '@/components/cart/OrderSummary';
import LoadingButton from '@/components/ui/LoadingButton';
import { useSelector } from 'react-redux';
import { cartTypes, DeliveryDetails } from '@/clientTypes/itemTypes';

export default function CartPage() {
  const carts = useSelector((state: { order: cartTypes }) => state.order);

  if (!carts) return '';

  const items = Object.values(carts.cart);

  const handleCheckout = (details: DeliveryDetails) => {
    console.log('Checkout delivery details:', details);
  };

  const handleContinue = () => {};

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(300px,0.95fr)] lg:gap-8">
        <section
          className="border border-[#e8e8e8]"
          aria-labelledby="cart-heading"
        >
          <div className="border-b border-[#e8e8e8] px-5 py-4 sm:px-6">
            <h1
              id="cart-heading"
              className="text-lg font-semibold text-[#292929]"
            >
              Shopping Cart
            </h1>
          </div>

          <div className="px-4 sm:px-5">
            {items.length ? (
              items.map((item) => (
                <CartItemRow key={item.prod_id} item={item} />
              ))
            ) : (
              <p className="py-12 text-center text-sm text-[#777]">
                Your shopping cart is empty.
              </p>
            )}
          </div>
        </section>

        <OrderSummary
          itemCount={carts.count}
          subtotal={carts.amount}
          onCheckout={handleCheckout}
        />
      </div>

      <div className="mt-6">
        <LoadingButton
          variant="primary"
          loading={false}
          onClick={handleContinue}
        >
          <FiArrowLeft size={15} /> Continue shopping
        </LoadingButton>
      </div>
    </>
  );
}
