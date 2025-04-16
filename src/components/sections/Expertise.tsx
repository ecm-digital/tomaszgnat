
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
      title: language === 'en' ? "Product Discovery" : "Product Discovery",
      description: language === 'en' 
        ? "I help identify real user needs and problems worth solving. I apply various research methods to discover valuable insights and define product direction."
        : "Pomagam zidentyfikować rzeczywiste potrzeby użytkowników i problemy, które warto rozwiązać. Stosuję różnorodne metody badawcze, aby odkryć wartościowe spostrzeżenia i zdefiniować kierunek produktu.",
      icon: <FaSearchPlus className="text-4xl" />
    },
    {
      title: language === 'en' ? "UX/UI Design" : "UX/UI Design",
      description: language === 'en'
        ? "I design intuitive and aesthetic interfaces that make it easier for users to achieve their goals. I combine functionality with attractive appearance to create consistent and engaging experiences."
        : "Projektuję intuicyjne i estetyczne interfejsy, które ułatwiają użytkownikom osiąganie ich celów. Łączę funkcjonalność z atrakcyjnym wyglądem, tworząc spójne i angażujące doświadczenia.",
      icon: <FaPencilRuler className="text-4xl" />
    },
    {
      title: language === 'en' ? "Product Optimization" : "Optymalizacja produktów",
      description: language === 'en'
        ? "I analyze existing products, identify areas for improvement, and implement changes that increase usability, user satisfaction, and key business metrics."
        : "Analizuję istniejące produkty, identyfikuję obszary do poprawy i wprowadzam zmiany, które zwiększają użyteczność, satysfakcję użytkowników oraz kluczowe wskaźniki biznesowe.",
      icon: <FaSyncAlt className="text-4xl" />
    },
    {
      title: language === 'en' ? "Design Systems" : "Design Systems",
      description: language === 'en'
        ? "I create and implement design systems that ensure consistency, scalability, and efficiency in product development. I help teams work faster and more cohesively."
        : "Tworzę i wdrażam systemy projektowe, które zapewniają spójność, skalowalność i efektywność w rozwoju produktu. Pomagam zespołom pracować szybciej i bardziej spójnie.",
      icon: <FaSitemap className="text-4xl" />
    },
    {
      title: language === 'en' ? "Workshops & Facilitation" : "Warsztaty i facilitacja",
      description: language === 'en'
        ? "I lead design thinking, ideation, and user journey mapping workshops that help teams develop innovative solutions and a shared product vision."
        : "Prowadzę warsztaty design thinking, ideacji i mapowania ścieżek użytkownika, które pomagają zespołom wypracować innowacyjne rozwiązania i wspólną wizję produktu.",
      icon: <FaUsers className="text-4xl" />
    },
    {
      title: language === 'en' ? "Prototyping & Testing" : "Prototypowanie i testowanie",
      description: language === 'en'
        ? "I create prototypes of varying fidelity to help quickly verify ideas. I conduct usability tests to gather feedback and iteratively improve the product."
        : "Tworzę prototypy różnego poziomu wierności, które pomagają szybko weryfikować pomysły. Prowadzę testy użyteczności, aby zbierać feedback i iteracyjnie ulepszać produkt.",
      icon: <FaLaptopCode className="text-4xl" />
    }
  ];

  return (
    <section id="expertise" className="section py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {language === 'en' ? 'Areas of Expertise' : 'Obszary ekspertyzy'}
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
