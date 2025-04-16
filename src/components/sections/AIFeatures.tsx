
import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { 
  MessageSquareText, 
  Compass, 
  FileText, 
  MonitorSmartphone, 
  Settings,
  Clock,
  Play
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface AIFeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: 'available' | 'coming-soon';
  path?: string;
  onClick?: () => void;
}

const AIFeatureCard = ({ icon, title, description, status, onClick }: AIFeatureCardProps) => {
  const { language } = useLanguage();
  
  const statusText = status === 'available' 
    ? (language === 'en' ? 'Available Now' : language === 'de' ? 'Jetzt verfügbar' : 'Dostępne teraz')
    : (language === 'en' ? 'Coming Soon' : language === 'de' ? 'Demnächst' : 'Wkrótce');
    
  const statusColor = status === 'available' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800';
  
  return (
    <Card 
      className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
          <div className="text-indigo-600">
            {icon}
          </div>
        </div>
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold">{title}</h3>
          <span className={`text-xs px-2 py-1 rounded-full ${statusColor}`}>
            {statusText}
          </span>
        </div>
        <p className="text-gray-600 mb-4">{description}</p>
        {status === 'available' && (
          <Button 
            variant="outline" 
            onClick={onClick}
            className="w-full mt-2"
          >
            {language === 'en' ? 'Try Now' : language === 'de' ? 'Jetzt ausprobieren' : 'Wypróbuj teraz'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

const AIFeatures = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  
  const features = language === 'en' ? [
    {
      icon: <MessageSquareText className="w-6 h-6" />,
      title: "UX/UI AI Assistant",
      description: "Intelligent assistant to answer questions about services, provide project recommendations, schedule consultations, and explain methodologies.",
      status: 'available' as const,
      path: '/ai-assistant'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Interactive AI Timeline",
      description: "Interactive timeline of your career that uses AI to generate detailed descriptions of projects, skills, and experiences based on user questions.",
      status: 'coming-soon' as const
    },
    {
      icon: <Play className="w-6 h-6" />,
      title: "Design Process Simulator",
      description: "Interactive simulation of your design process where clients/recruiters can go through a simplified version of working with you on a hypothetical project, with AI generating responses and results.",
      status: 'coming-soon' as const
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "AI Portfolio Navigator",
      description: "Interactive recommendation system that analyzes visitors' needs and recommends the most relevant case studies from the portfolio.",
      status: 'coming-soon' as const
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "AI Design Brief Generator",
      description: "Advanced tool for creating professional design briefs by guiding clients through a series of questions and generating comprehensive documentation.",
      status: 'coming-soon' as const
    },
    {
      icon: <MonitorSmartphone className="w-6 h-6" />,
      title: "Design AI Advisor",
      description: "Innovative interface analysis tool that allows users to upload screenshots of their products and receive automated UX/UI analysis.",
      status: 'coming-soon' as const
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "AI Offer Configurator",
      description: "Personalized offer configurator that collects information about client projects and dynamically generates customized proposals.",
      status: 'coming-soon' as const
    }
  ] : language === 'de' ? [
    {
      icon: <MessageSquareText className="w-6 h-6" />,
      title: "UX/UI KI-Assistent",
      description: "Intelligenter Assistent, der Fragen zu Dienstleistungen beantwortet, Projektempfehlungen gibt, Beratungstermine vereinbart und Methoden erklärt.",
      status: 'available' as const,
      path: '/ai-assistant'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Interaktive KI-Zeitleiste",
      description: "Interaktive Zeitleiste Ihrer Karriere, die KI nutzt, um detaillierte Beschreibungen von Projekten, Fähigkeiten und Erfahrungen basierend auf Benutzerfragen zu generieren.",
      status: 'coming-soon' as const
    },
    {
      icon: <Play className="w-6 h-6" />,
      title: "Design-Prozess-Simulator", 
      description: "Interaktive Simulation Ihres Designprozesses, bei der Kunden/Recruiter eine vereinfachte Version der Zusammenarbeit mit Ihnen an einem hypothetischen Projekt durchlaufen können, wobei KI Antworten und Ergebnisse generiert.",
      status: 'coming-soon' as const
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "KI-Portfolio-Navigator",
      description: "Interaktives Empfehlungssystem, das die Bedürfnisse der Besucher analysiert und die relevantesten Fallstudien aus dem Portfolio empfiehlt.",
      status: 'coming-soon' as const
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "KI-Design-Brief-Generator",
      description: "Fortschrittliches Tool zur Erstellung professioneller Design-Briefs, das Kunden durch eine Reihe von Fragen führt und umfassende Dokumentation erstellt.",
      status: 'coming-soon' as const
    },
    {
      icon: <MonitorSmartphone className="w-6 h-6" />,
      title: "Design-KI-Berater",
      description: "Innovatives Schnittstellenanalysetool, das Benutzern ermöglicht, Screenshots ihrer Produkte hochzuladen und automatisierte UX/UI-Analysen zu erhalten.",
      status: 'coming-soon' as const
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "KI-Angebotskonfigurator",
      description: "Personalisierter Angebotskonfigurator, der Informationen über Kundenprojekte sammelt und dynamisch maßgeschneiderte Vorschläge generiert.",
      status: 'coming-soon' as const
    }
  ] : [
    {
      icon: <MessageSquareText className="w-6 h-6" />,
      title: "Asystent AI UX/UI",
      description: "Inteligentny asystent widoczny w prawym dolnym rogu strony, który pomaga odwiedzającym uzyskać odpowiedzi na pytania o usługi, otrzymać rekomendacje, umówić konsultację i pogłębić wiedzę o procesie pracy.",
      status: 'available' as const,
      path: '/ai-assistant'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Interaktywny Timeline AI",
      description: "Interaktywna oś czasu Twojej kariery, która wykorzystuje AI do generowania szczegółowych opisów projektów, umiejętności i doświadczeń na podstawie pytań użytkownika.",
      status: 'coming-soon' as const
    },
    {
      icon: <Play className="w-6 h-6" />,
      title: "Symulator procesu projektowego",
      description: "Interaktywna symulacja Twojego procesu projektowego, gdzie klienci/rekruterzy mogą przejść przez uproszczoną wersję pracy z Tobą nad hipotetycznym projektem, z AI generującym odpowiedzi i rezultaty.",
      status: 'coming-soon' as const
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "AI Portfolio Navigator",
      description: "Interaktywny system rekomendacji projektów, który pyta odwiedzających o ich branżę, wyzwania i cele, analizuje ich potrzeby i poleca najlepiej dopasowane case studies z portfolio.",
      status: 'coming-soon' as const
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "AI Design Brief Generator",
      description: "Zaawansowane narzędzie do tworzenia profesjonalnych briefów projektowych, przeprowadzające klienta przez serię pytań i automatycznie generujące kompleksowy brief.",
      status: 'coming-soon' as const
    },
    {
      icon: <MonitorSmartphone className="w-6 h-6" />,
      title: "Design AI Advisor",
      description: "Innowacyjne narzędzie analizy interfejsów pozwalające użytkownikom przesłać zrzuty ekranu ich produktów i otrzymać automatyczną analizę UX/UI z rekomendacjami ulepszeń.",
      status: 'coming-soon' as const
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "AI Offer Configurator",
      description: "Personalizowany konfigurator oferty współpracy, który zbiera informacje o projekcie klienta i dynamicznie generuje spersonalizowaną ofertę z szacunkowym zakresem prac.",
      status: 'coming-soon' as const
    }
  ];
  
  const handleCardClick = (feature: typeof features[0]) => {
    if (feature.status === 'available' && feature.path) {
      navigate(feature.path);
    }
  };
  
  const title = language === 'en' 
    ? "AI Features" 
    : language === 'de' 
      ? "KI-Funktionen" 
      : "Funkcje AI";
      
  const subtitle = language === 'en' 
    ? "Advanced AI tools for UX/UI design and project planning" 
    : language === 'de' 
      ? "Fortschrittliche KI-Tools für UX/UI-Design und Projektplanung" 
      : "Zaawansowane narzędzia AI do projektowania UX/UI i planowania projektów";
      
  const benefitsTitle = language === 'en' 
    ? "Benefits" 
    : language === 'de' 
      ? "Vorteile" 
      : "Korzyści";
      
  const forRecruitment = language === 'en' 
    ? "For Recruitment" 
    : language === 'de' 
      ? "Für die Rekrutierung" 
      : "Dla rekrutacji";
      
  const forClients = language === 'en' 
    ? "For Clients" 
    : language === 'de' 
      ? "Für Kunden" 
      : "Dla klientów";
      
  const recruitmentBenefits = language === 'en' 
    ? [
        "Demonstration of innovation - showing you're up to date with the latest technologies",
        "Standing out from the competition - your CV/portfolio immediately stands out",
        "Skill presentation - showing the ability to implement advanced, interactive solutions",
        "Confirmation of UX/UI knowledge - implementing AI in a user-friendly way confirms your competencies"
      ] 
    : language === 'de' 
      ? [
          "Demonstration von Innovation - zeigt, dass Sie mit den neuesten Technologien Schritt halten",
          "Abhebung von der Konkurrenz - Ihr Lebenslauf/Portfolio hebt sich sofort ab",
          "Präsentation von Fähigkeiten - zeigt die Fähigkeit, fortschrittliche, interaktive Lösungen zu implementieren",
          "Bestätigung des UX/UI-Wissens - die Implementierung von KI auf benutzerfreundliche Weise bestätigt Ihre Kompetenzen"
        ] 
      : [
          "Demonstracja innowacyjności - pokazujesz, że jesteś na bieżąco z najnowszymi technologiami",
          "Wyróżnienie na tle konkurencji - Twoje CV/portfolio natychmiast wyróżnia się na tle standardowych stron",
          "Prezentacja umiejętności - pokazujesz zdolność do wdrażania zaawansowanych, interaktywnych rozwiązań",
          "Potwierdzenie znajomości UX/UI - implementacja AI w przyjazny dla użytkownika sposób potwierdza Twoje kompetencje"
        ];
        
  const clientBenefits = language === 'en' 
    ? [
        "Immediate value - visitors immediately receive concrete value (analyses, recommendations)",
        "Acceleration of the sales process - automation of initial consultation stages",
        "Lead qualification - identification of the most promising potential clients",
        "Building trust - demonstrating your expertise and processes in an interactive way"
      ] 
    : language === 'de' 
      ? [
          "Sofortiger Wert - Besucher erhalten sofort konkreten Wert (Analysen, Empfehlungen)",
          "Beschleunigung des Verkaufsprozesses - Automatisierung der ersten Beratungsphasen",
          "Lead-Qualifizierung - Identifizierung der vielversprechendsten potenziellen Kunden",
          "Aufbau von Vertrauen - Demonstration Ihrer Expertise und Prozesse auf interaktive Weise"
        ] 
      : [
          "Natychmiastowa wartość - odwiedzający od razu otrzymują konkretną wartość (analizy, rekomendacje)",
          "Przyspieszenie procesu sprzedażowego - automatyzacja wstępnych etapów konsultacji",
          "Kwalifikacja leadów - identyfikacja najbardziej obiecujących potencjalnych klientów",
          "Budowanie zaufania - demonstracja Twojej ekspertyzy i procesów w interaktywny sposób"
        ];

  return (
    <section id="ai-features" className="section py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <AIFeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              status={feature.status}
              onClick={() => handleCardClick(feature)}
            />
          ))}
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-16">
          <h3 className="text-2xl font-bold mb-6 text-center">{benefitsTitle}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                  <span className="text-indigo-600 font-bold">1</span>
                </span>
                {forRecruitment}
              </h4>
              <ul className="space-y-3">
                {recruitmentBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                  <span className="text-indigo-600 font-bold">2</span>
                </span>
                {forClients}
              </h4>
              <ul className="space-y-3">
                {clientBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIFeatures;
