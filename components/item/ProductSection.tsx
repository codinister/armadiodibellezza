import { ProductGalleryType, ProductInfoType } from '@/clientTypes/itemTypes';
import ProductGallery from '@/components/item/ProductGallery';
import ProductInfo from '@/components/item/ProductInfo';

type ProductSectionType = {
  prodgallery: ProductGalleryType;
  prodInfo: ProductInfoType;
};

export default function ProductSection({
  prodgallery,
  prodInfo,
}: ProductSectionType) {
  return (
    <section className="page-shell grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-9 lg:gap-12">
      <ProductGallery prodgallery={prodgallery} />
      <ProductInfo prodInfo={prodInfo} />
    </section>
  );
}
