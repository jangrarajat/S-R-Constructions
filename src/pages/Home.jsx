import Hero from '../components/sections/Hero';
import Intro from '../components/sections/Intro';
import Stats from '../components/sections/Stats';
import ServicesPreview from '../components/sections/ServicesPreview';
import BeforeAfterSection from '../components/sections/BeforeAfterSection';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import WhyUs from '../components/sections/WhyUs';
import ProcessTimeline from '../components/sections/ProcessTimeline';
import Testimonials from '../components/sections/Testimonials';
import CTASection from '../components/sections/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Stats />
      <ServicesPreview />
      <BeforeAfterSection />
      <FeaturedProjects />
      <WhyUs />
      <ProcessTimeline />
      <Testimonials />
      <CTASection />
    </>
  );
}