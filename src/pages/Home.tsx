import HeroSlider from '../sections/HeroSlider';
import Stats from '../sections/Stats';
import Mission from '../sections/Mission';
import Vision from '../sections/Vision';
import ServicesPreview from '../sections/ServicesPreview';
import Gallery from '../sections/Gallery';
import Testimonials from '../sections/Testimonials';
import FeaturedIn from '../sections/FeaturedIn';
import Partners from '../sections/Partners';
import CTA from '../sections/CTA';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Stats />
      <Mission />
      <Vision />
      <ServicesPreview />
      <Gallery />
      <FeaturedIn />
      <Testimonials />
      <Partners />
      <CTA />
    </>
  );
}
