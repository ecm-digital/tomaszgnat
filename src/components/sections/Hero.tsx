
import React, { useEffect, useRef } from "react";
import { Cloud, CloudSun, Sparkles } from "lucide-react";

const Hero = () => {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = Array(8).fill(0).map((_, i) => {
      const el = document.createElement('div');
      const isCloud = Math.random() > 0.5;
      
      el.className = `absolute opacity-20 ${isCloud ? 'text-blue-300' : 'text-yellow-300'} animate-pulse`;
      el.style.animationDuration = `${7 + Math.random() * 10}s`;
      el.style.left = `${Math.random() * 100}%`;
      el.style.top = `${Math.random() * 100}%`;
      el.style.transform = `scale(${0.5 + Math.random() * 1.5})`;
      
      const randomIcon = Math.random() > 0.7 
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>'
        : isCloud 
          ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M22 10.5h-4"/><path d="M16 2v2"/><path d="M3 18h2"/><path d="M3 14h2"/><path d="M5 10h2"/><path d="M9 2h2"/></svg>'
          : '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
      
      el.innerHTML = randomIcon;
      return el;
    });

    canvasRef.current?.append(...elements);

    return () => {
      elements.forEach(el => el.remove());
    };
  }, []);

  return (
    <section id="hero" className="hero-section py-12 md:py-16 flex items-center relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      <div ref={canvasRef} className="absolute inset-0 z-0 overflow-hidden"></div>
      <div className="container mx-auto px-6 z-10">
        <div className="flex flex-col-reverse md:flex-row items-center">
          <div className="md:w-1/2 mt-8 md:mt-0">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-3">Product Designer & Discovery Consultant</h1>
            <h2 className="text-xl md:text-2xl text-gray-600 mb-4">Transformuję złożone wyzwania w intuicyjne rozwiązania cyfrowe</h2>
            <p className="text-lg text-gray-700 mb-6">Pomagam firmom i przedsiębiorcom poprawiać doświadczenia użytkowników z ich produktami, optymalizując procesy i koszty w celu zwiększenia zyskowności.</p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <a href="#projekty" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition duration-300 text-center">Zobacz projekty</a>
              <a href="#kontakt" className="bg-white hover:bg-gray-100 text-blue-600 border border-blue-600 font-medium py-2 px-6 rounded-lg transition duration-300 text-center">Skontaktuj się</a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <img 
                src="https://static.wixstatic.com/media/9522e3_6585eacfd13a42c6863ffc5644ae351a~mv2.jpg" 
                alt="Tomasz Gnat" 
                className="rounded-full w-60 h-60 md:w-80 md:h-80 object-cover shadow-lg border-4 border-white" 
              />
              <div className="absolute -z-10 inset-0 bg-blue-100 rounded-full blur-xl opacity-50 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
