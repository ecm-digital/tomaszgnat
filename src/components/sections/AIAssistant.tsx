
import { Bot, Search, MessageSquare, Star, Compass, FileText, MonitorSmartphone, Settings } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import AIChat from '../ai/AIChat';
import DesignTipsGenerator from '../ai/DesignTipsGenerator';
import ProjectAnalysis from '../ai/ProjectAnalysis';

interface AssistantCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
}

const AssistantCard = ({ icon, title, description, onClick }: AssistantCardProps) => {
  return (
    <Card 
      className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
      onClick={onClick}
    >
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

const AIAssistant = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'none' | 'analysis' | 'chat' | 'tips'>('none');
  const [showFeatures, setShowFeatures] = useState<boolean>(true);
  
  const features = language === 'en' ? [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Project analysis",
      description: "Describe your project, and AI will analyze its needs and suggest the best solutions."
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Assistant chat",
      description: "Ask questions about UX/UI design, discovery process, or experience from similar projects."
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Design tips",
      description: "Get personalized design tips tailored to your specific needs and project requirements."
    }
  ] : language === 'de' ? [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Projektanalyse",
      description: "Beschreiben Sie Ihr Projekt, und die KI wird dessen Anforderungen analysieren und die besten Lösungen vorschlagen."
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Assistenten-Chat",
      description: "Stellen Sie Fragen zu UX/UI-Design, Entdeckungsprozessen oder Erfahrungen aus ähnlichen Projekten."
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Design-Tipps",
      description: "Erhalten Sie personalisierte Design-Tipps, die auf Ihre spezifischen Bedürfnisse und Projektanforderungen zugeschnitten sind."
    }
  ] : [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Analiza projektu",
      description: "Opisz swój projekt, a AI przeanalizuje jego potrzeby i zaproponuje najlepsze rozwiązania."
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Czat z asystentem",
      description: "Zadawaj pytania dotyczące projektowania UX/UI, procesu discovery lub doświadczeń z podobnych projektów."
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Wskazówki projektowe",
      description: "Otrzymaj spersonalizowane wskazówki projektowe dopasowane do Twoich specyficznych potrzeb i wymagań projektu."
    }
  ];
  
  const allFeatures = language === 'en' ? [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "UX/UI AI Assistant",
      description: "Intelligent assistant to answer questions about services, provide project recommendations, schedule consultations, and explain methodologies.",
      status: 'available' as const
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
      icon: <MessageSquare className="w-6 h-6" />,
      title: "UX/UI KI-Assistent",
      description: "Intelligenter Assistent, der Fragen zu Dienstleistungen beantwortet, Projektempfehlungen gibt, Beratungstermine vereinbart und Methoden erklärt.",
      status: 'available' as const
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
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Asystent AI UX/UI",
      description: "Inteligentny asystent widoczny w prawym dolnym rogu strony, który pomaga odwiedzającym uzyskać odpowiedzi na pytania o usługi, otrzymać rekomendacje, umówić konsultację i pogłębić wiedzę o procesie pracy.",
      status: 'available' as const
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

  const title = language === 'en' 
    ? "AI Assistant" 
    : language === 'de' 
      ? "KI-Assistent" 
      : "Asystent AI";
  
  const subtitle = language === 'en' 
    ? "Leverage the power of artificial intelligence in your project" 
    : language === 'de' 
      ? "Nutzen Sie die Macht der künstlichen Intelligenz in Ihrem Projekt" 
      : "Wykorzystaj moc sztucznej inteligencji w swoim projekcie";

  const buttonText = language === 'en' 
    ? "Back" 
    : language === 'de' 
      ? "Zurück" 
      : "Powrót";
      
  const allFeaturesTitle = language === 'en'
    ? "All AI Features"
    : language === 'de'
      ? "Alle KI-Funktionen"
      : "Wszystkie funkcje AI";
      
  const quickToolsTitle = language === 'en'
    ? "Quick Tools"
    : language === 'de'
      ? "Schnellwerkzeuge"
      : "Szybkie narzędzia";
      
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

  const handleCardClick = (index: number) => {
    if (index === 0) setActiveTab('analysis');
    else if (index === 1) setActiveTab('chat');
    else if (index === 2) setActiveTab('tips');
    else setActiveTab('none');
    
    setShowFeatures(false);
  };
  
  const handleFeatureClick = (feature: any) => {
    if (feature.status === 'available') {
      if (feature.title.includes('UX/UI AI Assistant') || 
          feature.title.includes('UX/UI KI-Assistent') || 
          feature.title.includes('Asystent AI UX/UI')) {
        setShowFeatures(false);
        setActiveTab('chat');
      }
    }
  };
  
  const handleBackClick = () => {
    setActiveTab('none');
    setShowFeatures(true);
  };

  return (
    <section id="ai-assistant" className="section py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        
        {activeTab === 'none' && showFeatures ? (
          <>
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-6">{quickToolsTitle}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <AssistantCard
                    key={index}
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    onClick={() => handleCardClick(index)}
                  />
                ))}
              </div>
            </div>
            
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-6">{allFeaturesTitle}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {allFeatures.map((feature, index) => (
                  <AIFeatureCard
                    key={index}
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    status={feature.status}
                    onClick={() => handleFeatureClick(feature)}
                  />
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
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
          </>
        ) : (
          <div className="max-w-3xl mx-auto mb-12">
            {activeTab === 'analysis' ? <ProjectAnalysis /> : 
             activeTab === 'chat' ? <AIChat /> : 
             <DesignTipsGenerator />}
            
            <div className="mt-8 text-center">
              <Button 
                variant="outline" 
                onClick={handleBackClick}
                className="mt-4"
              >
                {buttonText}
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AIAssistant;
