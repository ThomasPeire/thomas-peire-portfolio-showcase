import About from '@/components/About';
import Hero from '@/components/Hero';
import Homelab from '@/components/Homelab';
import Projects from '@/components/Projects';

export default function Index() {
  return (
    <>
      <Hero />
      <Projects />
      <Homelab />
      <About />
    </>
  );
}
