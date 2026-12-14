import { Hero } from '../components/Hero';
import { FeatureBar } from '../components/FeatureBar';
import { ProductsSection } from '../components/ProductsSection';
import { AboutSection } from '../components/AboutSection';
import { GallerySection } from '../components/GallerySection';
import { ContactSection } from '../components/ContactSection';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta(
    'سنگبری فروردین | تولید و عرضه سنگ مرمریت آباده',
    'سنگبری فروردین، تولیدکننده سنگ مرمریت آباده در اصفهان؛ کیفیت، اصالت و انتخابی ماندگار برای پروژه‌های ساختمانی شما. استعلام قیمت و مشاوره تخصصی.',
  );

  return (
    <>
      <Hero />
      <FeatureBar />
      <ProductsSection />
      <AboutSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}
