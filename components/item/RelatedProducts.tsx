'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel';
import Image from 'next/image';
import useGetQuery from '@/state/query/useGetQuery';
import { productTypes } from '@/app/api/types/productTypes';
import Link from 'next/link';
import Currency from '../Currency';

export default function RelatedProducts({ cat }: { cat: string }) {

  const { isPending, isError, data, error } = useGetQuery(
    'products',
    `products/cat/${cat}`,
  );

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  const products = data?.data.product;

  return (
    <section className="page-shell pb-16 pt-5">
      <div className="mb-9 flex items-center justify-between">
        <h2 className="text-[23px] font-medium">Related Products</h2>
      </div>

      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 scrollbar-hide">
        <Carousel className="w-full">
          <CarouselContent>
            {[...products].map((product: productTypes, index: number) => (
              <CarouselItem
                key={`${product.prod_name}-${index}`}
                className="group w-[calc(50%-10px)] flex-none snap-start text-center sm:w-[calc(33.333%-14px)] md:w-[calc(25%-15px)]"
              >
                   <Link href={`/item/${product?.prod_id}`}>
                <div className="relative aspect-[1.18] overflow-hidden bg-[#f4f4f4]">
                  <Image
                    src={product.thumbnail}
                    alt={product.thumbnail}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-4 text-[10px] uppercase tracking-[.08em]">
                  {product.prod_name}
                </h3>

                <p className="mt-2 text-[13px]"><Currency /> {product.prod_price}</p>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </div>
    </section>
  );
}
