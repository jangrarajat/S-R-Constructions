import Hero from '../components/sections/Hero';
import Intro from '../components/sections/Intro';
import Stats from '../components/sections/Stats';
import ServicesPreview from '../components/sections/ServicesPreview';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import WhyUs from '../components/sections/WhyUs';
import ProcessTimeline from '../components/sections/ProcessTimeline';
import Testimonials from '../components/sections/Testimonials';
import CTASection from '../components/sections/CTASection';

export default function Home() {
  return (
    <div className="bg-premium-gradient min-h-screen">
      <Hero />
      <Intro />
      <Stats />
      <ServicesPreview />
      <FeaturedProjects />
      <WhyUs />
      <ProcessTimeline />
      <Testimonials />
      <CTASection />
    </div>
  );
}