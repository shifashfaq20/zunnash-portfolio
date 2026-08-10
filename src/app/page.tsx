


// page.tsx
import Hero from '@/components/Hero';
import About from '@/components/About';
import Passion from '@/components/Passion';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Collaborations from '@/components/Collaborations';
import CelebrityWork from '@/components/CelebrityWork';
import BrandWork from '@/components/BrandWork';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Passion />
      <Skills />
      <Education />
      <Experience />
      <Collaborations />
      <CelebrityWork/>
      <BrandWork />
      <Contact />
    </>
  );
}
