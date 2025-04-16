
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { toast } from '@/components/ui/sonner';
import { Loader2, Search } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Mock API function for project analysis
const analyzeProject = async (projectDescription: string, language: string): Promise<string[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock responses based on language
  const analysisPointsEn = [
    "Your project would benefit from a user-centered design approach.",
    "Consider implementing user testing early in the process.",
    "The described functionality requires a comprehensive discovery phase.",
    "A clear information architecture will be crucial for this project.",
    "Responsive design should be a priority considering the target audience."
  ];
  
  const analysisPointsDe = [
    "Ihr Projekt würde von einem nutzerzentrierten Designansatz profitieren.",
    "Erwägen Sie, Benutzertests frühzeitig im Prozess durchzuführen.",
    "Die beschriebene Funktionalität erfordert eine umfassende Entdeckungsphase.",
    "Eine klare Informationsarchitektur wird für dieses Projekt entscheidend sein.",
    "Responsives Design sollte angesichts der Zielgruppe Priorität haben."
  ];
  
  const analysisPointsPl = [
    "Twój projekt skorzystałby na podejściu skupionym na użytkowniku.",
    "Rozważ wczesne wdrożenie testów użytkowników w procesie.",
    "Opisana funkcjonalność wymaga kompleksowej fazy discovery.",
    "Przejrzysta architektura informacji będzie kluczowa dla tego projektu.",
    "Responsywny design powinien być priorytetem, biorąc pod uwagę grupę docelową."
  ];
  
  let analysisPoints;
  switch (language) {
    case 'de':
      analysisPoints = analysisPointsDe;
      break;
    case 'pl':
      analysisPoints = analysisPointsPl;
      break;
    default:
      analysisPoints = analysisPointsEn;
  }
  
  // Filter analysis points based on project description keywords
  const keywords = projectDescription.toLowerCase().split(' ');
  const relevantPoints = analysisPoints.filter((_, index) => 
    index < 3 || keywords.some(word => word.length > 3 && Math.random() > 0.5)
  );
  
  return relevantPoints.length > 0 ? relevantPoints : [analysisPoints[0]];
};

const ProjectAnalysis: React.FC = () => {
  const { language } = useLanguage();
  const [projectDescription, setProjectDescription] = useState('');
  const [analysisResults, setAnalysisResults] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectDescription.trim()) {
      toast.error(language === 'en' 
        ? "Please describe your project" 
        : (language === 'de' 
          ? "Bitte beschreiben Sie Ihr Projekt" 
          : "Proszę opisać swój projekt"));
      return;
    }
    
    setIsAnalyzing(true);
    try {
      const results = await analyzeProject(projectDescription, language);
      setAnalysisResults(results);
      toast.success(language === 'en'
        ? "Project analysis complete!"
        : (language === 'de'
          ? "Projektanalyse abgeschlossen!"
          : "Analiza projektu zakończona!"));
    } catch (error) {
      toast.error(language === 'en'
        ? "Failed to analyze project"
        : (language === 'de'
          ? "Fehler bei der Projektanalyse"
          : "Nie udało się przeanalizować projektu"));
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const placeholderText = language === 'en'
    ? "Describe your project, goals, and requirements..."
    : (language === 'de'
      ? "Beschreiben Sie Ihr Projekt, Ziele und Anforderungen..."
      : "Opisz swój projekt, cele i wymagania...");
  
  const buttonText = language === 'en'
    ? "Analyze Project"
    : (language === 'de'
      ? "Projekt analysieren"
      : "Analizuj projekt");
  
  const cardTitle = language === 'en'
    ? "AI Project Analysis"
    : (language === 'de'
      ? "KI-Projektanalyse"
      : "Analiza projektu AI");
    
  const resultsHeader = language === 'en'
    ? "Analysis Results"
    : (language === 'de'
      ? "Analyseergebnisse"
      : "Wyniki analizy");

  return (
    <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="bg-green-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5" />
          {cardTitle}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Textarea
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder={placeholderText}
              disabled={isAnalyzing}
              className="w-full min-h-[150px]"
            />
          </div>
          <Button 
            type="submit" 
            disabled={isAnalyzing} 
            className="w-full"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {language === 'en' ? "Analyzing..." : (language === 'de' ? "Analysiere..." : "Analizowanie...")}
              </>
            ) : buttonText}
          </Button>
        </form>
        
        {analysisResults.length > 0 && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-700 mb-2">{resultsHeader}</h4>
            <ul className="list-disc pl-5 space-y-2">
              {analysisResults.map((result, index) => (
                <li key={index} className="text-gray-700">{result}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
      <CardFooter className="text-xs text-gray-500 italic">
        {language === 'en'
          ? "This is a demonstration of AI-powered project analysis."
          : (language === 'de'
            ? "Dies ist eine Demonstration der KI-gestützten Projektanalyse."
            : "To jest demonstracja analizy projektu wspomaganej przez AI.")}
      </CardFooter>
    </Card>
  );
};

export default ProjectAnalysis;
