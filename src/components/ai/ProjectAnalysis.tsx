
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { toast } from '@/components/ui/sonner';
import { Loader2, Search, LightbulbIcon, MousePointerSquareDashed } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Sample portfolio projects data - structured to match the projects from Projects.tsx
const portfolioProjects = [
  {
    id: 'radio',
    domain: 'telecom',
    keywords: ['configuration', 'efficiency', 'error reduction', 'workflow', 'usability']
  },
  {
    id: 'bank',
    domain: 'banking',
    keywords: ['design system', 'transaction', 'engagement', 'satisfaction', 'financial']
  },
  {
    id: 'transplant',
    domain: 'healthcare',
    keywords: ['accessibility', 'workflow', 'data', 'collaboration', 'medical']
  },
  {
    id: 'portal',
    domain: 'e-commerce',
    keywords: ['portal', 'partners', 'sales', 'distribution', 'management']
  },
  {
    id: 'ecommerce',
    domain: 'e-commerce',
    keywords: ['sales', 'products', 'catalog', 'conversion', 'b2b']
  },
  {
    id: 'management',
    domain: 'e-commerce',
    keywords: ['inventory', 'dashboard', 'analytics', 'products', 'administration']
  },
  {
    id: 'mobile',
    domain: 'mobile',
    keywords: ['app', 'appointments', 'healthcare', 'patients', 'doctors']
  }
];

