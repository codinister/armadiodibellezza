'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel';
import Image from 'next/image';
import data from '@/data/product.json';

export default function RelatedProducts() {
  return (
    <section className="page-shell pb-16 pt-5">
      <div className="mb-9 flex items-center justify-between">
        <h2 className="text-[23px] font-medium">Related Products</h2>
      </div>

      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 scrollbar-hide">
        <Carousel className="w-full">
          <CarouselContent>
            {data.relatedProducts.map((product, index) => (
              <CarouselItem 
                key={`${product.name}-${index}`}
                className="group w-[calc(50%-10px)] flex-none snap-start text-center sm:w-[calc(33.333%-14px)] md:w-[calc(25%-15px)]"
              >
                <div className="relative aspect-[1.18] overflow-hidden bg-[#f4f4f4]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-4 text-[10px] uppercase tracking-[.08em]">
                  {product.name}
                </h3>

                <p className="mt-2 text-[13px]">{product.price}</p>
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
