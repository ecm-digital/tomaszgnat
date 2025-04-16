
import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Separator } from "@/components/ui/separator";

const HelpYourCompany = () => {
  const { language } = useLanguage();

  return (
    <section id="pomoc-firmie" className="section py-20 bg-blue-50">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {language === 'en' 
            ? "How I Can Help Your Company" 
            : (language === 'de' 
              ? "Wie ich Ihrem Unternehmen helfen kann" 
              : "Jak mogę pomóc Twojej firmie")}
        </h2>
        
        <div className="text-left max-w-3xl">
          <p className="text-lg mb-6">
            {language === 'en'
              ? "I offer comprehensive support in product design and optimization to help your company achieve better results through improved user experiences and optimized processes. My approach combines user research, strategic thinking, and design expertise to create solutions that not only meet but exceed expectations."
              : (language === 'de'
                ? "Ich biete umfassende Unterstützung bei der Produktgestaltung und -optimierung, um Ihrem Unternehmen zu helfen, durch verbesserte Benutzererfahrungen und optimierte Prozesse bessere Ergebnisse zu erzielen. Mein Ansatz kombiniert Benutzerforschung, strategisches Denken und Designexpertise, um Lösungen zu schaffen, die die Erwartungen nicht nur erfüllen, sondern übertreffen."
                : "Oferuję kompleksowe wsparcie w projektowaniu i optymalizacji produktów, aby pomóc Twojej firmie osiągnąć lepsze wyniki poprzez udoskonalone doświadczenia użytkowników i zoptymalizowane procesy. Moje podejście łączy badania użytkowników, myślenie strategiczne i wiedzę projektową, aby tworzyć rozwiązania, które nie tylko spełniają, ale przewyższają oczekiwania.")}
          </p>
          <p className="text-lg mb-6">
            {language === 'en'
              ? "Whether you need to improve an existing product or create a new one from scratch, I can guide you through the entire process - from initial discovery to final implementation. My collaboration model is flexible and can be adapted to your specific needs and organizational structure."
              : (language === 'de'
                ? "Egal, ob Sie ein bestehendes Produkt verbessern oder ein neues von Grund auf erstellen müssen, ich kann Sie durch den gesamten Prozess führen - von der ersten Entdeckung bis zur endgültigen Implementierung. Mein Zusammenarbeitsmodell ist flexibel und kann an Ihre spezifischen Bedürfnisse und Organisationsstruktur angepasst werden."
                : "Niezależnie od tego, czy potrzebujesz udoskonalić istniejący produkt, czy stworzyć nowy od podstaw, mogę przeprowadzić Cię przez cały proces - od wstępnego odkrywania do końcowego wdrożenia. Mój model współpracy jest elastyczny i może być dostosowany do Twoich konkretnych potrzeb i struktury organizacyjnej.")}
          </p>
          <p className="text-lg">
            {language === 'en'
              ? "By working with me, your company will benefit from increased user satisfaction, more efficient processes, and ultimately improved business results. Let's talk about how I can contribute to your specific challenges and goals."
              : (language === 'de'
                ? "Durch die Zusammenarbeit mit mir wird Ihr Unternehmen von erhöhter Benutzerzufriedenheit, effizienteren Prozessen und letztendlich verbesserten Geschäftsergebnissen profitieren. Lassen Sie uns darüber sprechen, wie ich zu Ihren spezifischen Herausforderungen und Zielen beitragen kann."
                : "Współpracując ze mną, Twoja firma skorzysta ze zwiększonej satysfakcji użytkowników, bardziej wydajnych procesów i, ostatecznie, lepszych wyników biznesowych. Porozmawiajmy o tym, jak mogę przyczynić się do realizacji Twoich konkretnych wyzwań i celów.")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HelpYourCompany;
