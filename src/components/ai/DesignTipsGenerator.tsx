
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { toast } from '@/components/ui/sonner';
import { Loader2, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// This is a mock API function - in a real app, this would call your backend
const generateDesignTip = async (prompt: string, language: string): Promise<string> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Mock responses based on language and input
  const responsesEn = [
    "Try using contrasting colors to make important elements stand out.",
    "Consider the visual hierarchy - guide users' eyes to what matters most.",
    "White space is your friend. Don't crowd your designs.",
    "Test your UI with real users to identify usability issues early.",
    "Consistency in design patterns helps users learn your interface faster."
  ];
  
  const responsesDe = [
    "Verwenden Sie Kontrastfarben, um wichtige Elemente hervorzuheben.",
    "Achten Sie auf die visuelle Hierarchie - lenken Sie die Augen der Benutzer auf das Wichtigste.",
    "Weißraum ist Ihr Freund. Überfüllen Sie Ihre Designs nicht.",
    "Testen Sie Ihre Benutzeroberfläche mit echten Benutzern, um Usability-Probleme frühzeitig zu erkennen.",
    "Konsistenz in Designmustern hilft Benutzern, Ihre Schnittstelle schneller zu erlernen."
  ];
  
  const responsesPl = [
    "Spróbuj użyć kontrastowych kolorów, aby wyróżnić ważne elementy.",
    "Pomyśl o hierarchii wizualnej - prowadź wzrok użytkowników do tego, co najważniejsze.",
    "Pusta przestrzeń jest twoim przyjacielem. Nie zagęszczaj swoich projektów.",
    "Testuj swój interfejs z prawdziwymi użytkownikami, aby wcześnie identyfikować problemy użyteczności.",
    "Spójność we wzorcach projektowych pomaga użytkownikom szybciej nauczyć się twojego interfejsu."
  ];
  
  let responses;
  switch (language) {
    case 'de':
      responses = responsesDe;
      break;
    case 'pl':
      responses = responsesPl;
      break;
    default:
      responses = responsesEn;
  }
  
  // Generate a "random" response based on the prompt length to make it seem dynamic
  const index = prompt.length % responses.length;
  return responses[index];
};

const DesignTipsGenerator: React.FC = () => {
  const { language, t } = useLanguage();
  const [prompt, setPrompt] = useState('');
  const [tip, setTip] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      toast.error(language === 'en' 
        ? "Please enter a design topic" 
        : (language === 'de' 
          ? "Bitte geben Sie ein Design-Thema ein" 
          : "Wprowadź temat projektowy"));
      return;
    }
    
    setIsLoading(true);
    try {
      const generatedTip = await generateDesignTip(prompt, language);
      setTip(generatedTip);
      toast.success(language === 'en'
        ? "Design tip generated!"
        : (language === 'de'
          ? "Design-Tipp generiert!"
          : "Wygenerowano wskazówkę projektową!"));
    } catch (error) {
      toast.error(language === 'en'
        ? "Failed to generate design tip"
        : (language === 'de'
          ? "Fehler beim Generieren des Design-Tipps"
          : "Nie udało się wygenerować wskazówki projektowej"));
    } finally {
      setIsLoading(false);
    }
  };
  
  const placeholderText = language === 'en'
    ? "Enter a design topic (e.g., color theory, typography)"
    : (language === 'de'
      ? "Geben Sie ein Design-Thema ein (z.B. Farbtheorie, Typografie)"
      : "Wprowadź temat projektowy (np. teoria kolorów, typografia)");
  
  const buttonText = language === 'en'
    ? "Generate Design Tip"
    : (language === 'de'
      ? "Design-Tipp generieren"
      : "Wygeneruj wskazówkę");
  
  const cardTitle = language === 'en'
    ? "AI Design Assistant"
    : (language === 'de'
      ? "KI-Design-Assistent"
      : "Asystent projektowy AI");
    
  const tipHeader = language === 'en'
    ? "Design Tip"
    : (language === 'de'
      ? "Design-Tipp"
      : "Wskazówka projektowa");

  return (
    <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="bg-blue-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          {cardTitle}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={placeholderText}
              disabled={isLoading}
              className="w-full"
            />
          </div>
          <Button 
            type="submit" 
            disabled={isLoading} 
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {language === 'en' ? "Generating..." : (language === 'de' ? "Generiere..." : "Generowanie...")}
              </>
            ) : buttonText}
          </Button>
        </form>
        
        {tip && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-700 mb-2">{tipHeader}</h4>
            <p className="text-gray-700">{tip}</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="text-xs text-gray-500 italic">
        {language === 'en'
          ? "This is a demonstration of AI-powered content generation."
          : (language === 'de'
            ? "Dies ist eine Demonstration der KI-gestützten Inhaltsgenerierung."
            : "To jest demonstracja generowania treści wspomaganego przez AI.")}
      </CardFooter>
    </Card>
  );
};

export default DesignTipsGenerator;
