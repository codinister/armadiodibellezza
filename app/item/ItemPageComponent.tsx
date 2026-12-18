'use client';
import BreadcrumbBanner from '@/components/item/BreadcrumbBanner';
import ProductSection from '@/components/item/ProductSection';
import ProductTabs from '@/components/item/ProductTabs';
import RelatedProducts from '@/components/item/RelatedProducts';

import { productTypes } from '../api/types/productTypes';

type ItemPageComponentType = {
  data: productTypes;
};

export default function ItemPageComponent({ data }: ItemPageComponentType) {
  if (!data) return '';

  const prodgallery = {
    gallery: data?.gallery ?? [],
    img: data?.thumbnail ?? '',
  };

  const prodInfo = {
    swatches: data.colour ?? [],
    excerpt: data?.desc?.slice(0, 50) ?? '',
    price: data?.prod_price ?? '',
    prod_name: data?.prod_name ?? '', 
    sizes: data?.size ?? [], 
    prod_qty: 1,
    prod_id: data?.prod_id ?? '',
    stock: data?.stock,
    thumbnail: data?.thumbnail ?? '',
  };

  return (
    <section className="section-shell">
      <BreadcrumbBanner title={data?.cat} />
      <ProductSection prodgallery={prodgallery} prodInfo={prodInfo} />
      <ProductTabs desc={data?.desc} />
      <RelatedProducts cat={data?.cat} />
    </section>
  );
}
