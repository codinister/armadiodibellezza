'use client';

import { useParams } from 'next/navigation';

const Product = () => {
  const { slug } = useParams();

  return <div className="mt-50">{slug}</div>;
};

export default Product;
