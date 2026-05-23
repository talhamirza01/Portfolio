import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Services from '../sections/Services';
import Testimonials from '../sections/Testimonials';
import TechMarquee from '../sections/TechMarquee';
import GitHubStats from '../sections/GitHubStats';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <Testimonials />
      <TechMarquee />
      <GitHubStats />
      <Contact />
    </>
  );
}
