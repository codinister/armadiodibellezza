
import BreadcrumbBanner from '@/components/item/BreadcrumbBanner';
import ProductSection from '@/components/item/ProductSection';
import ProductTabs from '@/components/item/ProductTabs';
import RelatedProducts from '@/components/item/RelatedProducts';



export default function HomePage() {
  return (
    <section className="section-shell">
        <BreadcrumbBanner />
        <ProductSection />
        <ProductTabs />
        <RelatedProducts />
    </section>
  );
}
