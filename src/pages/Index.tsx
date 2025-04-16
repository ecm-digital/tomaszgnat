
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Expertise from "../components/sections/Expertise";
import Process from "../components/sections/Process";
import Projects from "../components/sections/Projects";
import IndustrySpecializations from "../components/sections/IndustrySpecializations";
import Contact from "../components/sections/Contact";
import Freelance from "../components/sections/Freelance";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { language } = useLanguage();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, [language]);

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

  // Add RTL-specific styles if language is Arabic
  useEffect(() => {
    const style = document.createElement('style');
    if (language === 'ar') {
      style.textContent = `
        body {
          font-family: 'Noto Sans Arabic', 'Noto Sans', sans-serif;
        }
        [dir="rtl"] .flex-row {
          flex-direction: row-reverse;
        }
        [dir="rtl"] .space-x-4 > :not([hidden]) ~ :not([hidden]) {
          --tw-space-x-reverse: 1;
        }
        [dir="rtl"] .mr-1, [dir="rtl"] .mr-2, [dir="rtl"] .mr-3, [dir="rtl"] .mr-4 {
          margin-right: 0;
          margin-left: 0.25rem;
        }
        [dir="rtl"] .ml-1, [dir="rtl"] .ml-2, [dir="rtl"] .ml-3, [dir="rtl"] .ml-4 {
          margin-left: 0;
          margin-right: 0.25rem;
        }
        [dir="rtl"] .text-left {
          text-align: right;
        }
        [dir="rtl"] .text-right {
          text-align: left;
        }
        /* Additional RTL adjustments */
        [dir="rtl"] .items-start {
          align-items: flex-end;
        }
        [dir="rtl"] .items-end {
          align-items: flex-start;
        }
        [dir="rtl"] .justify-start {
          justify-content: flex-end;
        }
        [dir="rtl"] .justify-end {
          justify-content: flex-start;
        }
        [dir="rtl"] .rounded-r-lg {
          border-radius: 0.5rem 0 0 0.5rem;
        }
        [dir="rtl"] .rounded-l-lg {
          border-radius: 0 0.5rem 0.5rem 0;
        }
        [dir="rtl"] .left-0 {
          left: auto;
          right: 0;
        }
        [dir="rtl"] .right-0 {
          right: auto;
          left: 0;
        }
      `;
      document.head.appendChild(style);
    } else {
      // Remove RTL styles if they exist
      const existingStyle = document.querySelector('style');
      if (existingStyle && existingStyle.textContent?.includes('[dir="rtl"]')) {
        existingStyle.remove();
      }
    }

    return () => {
      if (style && document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, [language]);

  return (
    <div className="bg-white">
      <Header />
      <Hero />
      <About />
      <Expertise />
      <IndustrySpecializations />
      <Process />
      <Projects />
      <Freelance />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