// Mock API function for project analysis with portfolio integration
const analyzeProject = async (projectDescription: string, language: string): Promise<string[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Base analysis points for each language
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
  
  // Portfolio insights keyed by project ID for each language
  const portfolioInsightsEn = {
    radio: "Based on our telecom configuration system experience, we recommend focusing on reducing configuration errors and streamlining the workflow.",
    bank: "Drawing from our banking application project, implementing a consistent design system could improve user satisfaction by 95%.",
    transplant: "Our healthcare project experience suggests enhancing data clarity can reduce interpretation errors by up to 53%.",
    portal: "From our e-commerce partner portal project, implementing a structured hierarchy and clear user flows improved partner engagement significantly.",
    ecommerce: "Our B2B e-commerce experience shows that optimizing the product catalog and checkout process can boost conversion rates.",
    management: "Based on our e-commerce management system, intuitive dashboards and real-time analytics can improve inventory management efficiency.",
    mobile: "Our mobile healthcare app project demonstrates that streamlined appointment scheduling increases patient satisfaction."
  };
  
  const portfolioInsightsDe = {
    radio: "Basierend auf unserer Erfahrung mit dem Telekommunikations-Konfigurationssystem empfehlen wir, sich auf die Reduzierung von Konfigurationsfehlern und die Optimierung des Workflows zu konzentrieren.",
    bank: "Aus unserem Bankapplikationsprojekt können wir ableiten, dass die Implementierung eines konsistenten Designsystems die Benutzerzufriedenheit um 95% verbessern könnte.",
    transplant: "Unsere Erfahrung im Gesundheitsprojekt legt nahe, dass eine verbesserte Datenklarheit Interpretationsfehler um bis zu 53% reduzieren kann.",
    portal: "Aus unserem E-Commerce-Partner-Portalproji4a92h ekt geht hervor, dass die Implementierung einer strukturierten Hierarchie und klarer Benutzerabläufe das Engagement der Partner erheblich verbessert hat.",
    ecommerce: "Unsere B2B-E-Commerce-Erfahrung zeigt, dass die Optimierung des Produktkatalogs und des Checkout-Prozesses die Konversionsraten steigern kann.",
    management: "Basierend auf unserem E-Commerce-Managementsystem können intuitive Dashboards und Echtzeit-Analysen die Effizienz des Bestandsmanagements verbessern.",
    mobile: "Unser Projekt für mobile Gesundheits-Apps zeigt, dass eine optimierte Terminplanung die Patientenzufriedenheit erhöht."
  };
  
  const portfolioInsightsPl = {
    radio: "W oparciu o nasze doświadczenie z systemem konfiguracji telekomunikacyjnej, zalecamy skupienie się na redukcji błędów konfiguracji i usprawnieniu przepływu pracy.",
    bank: "Bazując na naszym projekcie aplikacji bankowej, wdrożenie spójnego systemu projektowego może poprawić satysfakcję użytkowników o 95%.",
    transplant: "Nasze doświadczenie z projektem opieki zdrowotnej sugeruje, że poprawa czytelności danych może zmniejszyć błędy interpretacji nawet o 53%.",
    portal: "Z naszego projektu portalu partnerskiego e-commerce wynika, że wdrożenie uporządkowanej hierarchii i jasnych przepływów użytkownika znacznie zwiększyło zaangażowanie partnerów.",
    ecommerce: "Nasze doświadczenie w B2B e-commerce pokazuje, że optymalizacja katalogu produktów i procesu zamówienia może zwiększyć współczynniki konwersji.",
    management: "W oparciu o nasz system zarządzania e-commerce, intuicyjne dashboardy i analityka w czasie rzeczywistym mogą poprawić efektywność zarządzania zapasami.",
    mobile: "Nasz projekt aplikacji mobilnej dla służby zdrowia pokazuje, że usprawnione planowanie wizyt zwiększa satysfakcję pacjentów."
  };
  
  // Select language-specific content
  let analysisPoints;
  let portfolioInsights;
  
  switch (language) {
    case 'de':
      analysisPoints = analysisPointsDe;
      portfolioInsights = portfolioInsightsDe;
      break;
    case 'pl':
      analysisPoints = analysisPointsPl;
      portfolioInsights = portfolioInsightsPl;
      break;
    default:
      analysisPoints = analysisPointsEn;
      portfolioInsights = portfolioInsightsEn;
  }
  
  // Parse project description to identify keywords and domains
  const descriptionLower = projectDescription.toLowerCase();
  const words = descriptionLower.split(/\s+/);
  
  // Identify relevant portfolio projects based on keyword matches
  const relevantProjects = portfolioProjects.filter(project => {
    // Check for domain match
    const domainMatch = words.some(word => project.domain.includes(word) || word.includes(project.domain));
    
    // Check for keyword matches (at least 2 keywords)
    const keywordMatches = project.keywords.filter(keyword => 
      words.some(word => keyword.includes(word) || word.includes(keyword))
    );
    
    return domainMatch || keywordMatches.length >= 2;
  });
  
  // Generate analysis based on matched projects and general analysis
  let results = [...analysisPoints.slice(0, 3)]; // Start with general analysis points
  
  // Add portfolio-specific insights if matches found
  if (relevantProjects.length > 0) {
    // Take up to 2 relevant projects
    const topProjects = relevantProjects.slice(0, 2);
    
    // Add portfolio insights for each relevant project
    topProjects.forEach(project => {
      if (portfolioInsights[project.id as keyof typeof portfolioInsights]) {
        results.push(portfolioInsights[project.id as keyof typeof portfolioInsights]);
      }
    });
  } else {
    // If no relevant projects found, add more general analysis points
    results = results.concat(analysisPoints.slice(3));
  }
  
  return results;
};

