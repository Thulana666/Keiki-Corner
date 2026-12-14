import Hero from '@/components/Hero/Hero';
import BrandIntro from '@/components/BrandIntro/BrandIntro';
import FeaturedProducts from '@/components/FeaturedProducts/FeaturedProducts';
import CategorySection from '@/components/CategorySection/CategorySection';
import SignatureCollection from '@/components/SignatureCollection/SignatureCollection';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import GallerySection from '@/components/GallerySection/GallerySection';
import Testimonials from '@/components/Testimonials/Testimonials';
import InstagramGallery from '@/components/InstagramGallery/InstagramGallery';
import FinalCTA from '@/components/FinalCTA/FinalCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <FeaturedProducts />
      <CategorySection />
      <SignatureCollection />
      <WhyChooseUs />
      <GallerySection />
      <Testimonials />
      <InstagramGallery />
      <FinalCTA />
    </>
  );
}
