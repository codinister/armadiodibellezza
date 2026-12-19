'use client';

import { productTypes } from '@/app/api/types/productTypes';
import useGetQuery from '@/state/query/useGetQuery';
import catNormalization from '@/utils/catNormalization';
import Image from 'next/image';
import Link from 'next/link';

const ProductCategories = () => {
  const { isPending, isError, data, error } = useGetQuery(
    'uniquecats',
    'products/uniquecats',
  );

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  const arr = data?.data || [];

  const [cat1, cat2, cat3, cat4] = arr.map((v: productTypes) => ({
    ...v,
    prod_name:
      v.prod_name.length > 49 ? v.prod_name.slice(0, 49) + '...' : v.prod_name,
  }));

  return (
    <section className="search-cat-grid">
      <Link
        className="search-cat-grid-lg"
        href={`/cat/${catNormalization(cat1?.cat)}`}
      >
        <Image
          src={cat1?.thumbnail || '/empty.jpg'}
          alt="Women's fashion collection"
          width={400}
          height={200}
        />
        <span >
          <small>FEEL GOOD, LOOK GOOD</small>
          <strong>{cat1?.prod_name}</strong>
        </span>
      </Link>

      <Link
        href={`/cat/${catNormalization(cat2?.cat)}`}
      >
        <Image
          src={cat2?.thumbnail || '/empty.jpg'}
          alt="Soft everyday essentials"
          width={400}
          height={200}
        />
        <span >
          <small>MADE FOR YOU</small>
          <strong>{cat2?.prod_name}</strong>
        </span>
      </Link>

      <Link
        href={`/cat/${catNormalization(cat3?.cat)}`}
      >
        <Image
          src={cat3?.thumbnail || '/empty.jpg'}
          alt="New season fashion"
          width={400}
          height={200}
        />
        <span >
          <small>THE NEW SEASON</small>
          <strong>{cat3?.prod_name}</strong>
        </span>
      </Link>


      <Link
            className="search-cat-grid-lg"
      href={`/cat/${catNormalization(cat4?.cat)}`}>
        <Image
          src={cat4?.thumbnail || '/empty.jpg'}
          alt="Ladies clothing and accessories"
          width={400}
          height={200}
        />
        <span>
          <small>YOUR WARDROBE, REIMAGINED</small>
          <strong>{cat4?.prod_name}</strong>
        </span>
      </Link>


    </section>
  );
};

export default ProductCategories;
