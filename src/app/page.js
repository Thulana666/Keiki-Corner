import Hero from '@/components/Hero/Hero';
import BrandIntro from '@/components/BrandIntro/BrandIntro';
import GenieInterlude from '@/components/GenieInterlude/GenieInterlude';
import CakeTypes from '@/components/CakeTypes/CakeTypes';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import PastOrders from '@/components/PastOrders/PastOrders';
import Testimonials from '@/components/Testimonials/Testimonials';
import FinalCTA from '@/components/FinalCTA/FinalCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <GenieInterlude />
      <CakeTypes />
      <WhyChooseUs />
      <PastOrders />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
