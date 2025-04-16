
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

// Comprehensive project analysis structure
interface DetailedAnalysis {
  title: string;
  keyNeeds: string[];
  targetAudience: string;
  recommendedServices: string[];
  collaborationStages: string[];
  timeAndComplexity: {
    complexity: string;
    time: string;
  };
  potentialRisks: string[];
  relatedProjects: string[];
  conclusion: string;
}

// Mock API function for project analysis with portfolio integration
const analyzeProject = async (projectDescription: string, language: string): Promise<DetailedAnalysis | string[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Check if the project description contains clothing or fashion e-commerce keywords
  const isClothingEcommerce = /ubrania|odzież|moda|fashion|clothing|apparel|kleidung|mode|e-commerce|sklep/i.test(projectDescription);
  
  if (isClothingEcommerce) {
    // Return detailed analysis for clothing e-commerce based on language
    if (language === 'pl') {
      return {
        title: "Analiza Projektu E-commerce Aplikacji dla Sklepu Odzieżowego",
        keyNeeds: [
          "Nowoczesny i intuicyjny interfejs: Kluczowe jest stworzenie atrakcyjnego wizualnie i łatwego w obsłudze interfejsu użytkownika, który przyciągnie i zatrzyma użytkowników.",
          "System płatności online: Bezpieczna i płynna integracja płatności online.",
          "System zarządzania zamówieniami: Niezawodny system do śledzenia i zarządzania zamówieniami.",
          "Panel administracyjny: Intuicyjny panel do zarządzania produktami, zamówieniami i rekomendacjami.",
          "Personalizowane rekomendacje: Algorytmy do analizy zachowań użytkowników i proponowania spersonalizowanych produktów."
        ],
        targetAudience: "Osoby w wieku 18-35 lat, zainteresowane modą i zakupami online, zazwyczaj poszukują nowoczesnych i dynamicznych platform zakupowych. To grupa, która ceni sobie wygodę, szybkość zakupów i personalizację oferty.",
        recommendedServices: [
          "UX/UI Design: Projektowanie nowoczesnego, atrakcyjnego interfejsu użytkownika, dostosowanego do specyfiki branży modowej.",
          "Identyfikacja wizualna: Stworzenie spójnej i rozpoznawalnej identyfikacji wizualnej, która wyróżni sklep na tle konkurencji.",
          "Prototypowanie i testy użyteczności: Tworzenie prototypów aplikacji i przeprowadzanie testów z użytkownikami, by zapewnić intuicyjność i łatwość użytkowania.",
          "Strategia produktowa: Opracowanie strategii rozwoju produktu, uwzględniając personalizowane rekomendacje."
        ],
        collaborationStages: [
          "Etap 1: Discovery i Strategia: Warsztaty w celu zrozumienia wizji klienta i ustalenia strategii produktowej.",
          "Etap 2: Projektowanie UX/UI i Identyfikacja Wizualna: Tworzenie interfejsu oraz spójnej identyfikacji wizualnej.",
          "Etap 3: Prototypowanie i Testowanie: Budowa prototypów i przeprowadzanie testów użyteczności.",
          "Etap 4: Implementacja i Wdrożenie: Wdrożenie systemów płatności, zarządzania zamówieniami i panelu administracyjnego.",
          "Etap 5: Optymalizacja i Personalizacja: Rozwój algorytmów rekomendacji i optymalizacja na podstawie danych użytkowników."
        ],
        timeAndComplexity: {
          complexity: "Średnia do wysokiej, ze względu na potrzebę integracji wielu systemów i rozwoju personalizowanych funkcji.",
          time: "Około 6-9 miesięcy, w zależności od złożoności funkcji personalizacji i integracji systemów."
        },
        potentialRisks: [
          "Bezpieczeństwo płatności: Wybór bezpiecznych metod płatności i regularne audyty bezpieczeństwa.",
          "Personalizacja danych: Ochrona danych użytkowników i zgodność z regulacjami prawnymi.",
          "Skalowalność systemu: Zapewnienie, że system jest skalowalny i może obsłużyć wzrost liczby użytkowników."
        ],
        relatedProjects: [
          "Platforma e-commerce: Tomasz pracował nad sklepem internetowym z zaawansowanymi funkcjami, które mogą posłużyć jako inspiracja i podstawa do budowy nowej aplikacji.",
          "Aplikacja inwestycyjna: Doświadczenie w tworzeniu spersonalizowanych interfejsów użytkownika i algorytmów rekomendacji."
        ],
        conclusion: "Tomasz Gnat, dzięki swojemu doświadczeniu w projektowaniu dla branży e-commerce, jest idealnym partnerem do realizacji tego projektu, zapewniając nowoczesne i funkcjonalne rozwiązania, które przyciągną Twoją grupę docelową."
      };
    } else if (language === 'de') {
      return {
        title: "Projektanalyse für E-Commerce-Anwendung eines Bekleidungsgeschäfts",
        keyNeeds: [
          "Moderne und intuitive Benutzeroberfläche: Es ist wichtig, eine visuell ansprechende und benutzerfreundliche Schnittstelle zu erstellen, die Benutzer anzieht und bindet.",
          "Online-Zahlungssystem: Sichere und reibungslose Integration von Online-Zahlungen.",
          "Bestellverwaltungssystem: Zuverlässiges System zur Verfolgung und Verwaltung von Bestellungen.",
          "Admin-Panel: Intuitives Panel zur Verwaltung von Produkten, Bestellungen und Empfehlungen.",
          "Personalisierte Empfehlungen: Algorithmen zur Analyse des Benutzerverhaltens und zum Vorschlagen personalisierter Produkte."
        ],
        targetAudience: "Menschen im Alter von 18-35 Jahren, die an Mode und Online-Shopping interessiert sind, suchen in der Regel nach modernen und dynamischen Einkaufsplattformen. Dies ist eine Gruppe, die Komfort, Einkaufsgeschwindigkeit und personalisierte Angebote schätzt.",
        recommendedServices: [
          "UX/UI-Design: Gestaltung einer modernen, attraktiven Benutzeroberfläche, die auf die Besonderheiten der Modebranche zugeschnitten ist.",
          "Visuelle Identität: Schaffung einer kohärenten und erkennbaren visuellen Identität, die den Shop von der Konkurrenz abhebt.",
          "Prototyping und Usability-Tests: Erstellung von Anwendungsprototypen und Durchführung von Benutzertests, um Intuitivität und Benutzerfreundlichkeit zu gewährleisten.",
          "Produktstrategie: Entwicklung einer Produktentwicklungsstrategie unter Berücksichtigung personalisierter Empfehlungen."
        ],
        collaborationStages: [
          "Phase 1: Discovery und Strategie: Workshops zum Verständnis der Kundenvision und zur Festlegung der Produktstrategie.",
          "Phase 2: UX/UI-Design und visuelle Identität: Erstellung der Schnittstelle und einer kohärenten visuellen Identität.",
          "Phase 3: Prototyping und Tests: Erstellung von Prototypen und Durchführung von Benutzerfreundlichkeitstests.",
          "Phase 4: Implementierung und Bereitstellung: Implementierung von Zahlungssystemen, Bestellverwaltung und Admin-Panel.",
          "Phase 5: Optimierung und Personalisierung: Entwicklung von Empfehlungsalgorithmen und Optimierung auf der Grundlage von Benutzerdaten."
        ],
        timeAndComplexity: {
          complexity: "Mittel bis hoch, aufgrund des Bedarfs an Integration mehrerer Systeme und Entwicklung personalisierter Funktionen.",
          time: "Etwa 6-9 Monate, abhängig von der Komplexität der Personalisierungsfunktionen und Systemintegrationen."
        },
        potentialRisks: [
          "Zahlungssicherheit: Auswahl sicherer Zahlungsmethoden und regelmäßige Sicherheitsaudits.",
          "Datenpersonalisierung: Schutz der Benutzerdaten und Einhaltung gesetzlicher Vorschriften.",
          "Systemskalierbarkeit: Sicherstellen, dass das System skalierbar ist und mit der steigenden Anzahl von Benutzern umgehen kann."
        ],
        relatedProjects: [
          "E-Commerce-Plattform: Tomasz hat an einem Online-Shop mit fortschrittlichen Funktionen gearbeitet, der als Inspiration und Grundlage für den Aufbau einer neuen Anwendung dienen kann.",
          "Investment-Anwendung: Erfahrung in der Erstellung personalisierter Benutzeroberflächen und Empfehlungsalgorithmen."
        ],
        conclusion: "Tomasz Gnat ist dank seiner Erfahrung im Design für die E-Commerce-Branche der ideale Partner für dieses Projekt und bietet moderne und funktionale Lösungen, die Ihre Zielgruppe ansprechen werden."
      };
    } else {
      return {
        title: "Project Analysis for E-commerce Clothing Store Application",
        keyNeeds: [
          "Modern and intuitive interface: It's crucial to create a visually attractive and easy-to-use user interface that will attract and retain users.",
          "Online payment system: Secure and smooth integration of online payments.",
          "Order management system: Reliable system for tracking and managing orders.",
          "Admin panel: Intuitive panel for managing products, orders, and recommendations.",
          "Personalized recommendations: Algorithms to analyze user behavior and suggest personalized products."
        ],
        targetAudience: "People aged 18-35 interested in fashion and online shopping, typically looking for modern and dynamic shopping platforms. This is a group that values convenience, shopping speed, and personalized offers.",
        recommendedServices: [
          "UX/UI Design: Designing a modern, attractive user interface tailored to the specifics of the fashion industry.",
          "Visual identity: Creating a coherent and recognizable visual identity that will distinguish the store from competition.",
          "Prototyping and usability testing: Creating application prototypes and conducting user tests to ensure intuitiveness and ease of use.",
          "Product strategy: Developing a product development strategy, taking into account personalized recommendations."
        ],
        collaborationStages: [
          "Stage 1: Discovery and Strategy: Workshops to understand the client's vision and establish product strategy.",
          "Stage 2: UX/UI Design and Visual Identity: Creating the interface and coherent visual identity.",
          "Stage 3: Prototyping and Testing: Building prototypes and conducting usability tests.",
          "Stage 4: Implementation and Deployment: Implementing payment systems, order management, and admin panel.",
          "Stage 5: Optimization and Personalization: Developing recommendation algorithms and optimizing based on user data."
        ],
        timeAndComplexity: {
          complexity: "Medium to high, due to the need for integration of multiple systems and development of personalized features.",
          time: "About 6-9 months, depending on the complexity of personalization features and system integrations."
        },
        potentialRisks: [
          "Payment security: Selection of secure payment methods and regular security audits.",
          "Data personalization: Protection of user data and compliance with legal regulations.",
          "System scalability: Ensuring that the system is scalable and can handle an increasing number of users."
        ],
        relatedProjects: [
          "E-commerce platform: Tomasz worked on an online store with advanced features that can serve as inspiration and foundation for building a new application.",
          "Investment application: Experience in creating personalized user interfaces and recommendation algorithms."
        ],
        conclusion: "Tomasz Gnat, thanks to his experience in designing for the e-commerce industry, is the ideal partner for this project, providing modern and functional solutions that will attract your target audience."
      };
    }
  }
  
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
  const [detailedAnalysis, setDetailedAnalysis] = useState<DetailedAnalysis | null>(null);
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
      
      if (Array.isArray(results)) {
        setAnalysisResults(results);
        setDetailedAnalysis(null);
        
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
      } else {
        // If we received a detailed analysis object
        setDetailedAnalysis(results);
        setAnalysisResults([]);
        setRelatedProjects([]);
      }
      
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
      "We're building a clothing e-commerce application with personalized recommendations, secure payment system, and an intuitive admin panel for managing products and orders."
    ],
    de: [
      "Ich muss eine E-Commerce-Website für handgefertigte Produkte neu gestalten. Die aktuelle Seite hat hohe Absprungraten und schlechte Konversion. Zielgruppe sind 25-45-jährige Kunsthandwerk-Enthusiasten.",
      "Wir entwickeln eine E-Commerce-Anwendung für Kleidung mit personalisierten Empfehlungen, einem sicheren Zahlungssystem und einem intuitiven Admin-Panel zur Verwaltung von Produkten und Bestellungen."
    ],
    pl: [
      "Potrzebuję przeprojektować stronę e-commerce sprzedającą ręcznie robione rękodzieło. Obecna strona ma wysokie współczynniki odrzuceń i słabą konwersję. Grupa docelowa to entuzjaści rękodzieła w wieku 25-45 lat.",
      "Budujemy aplikację e-commerce dla sklepu odzieżowego z personalizowanymi rekomendacjami, bezpiecznym systemem płatności i intuicyjnym panelem administratora do zarządzania produktami i zamówieniami."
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

  // Section titles for detailed analysis
  const sectionTitles = {
    en: {
      keyNeeds: "Key Needs and Challenges",
      targetAudience: "Target Audience Analysis",
      recommendedServices: "Recommended Services",
      collaborationStages: "Suggested Collaboration Stages",
      timeAndComplexity: "Estimated Timeframe and Project Complexity",
      potentialRisks: "Potential Risks and Mitigation",
      relatedProjects: "Related Projects from Portfolio",
      conclusion: "Conclusion"
    },
    de: {
      keyNeeds: "Schlüsselbedürfnisse und Herausforderungen",
      targetAudience: "Zielgruppenanalyse",
      recommendedServices: "Empfohlene Dienstleistungen",
      collaborationStages: "Vorgeschlagene Zusammenarbeitsphasen",
      timeAndComplexity: "Geschätzter Zeitrahmen und Projektkomplexität",
      potentialRisks: "Potenzielle Risiken und Minderung",
      relatedProjects: "Ähnliche Projekte aus dem Portfolio",
      conclusion: "Fazit"
    },
    pl: {
      keyNeeds: "Kluczowe potrzeby i wyzwania",
      targetAudience: "Analiza grupy docelowej",
      recommendedServices: "Rekomendowane usługi",
      collaborationStages: "Sugerowane etapy współpracy",
      timeAndComplexity: "Szacowany zakres czasowy i złożoność projektu",
      potentialRisks: "Potencjalne ryzyka i jak ich uniknąć",
      relatedProjects: "Podobne projekty z portfolio",
      conclusion: "Podsumowanie"
    }
  };

  // Helpers for time and complexity in detailed analysis
  const complexityLabel = language === 'en' 
    ? "Complexity" 
    : (language === 'de' 
      ? "Komplexität" 
      : "Złożoność");
  
  const timeLabel = language === 'en'
    ? "Estimated time"
    : (language === 'de'
      ? "Geschätzte Zeit"
      : "Szacowany czas");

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
        
        {detailedAnalysis && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h3 className="font-bold text-lg text-green-800 mb-4">{detailedAnalysis.title}</h3>
            
            <div className="space-y-6">
              {/* Key Needs and Challenges */}
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {sectionTitles[language as keyof typeof sectionTitles].keyNeeds}
                </h4>
                <ul className="list-disc pl-5 space-y-2">
                  {detailedAnalysis.keyNeeds.map((need, index) => (
                    <li key={index} className="text-gray-700">{need}</li>
                  ))}
                </ul>
              </div>
              
              {/* Target Audience */}
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {sectionTitles[language as keyof typeof sectionTitles].targetAudience}
                </h4>
                <p className="text-gray-700 pl-5">{detailedAnalysis.targetAudience}</p>
              </div>
              
              {/* Recommended Services */}
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {sectionTitles[language as keyof typeof sectionTitles].recommendedServices}
                </h4>
                <ul className="list-disc pl-5 space-y-2">
                  {detailedAnalysis.recommendedServices.map((service, index) => (
                    <li key={index} className="text-gray-700">{service}</li>
                  ))}
                </ul>
              </div>
              
              {/* Collaboration Stages */}
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {sectionTitles[language as keyof typeof sectionTitles].collaborationStages}
                </h4>
                <ul className="list-disc pl-5 space-y-2">
                  {detailedAnalysis.collaborationStages.map((stage, index) => (
                    <li key={index} className="text-gray-700">{stage}</li>
                  ))}
                </ul>
              </div>
              
              {/* Time and Complexity */}
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {sectionTitles[language as keyof typeof sectionTitles].timeAndComplexity}
                </h4>
                <div className="pl-5 space-y-2">
                  <p className="text-gray-700"><strong>{complexityLabel}:</strong> {detailedAnalysis.timeAndComplexity.complexity}</p>
                  <p className="text-gray-700"><strong>{timeLabel}:</strong> {detailedAnalysis.timeAndComplexity.time}</p>
                </div>
              </div>
              
              {/* Potential Risks */}
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {sectionTitles[language as keyof typeof sectionTitles].potentialRisks}
                </h4>
                <ul className="list-disc pl-5 space-y-2">
                  {detailedAnalysis.potentialRisks.map((risk, index) => (
                    <li key={index} className="text-gray-700">{risk}</li>
                  ))}
                </ul>
              </div>
              
              {/* Related Projects */}
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {sectionTitles[language as keyof typeof sectionTitles].relatedProjects}
                </h4>
                <ul className="list-disc pl-5 space-y-2">
                  {detailedAnalysis.relatedProjects.map((project, index) => (
                    <li key={index} className="text-gray-700">{project}</li>
                  ))}
                </ul>
              </div>
              
              {/* Conclusion */}
              <div>
                <h4 className="font-semibold text-green-700 mb-2">
                  {sectionTitles[language as keyof typeof sectionTitles].conclusion}
                </h4>
                <p className="text-gray-700 pl-5">{detailedAnalysis.conclusion}</p>
              </div>
            </div>
          </div>
        )}
        
        {analysisResults.length > 0 && !detailedAnalysis && (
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
