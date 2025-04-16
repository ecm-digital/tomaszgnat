
import { Bot, Search, MessageSquare, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface AssistantCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const AssistantCard = ({ icon, title, description }: AssistantCardProps) => {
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

const AIAssistant = () => {
  const { language } = useLanguage();
  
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
      title: "Service recommendation",
      description: "Get personalized service recommendations tailored to your project's needs."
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
      title: "Serviceempfehlung",
      description: "Erhalten Sie personalisierte Serviceempfehlungen, die auf die Bedürfnisse Ihres Projekts zugeschnitten sind."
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
      title: "Rekomendacja usług",
      description: "Otrzymaj spersonalizowane rekomendacje usług dopasowane do potrzeb Twojego projektu."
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
    ? "Start AI consultation" 
    : language === 'de' 
      ? "KI-Beratung starten" 
      : "Rozpocznij konsultację AI";

  return (
    <section id="ai-assistant" className="section py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <AssistantCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
        
        <div className="text-center">
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
            <Bot className="mr-2 h-5 w-5" /> {buttonText}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
