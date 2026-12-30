import Hero from '../components/sections/Hero';
import Intro from '../components/sections/Intro';
import ExperienceSection from '../components/sections/ExperienceSection'; // <-- Naya Import
import Stats from '../components/sections/Stats';
import ServicesPreview from '../components/sections/ServicesPreview';
import Sectors from '../components/sections/Sectors';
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
      
      {/* Naya 15 Years Experience Section */}
      <ExperienceSection />
      
      <Stats />
      <ServicesPreview />
      <Sectors />
      <BeforeAfterSection />
      <FeaturedProjects />
      <WhyUs />
      <ProcessTimeline />
      <Testimonials />
      <CTASection />
    </>
  );
}