import ProductGallery from '@/components/item/ProductGallery';
import ProductInfo from '@/components/item/ProductInfo';
export default function ProductSection() {
  return (
    <section className="page-shell grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-9 lg:gap-12">
      <ProductGallery />
      <ProductInfo />
    </section>
  );
}
