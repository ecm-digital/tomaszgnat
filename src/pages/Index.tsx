
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Expertise from "../components/sections/Expertise";
import Process from "../components/sections/Process";
import Projects from "../components/sections/Projects";
import Testimonials from "../components/sections/Testimonials";
import Clients from "../components/sections/Clients";
import Contact from "../components/sections/Contact";
import Services from "../components/sections/Services";
import IndustrySpecializations from "../components/sections/IndustrySpecializations";
import { useEffect } from "react";

const Index = () => {
  // Smooth scroll function for anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.substring(1);
        const element = document.getElementById(id || '');
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="bg-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Expertise />
      <IndustrySpecializations />
      <Process />
      <Projects />
      <Testimonials />
      <Clients />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
