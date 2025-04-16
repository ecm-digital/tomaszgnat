
import { 
  FaSearchPlus, 
  FaPencilRuler, 
  FaSyncAlt, 
  FaSitemap, 
  FaUsers, 
  FaLaptopCode 
} from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

interface ExpertiseItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ExpertiseItem = ({ title, description, icon }: ExpertiseItemProps) => (
  <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
    <div className="text-blue-600 mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const Expertise = () => {
  const { t, language } = useLanguage();
  
  const expertiseAreas = [
    {
      title: language === 'en' 
        ? "Product Discovery" 
        : (language === 'de' 
          ? "Product Discovery" 
          : "Product Discovery"),
      description: language === 'en' 
        ? "I help identify real user needs and problems worth solving. I apply various research methods to discover valuable insights and define product direction."
        : (language === 'de'
          ? "Ich helfe dabei, echte Benutzerbedürfnisse und lohnenswerte Probleme zu identifizieren. Ich wende verschiedene Forschungsmethoden an, um wertvolle Erkenntnisse zu gewinnen und die Produktrichtung zu definieren."
          : "Pomagam zidentyfikować rzeczywiste potrzeby użytkowników i problemy, które warto rozwiązać. Stosuję różnorodne metody badawcze, aby odkryć wartościowe spostrzeżenia i zdefiniować kierunek produktu."),
      icon: <FaSearchPlus className="text-4xl" />
    },
    {
      title: language === 'en' 
        ? "UX/UI Design" 
        : (language === 'de' 
          ? "UX/UI Design" 
          : "UX/UI Design"),
      description: language === 'en'
        ? "I design intuitive and aesthetic interfaces that make it easier for users to achieve their goals. I combine functionality with attractive appearance to create consistent and engaging experiences."
        : (language === 'de'
          ? "Ich gestalte intuitive und ästhetische Benutzeroberflächen, die es Benutzern erleichtern, ihre Ziele zu erreichen. Ich verbinde Funktionalität mit ansprechendem Erscheinungsbild, um konsistente und ansprechende Erlebnisse zu schaffen."
          : "Projektuję intuicyjne i estetyczne interfejsy, które ułatwiają użytkownikom osiąganie ich celów. Łączę funkcjonalność z atrakcyjnym wyglądem, tworząc spójne i angażujące doświadczenia."),
      icon: <FaPencilRuler className="text-4xl" />
    },
    {
      title: language === 'en' 
        ? "Product Optimization" 
        : (language === 'de' 
          ? "Produktoptimierung" 
          : "Optymalizacja produktów"),
      description: language === 'en'
        ? "I analyze existing products, identify areas for improvement, and implement changes that increase usability, user satisfaction, and key business metrics."
        : (language === 'de'
          ? "Ich analysiere bestehende Produkte, identifiziere Verbesserungsbereiche und implementiere Änderungen, die die Benutzerfreundlichkeit, Benutzerzufriedenheit und wichtige Geschäftskennzahlen steigern."
          : "Analizuję istniejące produkty, identyfikuję obszary do poprawy i wprowadzam zmiany, które zwiększają użyteczność, satysfakcję użytkowników oraz kluczowe wskaźniki biznesowe."),
      icon: <FaSyncAlt className="text-4xl" />
    },
    {
      title: language === 'en' 
        ? "Design Systems" 
        : (language === 'de' 
          ? "Design-Systeme" 
          : "Design Systems"),
      description: language === 'en'
        ? "I create and implement design systems that ensure consistency, scalability, and efficiency in product development. I help teams work faster and more cohesively."
        : (language === 'de'
          ? "Ich erstelle und implementiere Design-Systeme, die Konsistenz, Skalierbarkeit und Effizienz in der Produktentwicklung gewährleisten. Ich helfe Teams, schneller und kohärenter zu arbeiten."
          : "Tworzę i wdrażam systemy projektowe, które zapewniają spójność, skalowalność i efektywność w rozwoju produktu. Pomagam zespołom pracować szybciej i bardziej spójnie."),
      icon: <FaSitemap className="text-4xl" />
    },
    {
      title: language === 'en' 
        ? "Workshops & Facilitation" 
        : (language === 'de' 
          ? "Workshops & Moderation" 
          : "Warsztaty i facilitacja"),
      description: language === 'en'
        ? "I lead design thinking, ideation, and user journey mapping workshops that help teams develop innovative solutions and a shared product vision."
        : (language === 'de'
          ? "Ich leite Design-Thinking-, Ideenfindungs- und User-Journey-Mapping-Workshops, die Teams dabei helfen, innovative Lösungen und eine gemeinsame Produktvision zu entwickeln."
          : "Prowadzę warsztaty design thinking, ideacji i mapowania ścieżek użytkownika, które pomagają zespołom wypracować innowacyjne rozwiązania i wspólną wizję produktu."),
      icon: <FaUsers className="text-4xl" />
    },
    {
      title: language === 'en' 
        ? "Prototyping & Testing" 
        : (language === 'de' 
          ? "Prototyping & Tests" 
          : "Prototypowanie i testowanie"),
      description: language === 'en'
        ? "I create prototypes of varying fidelity to help quickly verify ideas. I conduct usability tests to gather feedback and iteratively improve the product."
        : (language === 'de'
          ? "Ich erstelle Prototypen unterschiedlicher Detailgenauigkeit, um Ideen schnell zu überprüfen. Ich führe Usability-Tests durch, um Feedback zu sammeln und das Produkt iterativ zu verbessern."
          : "Tworzę prototypy różnego poziomu wierności, które pomagają szybko weryfikować pomysły. Prowadzę testy użyteczności, aby zbierać feedback i iteracyjnie ulepszać produkt."),
      icon: <FaLaptopCode className="text-4xl" />
    }
  ];

  return (
    <section id="expertise" className="section py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {t('expertise.title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {expertiseAreas.map((area, index) => (
            <ExpertiseItem
              key={index}
              title={area.title}
              description={area.description}
              icon={area.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
