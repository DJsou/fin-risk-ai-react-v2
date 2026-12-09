import Hero from '../components/sections/Hero';
import Ticker from '../components/sections/Ticker';
import Trusted from '../components/sections/Trusted';
import Platform from '../components/sections/Platform';
import Capabilities from '../components/sections/Capabilities';
import Intelligence from '../components/sections/Intelligence';
import Journey from '../components/sections/Journey';
import Testimonials from '../components/sections/Testimonials';
import Pricing from '../components/sections/Pricing';
import FAQ from '../components/sections/FAQ';
import CtaBand from '../components/sections/CtaBand';

/**
 * Public landing page. Warm white canvas, full-screen real photos, gold buttons.
 * Rhythm: photo → bg → white → sand → photo split → bg → sand → bg → white → photo.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Trusted />
      <Platform />
      <Capabilities />
      <Intelligence />
      <Journey />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CtaBand />
    </>
  );
}
