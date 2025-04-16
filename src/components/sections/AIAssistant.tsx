
import React, { useState } from 'react';
import { Bot, Search, MessageSquare, Star, Compass, FileText, MonitorSmartphone, Settings, Clock, Play } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import AIChat from '../ai/AIChat';
import DesignTipsGenerator from '../ai/DesignTipsGenerator';
import ProjectAnalysis from '../ai/ProjectAnalysis';

interface AssistantCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: 'available' | 'coming-soon';
  onClick?: () => void;
}

const AssistantCard = ({ icon, title, description, status, onClick }: AssistantCardProps) => {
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
  
  const allFeatures = language === 'en' ? [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Project analysis",
      description: "Describe your project, and AI will analyze its needs and suggest the best solutions.",
      status: 'available' as const
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Assistant chat",
      description: "Ask questions about UX/UI design, discovery process, or experience from similar projects.",
      status: 'available' as const
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Design tips",
      description: "Get personalized design tips tailored to your specific needs and project requirements.",
      status: 'available' as const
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
      icon: <Search className="w-6 h-6" />,
      title: "Projektanalyse",
      description: "Beschreiben Sie Ihr Projekt, und die KI wird dessen Anforderungen analysieren und die besten Lösungen vorschlagen.",
      status: 'available' as const
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Assistenten-Chat",
      description: "Stellen Sie Fragen zu UX/UI-Design, Entdeckungsprozessen oder Erfahrungen aus ähnlichen Projekten.",
      status: 'available' as const
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Design-Tipps",
      description: "Erhalten Sie personalisierte Design-Tipps, die auf Ihre spezifischen Bedürfnisse und Projektanforderungen zugeschnitten sind.",
      status: 'available' as const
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
      icon: <Search className="w-6 h-6" />,
      title: "Analiza Twojego Projektu",
      description: "Cześć! Opowiedz mi o swoim projekcie, a ja pomogę Ci odkryć ukryte możliwości i rozwiązania, które sprawią, że Twój produkt będzie naprawdę wyjątkowy.",
      status: 'available' as const
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Asystent Rozmowy",
      description: "Masz pytania dotyczące projektowania, procesu discovery lub chcesz poznać moje doświadczenia? Jestem tu, aby Ci pomóc! Razem znajdziemy najlepsze rozwiązania.",
      status: 'available' as const
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Indywidualne Wskazówki Projektowe",
      description: "Potrzebujesz profesjonalnej porady? Przygotowałem specjalne wskazówki dopasowane dokładnie do Twoich potrzeb i wyzwań projektowych.",
      status: 'available' as const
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
      description: "Jeszcze niedostępne, ale już szykujemy rewolucyjne narzędzie, które pomoże Ci odkryć idealne case studies z mojego portfolio!",
      status: 'coming-soon' as const
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Generator Briefów Projektowych",
      description: "Wkrótce uruchomię narzędzie, które przeprowadzi Cię przez proces tworzenia profesjonalnego briefu projektowego – kompleksowo i bez stresu!",
      status: 'coming-soon' as const
    },
    {
      icon: <MonitorSmartphone className="w-6 h-6" />,
      title: "Doradca Designu AI",
      description: "Niedługo udostępnię narzędzie, które pozwoli Ci przesłać zrzut ekranu i otrzymać natychmiastową, profesjonalną analizę UX/UI.",
      status: 'coming-soon' as const
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Konfigurator Ofert AI",
      description: "Przygotowuję zaawansowane narzędzie, które po rozmowie z Tobą, automatycznie stworzy spersonalizowaną ofertę współpracy.",
      status: 'coming-soon' as const
    }
  ];

  const title = language === 'en' 
    ? "Tomasz Gnat's AI Assistants" 
    : language === 'de' 
      ? "KI-Assistenten von Tomasz Gnat" 
      : "Asystenci AI Tomasza Gnata";
  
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
      
  const handleFeatureClick = (feature: any, index: number) => {
    if (feature.status === 'available') {
      if (index === 0) setActiveTab('analysis');
      else if (index === 1) setActiveTab('chat');
      else if (index === 2) setActiveTab('tips');
      
      setShowFeatures(false);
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
          <h2 className="text-3xl font-bold mb-4">Moi Asystenci AI</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Twoi osobistni pomocnicy w świecie designu i innowacji
          </p>
        </div>
        
        {activeTab === 'none' && showFeatures ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {allFeatures.map((feature, index) => (
              <AssistantCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                status={feature.status}
                onClick={() => handleFeatureClick(feature, index)}
              />
            ))}
          </div>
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
