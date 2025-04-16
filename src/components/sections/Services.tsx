
import { Search, Laptop, LineChart, Palette, Users, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  category: 'design' | 'consulting';
}

const ServiceCard = ({ icon, title, description, category }: ServiceCardProps) => {
  const bgColor = category === 'design' ? 'bg-blue-50' : 'bg-green-50';
  const iconColor = category === 'design' ? 'text-blue-500' : 'text-green-500';
  
  return (
    <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center mb-4`}>
          <div className={iconColor}>
            {icon}
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
};

const Services = () => {
  const { t, language } = useLanguage();
  
  const designServices = language === 'en' ? [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Product Discovery",
      description: "I help identify real user needs and problems worth solving. I apply various research methods to discover valuable insights.",
      category: 'design' as const
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "UX/UI Design",
      description: "I design intuitive and aesthetic interfaces that make it easier for users to achieve their goals. I combine functionality with attractive appearance.",
      category: 'design' as const
    },
    {
      icon: <LineChart className="w-6 h-6" />,
      title: "Product Optimization",
      description: "I analyze existing products, identify areas for improvement, and implement changes that increase usability and key business metrics.",
      category: 'design' as const
    }
  ] : language === 'de' ? [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Product Discovery",
      description: "Ich helfe dabei, echte Benutzerbedürfnisse und lohnenswerte Probleme zu identifizieren. Ich wende verschiedene Forschungsmethoden an, um wertvolle Erkenntnisse zu gewinnen.",
      category: 'design' as const
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "UX/UI Design",
      description: "Ich gestalte intuitive und ästhetische Benutzeroberflächen, die es Benutzern erleichtern, ihre Ziele zu erreichen. Ich verbinde Funktionalität mit ansprechendem Erscheinungsbild.",
      category: 'design' as const
    },
    {
      icon: <LineChart className="w-6 h-6" />,
      title: "Produktoptimierung",
      description: "Ich analysiere bestehende Produkte, identifiziere Verbesserungsbereiche und implementiere Änderungen, die die Benutzerfreundlichkeit und wichtige Geschäftskennzahlen steigern.",
      category: 'design' as const
    }
  ] : [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Product Discovery",
      description: "Pomagam zidentyfikować rzeczywiste potrzeby użytkowników i problemy, które warto rozwiązać. Stosuję różnorodne metody badawcze, aby odkryć wartościowe spostrzeżenia.",
      category: 'design' as const
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "UX/UI Design",
      description: "Projektuję intuicyjne i estetyczne interfejsy, które ułatwiają użytkownikom osiąganie ich celów. Łączę funkcjonalność z atrakcyjnym wyglądem.",
      category: 'design' as const
    },
    {
      icon: <LineChart className="w-6 h-6" />,
      title: "Optymalizacja produktów",
      description: "Analizuję istniejące produkty, identyfikuję obszary do poprawy i wprowadzam zmiany, które zwiększają użyteczność i kluczowe wskaźniki biznesowe.",
      category: 'design' as const
    }
  ];

  const consultingServices = language === 'en' ? [
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Design Systems",
      description: "I create and implement design systems that ensure consistency, scalability, and efficiency in product development. I help teams work faster and more cohesively.",
      category: 'consulting' as const
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Workshops & Facilitation",
      description: "I lead design thinking, ideation, and user journey mapping workshops that help teams develop innovative solutions and a shared product vision.",
      category: 'consulting' as const
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Prototyping & Testing",
      description: "I create prototypes of varying fidelity to help quickly verify ideas. I conduct usability tests to gather feedback and iteratively improve the product.",
      category: 'consulting' as const
    }
  ] : language === 'de' ? [
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Design-Systeme",
      description: "Ich erstelle und implementiere Design-Systeme, die Konsistenz, Skalierbarkeit und Effizienz in der Produktentwicklung gewährleisten. Ich helfe Teams, schneller und kohärenter zu arbeiten.",
      category: 'consulting' as const
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Workshops & Moderation",
      description: "Ich leite Design-Thinking-, Ideenfindungs- und User-Journey-Mapping-Workshops, die Teams dabei helfen, innovative Lösungen und eine gemeinsame Produktvision zu entwickeln.",
      category: 'consulting' as const
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Prototyping & Tests",
      description: "Ich erstelle Prototypen unterschiedlicher Detailgenauigkeit, um Ideen schnell zu überprüfen. Ich führe Usability-Tests durch, um Feedback zu sammeln und das Produkt iterativ zu verbessern.",
      category: 'consulting' as const
    }
  ] : [
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Design Systems",
      description: "Tworzę i wdrażam systemy projektowe, które zapewniają spójność, skalowalność i efektywność w rozwoju produktu. Pomagam zespołom pracować szybciej i bardziej spójnie.",
      category: 'consulting' as const
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Warsztaty i facilitacja",
      description: "Prowadzę warsztaty design thinking, ideacji i mapowania ścieżek użytkownika, które pomagają zespołom wypracować innowacyjne rozwiązania i wspólną wizję produktu.",
      category: 'consulting' as const
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Prototypowanie i testowanie",
      description: "Tworzę prototypy różnego poziomu wierności, które pomagają szybko weryfikować pomysły. Prowadzę testy użyteczności, aby zbierać feedback i iteracyjnie ulepszać produkt.",
      category: 'consulting' as const
    }
  ];

  return (
    <section id="uslugi" className="section py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-3xl font-bold mb-12">
          {t('services.title')}
        </h2>
        
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-blue-600 mb-8">
            {t('services.design')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {designServices.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                category={service.category}
              />
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-semibold text-green-600 mb-8">
            {t('services.consulting')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {consultingServices.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                category={service.category}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
