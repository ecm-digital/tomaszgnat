
import React from 'react';
import { Building, ShoppingBag, Activity, DollarSign, Monitor, Rocket } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

interface IndustryCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const IndustryCard = ({ icon, title, description }: IndustryCardProps) => {
  return (
    <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center mb-4">
          <div className="text-purple-600">
            {icon}
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
};

const IndustrySpecializations = () => {
  const { t, language } = useLanguage();
  
  const industries = language === 'en' ? [
    {
      icon: <Building className="w-6 h-6" />,
      title: "Banking & Finance",
      description: "I design intuitive banking and financial applications that simplify complex processes. I help financial institutions deliver transparent and secure digital experiences for customers."
    },
    {
      icon: <ShoppingBag className="w-6 h-6" />,
      title: "E-commerce & Retail",
      description: "I create engaging B2B and B2C shopping platforms that increase conversion and customer loyalty. By streamlining purchasing paths and management processes, I help increase revenue."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Healthcare",
      description: "I design medical systems and health applications that improve the experiences of patients and medical staff. My solutions streamline information flow and care coordination."
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Fintech",
      description: "I create modern fintech solutions that combine innovation with security. I help startups and financial companies bring breakthrough digital products to market."
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "SaaS & B2B Platforms",
      description: "I design complex B2B systems and partner portals that increase business collaboration efficiency. My solutions optimize processes and improve user experiences."
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Startups & Innovation",
      description: "I help startups define and validate their products. Through rapid prototyping and iterative testing, I support the development of innovative solutions and acquiring first users."
    }
  ] : language === 'de' ? [
    {
      icon: <Building className="w-6 h-6" />,
      title: "Banking & Finanzen",
      description: "Ich gestalte intuitive Bank- und Finanzanwendungen, die komplexe Prozesse vereinfachen. Ich helfe Finanzinstituten, transparente und sichere digitale Erlebnisse für Kunden bereitzustellen."
    },
    {
      icon: <ShoppingBag className="w-6 h-6" />,
      title: "E-Commerce & Einzelhandel",
      description: "Ich erstelle ansprechende B2B- und B2C-Einkaufsplattformen, die Konversionen und Kundenbindung steigern. Durch die Optimierung von Kaufpfaden und Managementprozessen helfe ich, den Umsatz zu steigern."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Gesundheitswesen",
      description: "Ich gestalte medizinische Systeme und Gesundheitsanwendungen, die die Erfahrungen von Patienten und medizinischem Personal verbessern. Meine Lösungen optimieren den Informationsfluss und die Koordination der Pflege."
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Fintech",
      description: "Ich erstelle moderne Fintech-Lösungen, die Innovation mit Sicherheit verbinden. Ich helfe Startups und Finanzunternehmen, bahnbrechende digitale Produkte auf den Markt zu bringen."
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "SaaS & B2B-Plattformen",
      description: "Ich gestalte komplexe B2B-Systeme und Partnerportale, die die Effizienz der Geschäftszusammenarbeit steigern. Meine Lösungen optimieren Prozesse und verbessern Benutzererfahrungen."
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Startups & Innovation",
      description: "Ich helfe Startups, ihre Produkte zu definieren und zu validieren. Durch schnelles Prototyping und iteratives Testen unterstütze ich die Entwicklung innovativer Lösungen und die Gewinnung erster Benutzer."
    }
  ] : [
    {
      icon: <Building className="w-6 h-6" />,
      title: "Bankowość i Finanse",
      description: "Projektuję intuicyjne aplikacje bankowe i finansowe, które upraszczają złożone procesy. Pomagam instytucjom finansowym dostarczać przejrzyste i bezpieczne doświadczenia cyfrowe dla klientów."
    },
    {
      icon: <ShoppingBag className="w-6 h-6" />,
      title: "E-commerce i Retail",
      description: "Tworzę angażujące platformy zakupowe B2B i B2C, które zwiększają konwersję i lojalność klientów. Usprawniając ścieżki zakupowe i procesy zarządzania, pomagam zwiększać przychody."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Ochrona Zdrowia",
      description: "Projektuję systemy medyczne i aplikacje zdrowotne, które poprawiają doświadczenia pacjentów i personelu medycznego. Moje rozwiązania usprawniają przepływ informacji i koordynację opieki."
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Fintech",
      description: "Tworzę nowoczesne rozwiązania fintech, które łączą innowacyjność z bezpieczeństwem. Pomagam startupom i firmom finansowym wprowadzać na rynek przełomowe produkty cyfrowe."
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "SaaS i Platformy B2B",
      description: "Projektuję złożone systemy B2B i portale partnerskie, które zwiększają efektywność współpracy biznesowej. Moje rozwiązania optymalizują procesy i poprawiają doświadczenia użytkowników."
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Startupy i Innowacje",
      description: "Pomagam startupom definiować i walidować ich produkty. Poprzez szybkie prototypowanie i iteracyjne testowanie, wspieram rozwój innowacyjnych rozwiązań i zdobywanie pierwszych użytkowników."
    }
  ];

  return (
    <section id="specjalizacje" className="section py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-purple-600">
          {t('industry.title')}
        </h2>
        <p className="text-lg mb-10 max-w-3xl">
          {language === 'en'
            ? "I have experience designing products for various industries. Each has its unique challenges and requirements that I understand. Here's how I can help in specific sectors:"
            : language === 'de'
              ? "Ich habe Erfahrung in der Gestaltung von Produkten für verschiedene Branchen. Jede hat ihre eigenen einzigartigen Herausforderungen und Anforderungen, die ich verstehe. So kann ich in bestimmten Sektoren helfen:"
              : "Mam doświadczenie w projektowaniu produktów dla różnych branż. Każda z nich ma swoje unikalne wyzwania i wymagania, które znam i rozumiem. Oto jak mogę pomóc w konkretnych sektorach:"}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <IndustryCard
              key={index}
              icon={industry.icon}
              title={industry.title}
              description={industry.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustrySpecializations;
