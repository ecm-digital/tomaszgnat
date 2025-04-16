
import React from 'react';

const Clients = () => {
  const clientLogos = [
    {
      src: "https://tomaszgnat.com/images/allegro-logo.png",
      alt: "Allegro Logo"
    },
    {
      src: "https://tomaszgnat.com/images/samsung-logo.png",
      alt: "Samsung Logo"
    },
    {
      src: "https://tomaszgnat.com/images/play-logo.png", 
      alt: "Play Logo"
    },
    {
      src: "https://tomaszgnat.com/images/tp-logo.png",
      alt: "TP Logo"
    },
    {
      src: "https://tomaszgnat.com/images/orange-logo.png",
      alt: "Orange Logo"
    },
    {
      src: "https://tomaszgnat.com/images/t-mobile-logo.png",
      alt: "T-Mobile Logo"
    }
  ];

  return (
    <section className="section py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-2xl font-semibold mb-12">Zaufali mi</h2>
        <div className="flex flex-wrap justify-center items-center">
          {clientLogos.map((logo, index) => (
            <img 
              key={index}
              src={logo.src} 
              alt={logo.alt} 
              className="max-h-[60px] mx-4 my-4 filter grayscale hover:filter-none transition-all duration-300" 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
