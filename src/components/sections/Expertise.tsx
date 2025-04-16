import { 
  FaSearchPlus, 
  FaPencilRuler, 
  FaSyncAlt, 
  FaSitemap, 
  FaUsers, 
  FaLaptopCode,
  FaTools
} from 'react-icons/fa';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import DesignTipsGenerator from '@/components/ai/DesignTipsGenerator';

interface ExpertiseItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ExpertiseItem = ({ title, description, icon }: ExpertiseItemProps) => (
  <div className="bg-white p-8 rounded-lg shadow-md hover-lift interactive-card">
    <div className="text-blue-600 mb-4 icon-container">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const ToolsCategory = ({ title, tools }: { title: string; tools: string[] }) => (
  <div className="mb-6">
    <h3 className="text-lg font-semibold mb-2 text-blue-600">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {tools.map((tool, index) => (
        <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
          {tool}
        </span>
      ))}
    </div>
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

  const toolsByCategory = [
    {
      title: language === 'en' ? "Research & Analytics" : (language === 'de' ? "Forschung & Analyse" : "Badania i analityka"),
      tools: ["Formless", "Hotjar", "Perplexity Pro", "Fireletics", "Google Analytics"]
    },
    {
      title: language === 'en' ? "Product Discovery" : (language === 'de' ? "Produkt Discovery" : "Odkrywanie produktu"),
      tools: ["Amplitude", "Jira Product Discovery", "Productboard"]
    },
    {
      title: language === 'en' ? "Ideation" : (language === 'de' ? "Ideenfindung" : "Ideacja"),
      tools: ["Miro", "UX Pilot", "FigJam", "Mural", "Mobbin", "Chat GPT Plus"]
    },
    {
      title: language === 'en' ? "Prototyping & UI Design" : (language === 'de' ? "Prototyping & UI-Design" : "Prototypowanie i projektowanie UI"),
      tools: ["Figma", "Replit"]
    },
    {
      title: language === 'en' ? "Usability Testing" : (language === 'de' ? "Usability-Tests" : "Testy użyteczności"),
      tools: ["Maze", "Lyssna", "Useberry", "Userzoom Go"]
    },
    {
      title: language === 'en' ? "Product Creation" : (language === 'de' ? "Produkterstellung" : "Tworzenie produktu"),
      tools: ["Replit", "VS Code", "Cursor"]
    }
  ];

  const aiSectionTitle = language === 'en' 
    ? "Try AI-powered Design Tips" 
    : (language === 'de' 
      ? "Probieren Sie KI-gestützte Design-Tipps" 
      : "Wypróbuj wskazówki projektowe oparte na AI");

  return (
    <section id="expertise" className="section py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {t('expertise.title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {expertiseAreas.map((area, index) => (
            <ExpertiseItem
              key={index}
              title={area.title}
              description={area.description}
              icon={area.icon}
            />
          ))}
        </div>
        
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <FaTools className="text-blue-600" />
            <span>{language === 'en' ? "My Toolkit" : (language === 'de' ? "Meine Werkzeuge" : "Moje narzędzia")}</span>
          </h2>
          
          <Card className="border shadow-md">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {toolsByCategory.map((category, index) => (
                  <ToolsCategory key={index} title={category.title} tools={category.tools} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* AI Design Tips Generator Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-blue-600" />
            <span>{aiSectionTitle}</span>
          </h2>
          
          <div className="md:w-2/3 lg:w-1/2 mx-auto">
            <DesignTipsGenerator />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
