import { cartTypes, itemTypes } from '@/clientTypes/itemTypes';
import { useSelector } from 'react-redux';
import CartItems from './CartItems';

const Carts = () => {
  const carts = useSelector((state: { order: cartTypes }) => state.order);

  if (!carts) return '';

  return (
    <>
      {Object.values(carts.cart).map((v: itemTypes, k) => {
        return <CartItems key={k} item={v} />;
      })}
    </>
  );
};

export default Carts;