const ProjectAnalysis: React.FC = () => {
  const { language } = useLanguage();
  const [projectDescription, setProjectDescription] = useState('');
  const [analysisResults, setAnalysisResults] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [relatedProjects, setRelatedProjects] = useState<string[]>([]);
  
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
      
      // Identify related projects based on the description
      const descriptionLower = projectDescription.toLowerCase();
      const words = descriptionLower.split(/\s+/);
      
      const matchedProjects = portfolioProjects
        .filter(project => {
          const keywordMatches = project.keywords.filter(keyword => 
            words.some(word => keyword.includes(word) || word.includes(keyword))
          );
          return keywordMatches.length >= 2;
        })
        .map(project => project.id);
      
      setRelatedProjects(matchedProjects);
      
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

  // Example prompts for each language
  const examplePrompts = {
    en: [
      "I need to redesign an e-commerce website selling handmade crafts. The current site has high bounce rates and poor conversion. Target audience is 25-45 year old craft enthusiasts.",
      "We're building a mobile app for a healthcare provider that allows patients to schedule appointments, view test results and communicate with doctors. Main users will be patients of all ages."
    ],
    de: [
      "Ich muss eine E-Commerce-Website für handgefertigte Produkte neu gestalten. Die aktuelle Seite hat hohe Absprungraten und schlechte Konversion. Zielgruppe sind 25-45-jährige Kunsthandwerk-Enthusiasten.",
      "Wir entwickeln eine mobile App für einen Gesundheitsdienstleister, die es Patienten ermöglicht, Termine zu vereinbaren, Testergebnisse einzusehen und mit Ärzten zu kommunizieren. Hauptnutzer werden Patienten aller Altersgruppen sein."
    ],
    pl: [
      "Potrzebuję przeprojektować stronę e-commerce sprzedającą ręcznie robione rękodzieło. Obecna strona ma wysokie współczynniki odrzuceń i słabą konwersję. Grupa docelowa to entuzjaści rękodzieła w wieku 25-45 lat.",
      "Budujemy aplikację mobilną dla dostawcy usług medycznych, która umożliwia pacjentom umawianie wizyt, przeglądanie wyników badań i komunikację z lekarzami. Głównymi użytkownikami będą pacjenci w różnym wieku."
    ]
  };

  const exampleButtonText = {
    en: ["Example 1", "Example 2"],
    de: ["Beispiel 1", "Beispiel 2"],
    pl: ["Przykład 1", "Przykład 2"]
  };

  const loadExample = (index: number) => {
    const languageKey = language as keyof typeof examplePrompts;
    setProjectDescription(examplePrompts[languageKey][index]);
  };
  
  // Text for related projects section
  const relatedProjectsText = language === 'en'
    ? "Related portfolio projects:"
    : (language === 'de'
      ? "Verwandte Portfolio-Projekte:"
      : "Powiązane projekty z portfolio:");
    
  const projectNameMap: Record<string, Record<string, string>> = {
    en: {
      radio: "Telecommunication Configuration System",
      bank: "Banking Application Redesign",
      transplant: "Healthcare Data System",
      portal: "E-commerce Partner Portal",
      ecommerce: "B2B E-commerce Platform",
      management: "E-commerce Management System",
      mobile: "Healthcare Mobile App"
    },
    de: {
      radio: "Telekommunikations-Konfigurationssystem",
      bank: "Banking-Anwendung Neugestaltung",
      transplant: "Gesundheitsdatensystem",
      portal: "E-Commerce-Partnerportal",
      ecommerce: "B2B-E-Commerce-Plattform",
      management: "E-Commerce-Managementsystem",
      mobile: "Gesundheits-Mobilanwendung"
    },
    pl: {
      radio: "System konfiguracji telekomunikacyjnej",
      bank: "Przebudowa aplikacji bankowej",
      transplant: "System danych opieki zdrowotnej",
      portal: "Portal partnerski e-commerce",
      ecommerce: "Platforma e-commerce B2B",
      management: "System zarządzania e-commerce",
      mobile: "Aplikacja mobilna dla służby zdrowia"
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

  const examplesLabel = language === 'en'
    ? "Try an example:"
    : (language === 'de'
      ? "Versuchen Sie ein Beispiel:"
      : "Wypróbuj przykład:");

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
          
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-gray-600">{examplesLabel}</span>
            <div className="flex gap-2">
              {exampleButtonText[language as keyof typeof exampleButtonText].map((text, index) => (
                <Button 
                  key={index}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1"
                  onClick={() => loadExample(index)}
                  disabled={isAnalyzing}
                >
                  <LightbulbIcon className="h-4 w-4" />
                  {text}
                </Button>
              ))}
            </div>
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
            
            {relatedProjects.length > 0 && (
              <div className="mt-4 pt-4 border-t border-green-200">
                <h5 className="font-semibold text-green-700 mb-2">{relatedProjectsText}</h5>
                <ul className="list-disc pl-5">
                  {relatedProjects.map((projectId, index) => (
                    <li key={index} className="text-gray-700">
                      {projectNameMap[language as keyof typeof projectNameMap][projectId] || projectId}
                    </li>
                  ))}
                </ul>
              </div>
            )}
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
