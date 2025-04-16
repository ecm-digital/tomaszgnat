
import { Bot, Search, MessageSquare, Star, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import AIChat from '../ai/AIChat';
import DesignTipsGenerator from '../ai/DesignTipsGenerator';
import ProjectAnalysis from '../ai/ProjectAnalysis';
import OpenAIChat from '../ai/OpenAIChat';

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

const AIAssistant = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'none' | 'analysis' | 'chat' | 'tips' | 'openai'>('none');
  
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
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "ChatGPT Assistant",
      description: "Enhanced AI assistant powered by OpenAI's GPT to provide more advanced insights and suggestions."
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
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "ChatGPT-Assistent",
      description: "Erweiterter KI-Assistent, der von OpenAIs GPT angetrieben wird, um fortschrittlichere Einblicke und Vorschläge zu liefern."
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
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Asystent ChatGPT",
      description: "Zaawansowany asystent AI oparty na GPT od OpenAI, dostarczający bardziej zaawansowanych spostrzeżeń i sugestii."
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
    ? "Back to services" 
    : language === 'de' 
      ? "Zurück zu den Diensten" 
      : "Powrót do usług";

  const handleCardClick = (index: number) => {
    if (index === 0) setActiveTab('analysis');
    else if (index === 1) setActiveTab('chat');
    else if (index === 2) setActiveTab('tips');
    else if (index === 3) setActiveTab('openai');
    else setActiveTab('none');
  };

  return (
    <section id="ai-assistant" className="section py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        
        {activeTab === 'none' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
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
        ) : (
          <div className="max-w-3xl mx-auto mb-12">
            {activeTab === 'analysis' ? <ProjectAnalysis /> : 
             activeTab === 'chat' ? <AIChat /> : 
             activeTab === 'tips' ? <DesignTipsGenerator /> :
             <OpenAIChat />}
            
            <div className="mt-8 text-center">
              <Button 
                variant="outline" 
                onClick={() => setActiveTab('none')}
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
