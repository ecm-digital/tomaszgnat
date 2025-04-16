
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
  introduction: string;
  keyNeeds: {
    title: string;
    items: Array<{
      name: string;
      description: string;
    }>;
  };
  targetAudience: {
    title: string;
    segments: string[];
  };
  recommendedServices: {
    title: string;
    services: Array<{
      name: string;
      description: string;
    }>;
  };
  collaborationStages: {
    title: string;
    stages: Array<{
      number: number;
      name: string;
      description: string;
    }>;
  };
  timeAndComplexity: {
    title: string;
    complexity: string;
    time: string;
  };
  potentialRisks: {
    title: string;
    risks: Array<{
      risk: string;
      mitigation: string;
    }>;
  };
  relatedProjects: {
    title: string;
    projects: Array<{
      name: string;
      relevance: string;
    }>;
  };
  conclusion: string;
}

// Mock API function for project analysis with structured format
const analyzeProject = async (projectDescription: string, language: string): Promise<DetailedAnalysis> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const isEducationalApp = /edukac|education|learn|school|szkoła|bildung|lernen|schule/i.test(projectDescription);
  const isHealthcareApp = /zdrowie|health|medic|zdrowotna|gesundheit|medizin/i.test(projectDescription);
  const isEcommerceApp = /sklep|commerce|shop|handel|verkauf/i.test(projectDescription);
  const isCommunityApp = /community|społeczność|gemeinschaft|forum|social/i.test(projectDescription);
  const isAutismApp = /autism|autyzm|autismus/i.test(projectDescription);
  
  // Base on content types, prioritize domains
  let domain = 'other';
  if (isAutismApp) domain = 'autism';
  else if (isHealthcareApp) domain = 'healthcare';
  else if (isEducationalApp) domain = 'education';
  else if (isEcommerceApp) domain = 'ecommerce';
  else if (isCommunityApp) domain = 'community';
  
  // Translations for introduction
  const introductionText = {
    en: `Thank you for sharing your project. ${domain === 'autism' ? 'An application for parents of children with autism is an extremely important initiative that can bring many benefits to both parents and their children.' : 'This project has significant potential to address important needs and create value for users.'}`,
    de: `Vielen Dank für die Vorstellung Ihres Projekts. ${domain === 'autism' ? 'Eine Anwendung für Eltern von Kindern mit Autismus ist eine äußerst wichtige Initiative, die sowohl den Eltern als auch ihren Kindern viele Vorteile bringen kann.' : 'Dieses Projekt hat ein erhebliches Potenzial, wichtige Bedürfnisse zu erfüllen und einen Mehrwert für die Nutzer zu schaffen.'}`,
    pl: `Dziękuję za podzielenie się projektem. ${domain === 'autism' ? 'Aplikacja dla rodziców dzieci z autyzmem to niezwykle ważna inicjatywa, która może przynieść wiele korzyści zarówno rodzicom, jak i ich dzieciom.' : 'Ten projekt ma znaczący potencjał, aby zaspokoić ważne potrzeby i stworzyć wartość dla użytkowników.'}`
  };
  
  // Section titles based on language
  const titles = {
    en: {
      keyNeeds: "Identification of Key Needs and Challenges",
      targetAudience: "Target Audience Analysis",
      recommendedServices: "Recommended Services from Tomasz's Offer",
      collaborationStages: "Suggested Collaboration Stages",
      timeAndComplexity: "Estimated Timeframe and Project Complexity",
      potentialRisks: "Potential Risks and How to Avoid Them",
      relatedProjects: "Similar Projects from Tomasz's Portfolio"
    },
    de: {
      keyNeeds: "Identifizierung der wichtigsten Bedürfnisse und Herausforderungen",
      targetAudience: "Zielgruppenanalyse",
      recommendedServices: "Empfohlene Dienstleistungen aus Tomaszs Angebot",
      collaborationStages: "Vorgeschlagene Zusammenarbeitsphasen",
      timeAndComplexity: "Geschätzter Zeitrahmen und Projektkomplexität",
      potentialRisks: "Potenzielle Risiken und wie man sie vermeidet",
      relatedProjects: "Ähnliche Projekte aus Tomaszs Portfolio"
    },
    pl: {
      keyNeeds: "Identyfikacja kluczowych potrzeb i wyzwań",
      targetAudience: "Analiza grupy docelowej",
      recommendedServices: "Rekomendowane usługi z oferty Tomasza",
      collaborationStages: "Sugerowane etapy współpracy",
      timeAndComplexity: "Szacowany zakres czasowy i złożoność projektu",
      potentialRisks: "Potencjalne ryzyka i jak ich uniknąć",
      relatedProjects: "Podobne projekty z portfolio Tomasza"
    }
  };
  
  // Generate content based on domain and language
  let analysis: DetailedAnalysis;
  
  // Common conclusion
  const conclusionText = {
    en: "If you have additional questions or need more details, I'm happy to help!",
    de: "Wenn Sie zusätzliche Fragen haben oder weitere Details benötigen, helfe ich Ihnen gerne!",
    pl: "Jeśli masz dodatkowe pytania lub potrzebujesz więcej szczegółów, chętnie pomogę!"
  };
  
  // Domain specific analysis generation
  if (domain === 'autism') {
    // For autism-related apps
    analysis = {
      introduction: introductionText[language as keyof typeof introductionText],
      keyNeeds: {
        title: titles[language as keyof typeof titles].keyNeeds,
        items: language === 'en' ? [
          {
            name: "Information support",
            description: "Parents may need access to trusted and up-to-date information about autism, therapeutic strategies, or practical tips for daily living."
          },
          {
            name: "Community and emotional support",
            description: "Creating a platform that allows parents to share experiences, advice, and emotional support."
          },
          {
            name: "Progress monitoring",
            description: "Ability to track a child's progress in therapy or education."
          },
          {
            name: "Personalization",
            description: "The application should offer personalized advice and resources tailored to each child's specific needs."
          }
        ] : language === 'de' ? [
          {
            name: "Informationsunterstützung",
            description: "Eltern benötigen möglicherweise Zugang zu vertrauenswürdigen und aktuellen Informationen über Autismus, therapeutische Strategien oder praktische Tipps für das tägliche Leben."
          },
          {
            name: "Gemeinschaft und emotionale Unterstützung",
            description: "Schaffung einer Plattform, die es Eltern ermöglicht, Erfahrungen, Ratschläge und emotionale Unterstützung auszutauschen."
          },
          {
            name: "Fortschrittsüberwachung",
            description: "Möglichkeit, den Fortschritt eines Kindes in Therapie oder Bildung zu verfolgen."
          },
          {
            name: "Personalisierung",
            description: "Die Anwendung sollte personalisierte Beratung und Ressourcen anbieten, die auf die spezifischen Bedürfnisse jedes Kindes zugeschnitten sind."
          }
        ] : [
          {
            name: "Wsparcie informacyjne",
            description: "Rodzice mogą potrzebować dostępu do zaufanych i aktualnych informacji na temat autyzmu, strategii terapeutycznych, czy praktycznych wskazówek dotyczących codziennego życia."
          },
          {
            name: "Społeczność i wsparcie emocjonalne",
            description: "Tworzenie platformy umożliwiającej rodzicom wymianę doświadczeń, porad i emocjonalne wsparcie."
          },
          {
            name: "Monitorowanie postępów",
            description: "Możliwość śledzenia postępów dziecka w terapii czy edukacji."
          },
          {
            name: "Personalizacja",
            description: "Aplikacja powinna oferować spersonalizowane porady i zasoby dostosowane do specyficznych potrzeb każdego dziecka."
          }
        ]
      },
      targetAudience: {
        title: titles[language as keyof typeof titles].targetAudience,
        segments: language === 'en' ? [
          "Parents of children with autism: The main users of the application, seeking support, information, and tools to better understand and support their children.",
          "Specialists and therapists: May use the application to better communicate with parents and collaborate in caring for children."
        ] : language === 'de' ? [
          "Eltern von Kindern mit Autismus: Die Hauptnutzer der Anwendung, die Unterstützung, Informationen und Werkzeuge suchen, um ihre Kinder besser zu verstehen und zu unterstützen.",
          "Spezialisten und Therapeuten: Können die Anwendung nutzen, um besser mit Eltern zu kommunizieren und bei der Betreuung von Kindern zusammenzuarbeiten."
        ] : [
          "Rodzice dzieci z autyzmem: Główni użytkownicy aplikacji, szukający wsparcia, informacji i narzędzi do lepszego zrozumienia i wspierania swoich dzieci.",
          "Specjaliści i terapeuci: Mogą korzystać z aplikacji, aby lepiej komunikować się z rodzicami i współpracować w zakresie opieki nad dziećmi."
        ]
      },
      recommendedServices: {
        title: titles[language as keyof typeof titles].recommendedServices,
        services: language === 'en' ? [
          {
            name: "UX/UI Design",
            description: "Intuitive and user-friendly interface design will be crucial to facilitate parents' use of the application."
          },
          {
            name: "Prototyping and usability testing",
            description: "It is important to test prototypes with real users to ensure the application meets their needs."
          },
          {
            name: "User research",
            description: "Understanding the specific needs of parents of children with autism through surveys and interviews."
          },
          {
            name: "Product strategy",
            description: "Help define a long-term strategy for application development to meet changing user needs."
          }
        ] : language === 'de' ? [
          {
            name: "UX/UI-Design",
            description: "Intuitives und benutzerfreundliches Schnittstellendesign wird entscheidend sein, um Eltern die Nutzung der Anwendung zu erleichtern."
          },
          {
            name: "Prototyping und Usability-Tests",
            description: "Es ist wichtig, Prototypen mit echten Benutzern zu testen, um sicherzustellen, dass die Anwendung ihren Bedürfnissen entspricht."
          },
          {
            name: "Benutzerforschung",
            description: "Verstehen der spezifischen Bedürfnisse von Eltern von Kindern mit Autismus durch Umfragen und Interviews."
          },
          {
            name: "Produktstrategie",
            description: "Hilfe bei der Definition einer langfristigen Strategie für die Anwendungsentwicklung, um den sich ändernden Benutzerbedürfnissen gerecht zu werden."
          }
        ] : [
          {
            name: "UX/UI Design",
            description: "Kluczowe znaczenie będzie miało intuicyjne i przyjazne dla użytkownika projektowanie interfejsu, które ułatwi rodzicom korzystanie z aplikacji."
          },
          {
            name: "Prototypowanie i testy użyteczności",
            description: "Ważne jest, aby przetestować prototypy z rzeczywistymi użytkownikami, aby upewnić się, że aplikacja spełnia ich potrzeby."
          },
          {
            name: "Badania użytkowników",
            description: "Zrozumienie specyficznych potrzeb rodziców dzieci z autyzmem poprzez badania ankietowe i wywiady."
          },
          {
            name: "Strategia produktowa",
            description: "Pomoc w określeniu długofalowej strategii rozwoju aplikacji, aby sprostać zmieniającym się potrzebom użytkowników."
          }
        ]
      },
      collaborationStages: {
        title: titles[language as keyof typeof titles].collaborationStages,
        stages: language === 'en' ? [
          {
            number: 1,
            name: "Initial consultations and needs analysis",
            description: "Understanding the main goals and challenges of the project."
          },
          {
            number: 2,
            name: "User research",
            description: "Conducting research to accurately understand the needs of the target group."
          },
          {
            number: 3,
            name: "Creating prototypes and testing",
            description: "Developing and testing application prototypes."
          },
          {
            number: 4,
            name: "Design and development",
            description: "Finalizing the design and starting work on the application."
          },
          {
            number: 5,
            name: "Usability testing",
            description: "Regular testing of the application to ensure optimal functionality."
          },
          {
            number: 6,
            name: "Implementation and support",
            description: "Assistance with application implementation and post-launch support."
          }
        ] : language === 'de' ? [
          {
            number: 1,
            name: "Erste Beratungen und Bedarfsanalyse",
            description: "Verstehen der Hauptziele und Herausforderungen des Projekts."
          },
          {
            number: 2,
            name: "Benutzerforschung",
            description: "Durchführung von Forschung, um die Bedürfnisse der Zielgruppe genau zu verstehen."
          },
          {
            number: 3,
            name: "Erstellen von Prototypen und Tests",
            description: "Entwicklung und Tests von Anwendungsprototypen."
          },
          {
            number: 4,
            name: "Design und Entwicklung",
            description: "Finalisierung des Designs und Beginn der Arbeit an der Anwendung."
          },
          {
            number: 5,
            name: "Usability-Tests",
            description: "Regelmäßige Tests der Anwendung, um eine optimale Funktionalität zu gewährleisten."
          },
          {
            number: 6,
            name: "Implementierung und Unterstützung",
            description: "Unterstützung bei der Anwendungsimplementierung und Unterstützung nach dem Start."
          }
        ] : [
          {
            number: 1,
            name: "Konsultacje wstępne i analiza potrzeb",
            description: "Zrozumienie głównych celów i wyzwań projektu."
          },
          {
            number: 2,
            name: "Badania użytkowników",
            description: "Przeprowadzenie badań, aby dokładnie poznać potrzeby docelowej grupy."
          },
          {
            number: 3,
            name: "Tworzenie prototypów i testowanie",
            description: "Opracowanie i testowanie prototypów aplikacji."
          },
          {
            number: 4,
            name: "Projektowanie i rozwój",
            description: "Finalizacja projektu i rozpoczęcie prac nad aplikacją."
          },
          {
            number: 5,
            name: "Testy użyteczności",
            description: "Regularne testowanie aplikacji, aby zapewnić jej optymalną funkcjonalność."
          },
          {
            number: 6,
            name: "Wdrożenie i wsparcie",
            description: "Pomoc przy wdrożeniu aplikacji i wsparcie po uruchomieniu."
          }
        ]
      },
      timeAndComplexity: {
        title: titles[language as keyof typeof titles].timeAndComplexity,
        complexity: language === 'en' 
          ? "Medium to high, due to the need for personalization and integration of various functions." 
          : language === 'de' 
            ? "Mittel bis hoch, aufgrund der Notwendigkeit der Personalisierung und Integration verschiedener Funktionen."
            : "Średnia do wysokiej, ze względu na konieczność personalizacji i integracji różnych funkcji.",
        time: language === 'en'
          ? "About 6-12 months, depending on the scope of functionality and user research results."
          : language === 'de'
            ? "Etwa 6-12 Monate, abhängig vom Funktionsumfang und den Ergebnissen der Benutzerforschung."
            : "Około 6-12 miesięcy, w zależności od zakresu funkcjonalności i wyników badań użytkowników."
      },
      potentialRisks: {
        title: titles[language as keyof typeof titles].potentialRisks,
        risks: language === 'en' ? [
          {
            risk: "Misunderstanding user needs",
            mitigation: "Conducting detailed research and tests with users to avoid this risk."
          },
          {
            risk: "Problems with function integration",
            mitigation: "Conducting thorough technical tests and coordination with the development team."
          }
        ] : language === 'de' ? [
          {
            risk: "Missverständnis der Benutzerbedürfnisse",
            mitigation: "Durchführung detaillierter Forschung und Tests mit Benutzern, um dieses Risiko zu vermeiden."
          },
          {
            risk: "Probleme mit der Funktionsintegration",
            mitigation: "Durchführung gründlicher technischer Tests und Koordination mit dem Entwicklungsteam."
          }
        ] : [
          {
            risk: "Niezrozumienie potrzeb użytkowników",
            mitigation: "Przeprowadzanie szczegółowych badań i testów z użytkownikami, aby uniknąć tego ryzyka."
          },
          {
            risk: "Problemy z integracją funkcji",
            mitigation: "Przeprowadzenie dokładnych testów technicznych i koordynacja z zespołem deweloperskim."
          }
        ]
      },
      relatedProjects: {
        title: titles[language as keyof typeof titles].relatedProjects,
        projects: language === 'en' ? [
          {
            name: "Healthcare Application",
            relevance: "A health tracking tool that could be an inspiration in terms of functionality and usability."
          },
          {
            name: "Social Portal",
            relevance: "A platform connecting users, which could be helpful in creating a community for parents."
          }
        ] : language === 'de' ? [
          {
            name: "Gesundheitsanwendung",
            relevance: "Ein Gesundheits-Tracking-Tool, das in Bezug auf Funktionalität und Benutzerfreundlichkeit eine Inspiration sein könnte."
          },
          {
            name: "Soziales Portal",
            relevance: "Eine Plattform, die Benutzer verbindet, die bei der Schaffung einer Gemeinschaft für Eltern hilfreich sein könnte."
          }
        ] : [
          {
            name: "Aplikacja zdrowotna",
            relevance: "Narzędzie do śledzenia zdrowia, które mogłoby być inspiracją pod względem funkcjonalności i użyteczności."
          },
          {
            name: "Portal społecznościowy",
            relevance: "Platforma łącząca użytkowników, co mogłoby być pomocne przy tworzeniu społeczności dla rodziców."
          }
        ]
      },
      conclusion: conclusionText[language as keyof typeof conclusionText]
    };
  } else {
    // Default analysis for other domains
    analysis = {
      introduction: introductionText[language as keyof typeof introductionText],
      keyNeeds: {
        title: titles[language as keyof typeof titles].keyNeeds,
        items: language === 'en' ? [
          {
            name: "User-centered approach",
            description: "The project requires a user-centered design approach to ensure it meets the real needs of the users."
          },
          {
            name: "Intuitive interface",
            description: "An easy-to-use interface is crucial for user adoption and satisfaction."
          },
          {
            name: "Content organization",
            description: "Well-structured information architecture to help users find what they need quickly."
          },
          {
            name: "Responsive design",
            description: "The application should work seamlessly across different devices and screen sizes."
          }
        ] : language === 'de' ? [
          {
            name: "Benutzerzentrierter Ansatz",
            description: "Das Projekt erfordert einen benutzerzentrierten Designansatz, um sicherzustellen, dass es die tatsächlichen Bedürfnisse der Benutzer erfüllt."
          },
          {
            name: "Intuitive Schnittstelle",
            description: "Eine benutzerfreundliche Schnittstelle ist entscheidend für die Benutzerakzeptanz und -zufriedenheit."
          },
          {
            name: "Inhaltsorganisation",
            description: "Gut strukturierte Informationsarchitektur, um Benutzern zu helfen, schnell zu finden, was sie brauchen."
          },
          {
            name: "Responsives Design",
            description: "Die Anwendung sollte auf verschiedenen Geräten und Bildschirmgrößen nahtlos funktionieren."
          }
        ] : [
          {
            name: "Podejście zorientowane na użytkownika",
            description: "Projekt wymaga podejścia projektowego zorientowanego na użytkownika, aby zapewnić, że spełnia rzeczywiste potrzeby użytkowników."
          },
          {
            name: "Intuicyjny interfejs",
            description: "Łatwy w użyciu interfejs jest kluczowy dla adopcji i satysfakcji użytkowników."
          },
          {
            name: "Organizacja treści",
            description: "Dobrze ustrukturyzowana architektura informacji, aby pomóc użytkownikom szybko znaleźć to, czego potrzebują."
          },
          {
            name: "Responsywny design",
            description: "Aplikacja powinna działać płynnie na różnych urządzeniach i rozmiarach ekranów."
          }
        ]
      },
      targetAudience: {
        title: titles[language as keyof typeof titles].targetAudience,
        segments: language === 'en' ? [
          "Primary users: Those who will use the application directly and regularly.",
          "Secondary users: Stakeholders who may interact with the system less frequently but are important for its success."
        ] : language === 'de' ? [
          "Primäre Benutzer: Diejenigen, die die Anwendung direkt und regelmäßig nutzen werden.",
          "Sekundäre Benutzer: Interessengruppen, die möglicherweise weniger häufig mit dem System interagieren, aber für seinen Erfolg wichtig sind."
        ] : [
          "Użytkownicy podstawowi: Osoby, które będą bezpośrednio i regularnie korzystać z aplikacji.",
          "Użytkownicy drugorzędni: Interesariusze, którzy mogą rzadziej korzystać z systemu, ale są ważni dla jego sukcesu."
        ]
      },
      recommendedServices: {
        title: titles[language as keyof typeof titles].recommendedServices,
        services: language === 'en' ? [
          {
            name: "UX Research",
            description: "Understand user needs and behaviors through interviews, surveys, and usability testing."
          },
          {
            name: "UX/UI Design",
            description: "Create intuitive and engaging user interfaces that align with user expectations."
          },
          {
            name: "Prototyping",
            description: "Develop interactive prototypes to test concepts before full development."
          },
          {
            name: "Design System Development",
            description: "Create a consistent design language for the application to ensure visual coherence."
          }
        ] : language === 'de' ? [
          {
            name: "UX-Forschung",
            description: "Verstehen Sie die Bedürfnisse und Verhaltensweisen der Benutzer durch Interviews, Umfragen und Usability-Tests."
          },
          {
            name: "UX/UI-Design",
            description: "Erstellen Sie intuitive und ansprechende Benutzeroberflächen, die mit den Erwartungen der Benutzer übereinstimmen."
          },
          {
            name: "Prototyping",
            description: "Entwickeln Sie interaktive Prototypen, um Konzepte vor der vollständigen Entwicklung zu testen."
          },
          {
            name: "Designsystem-Entwicklung",
            description: "Erstellen Sie eine konsistente Designsprache für die Anwendung, um visuelle Kohärenz zu gewährleisten."
          }
        ] : [
          {
            name: "Badania UX",
            description: "Zrozumienie potrzeb i zachowań użytkowników poprzez wywiady, ankiety i testy użyteczności."
          },
          {
            name: "Projektowanie UX/UI",
            description: "Tworzenie intuicyjnych i angażujących interfejsów użytkownika, które są zgodne z oczekiwaniami użytkowników."
          },
          {
            name: "Prototypowanie",
            description: "Rozwijanie interaktywnych prototypów w celu testowania koncepcji przed pełnym rozwojem."
          },
          {
            name: "Rozwój systemu projektowego",
            description: "Tworzenie spójnego języka projektowego dla aplikacji w celu zapewnienia wizualnej spójności."
          }
        ]
      },
      collaborationStages: {
        title: titles[language as keyof typeof titles].collaborationStages,
        stages: language === 'en' ? [
          {
            number: 1,
            name: "Discovery",
            description: "Understand the project goals, target audience, and business requirements."
          },
          {
            number: 2,
            name: "Research",
            description: "Conduct user research to identify needs, pain points, and opportunities."
          },
          {
            number: 3,
            name: "Ideation and Conceptualization",
            description: "Generate ideas and concepts based on research findings."
          },
          {
            number: 4,
            name: "Design and Prototyping",
            description: "Create user interfaces and interactive prototypes."
          },
          {
            number: 5,
            name: "Testing and Iteration",
            description: "Test designs with users and iterate based on feedback."
          },
          {
            number: 6,
            name: "Implementation Support",
            description: "Collaborate with developers during implementation to ensure design quality."
          }
        ] : language === 'de' ? [
          {
            number: 1,
            name: "Entdeckung",
            description: "Verstehen Sie die Projektziele, die Zielgruppe und die geschäftlichen Anforderungen."
          },
          {
            number: 2,
            name: "Forschung",
            description: "Führen Sie Benutzerforschung durch, um Bedürfnisse, Schmerzpunkte und Möglichkeiten zu identifizieren."
          },
          {
            number: 3,
            name: "Ideenfindung und Konzeptualisierung",
            description: "Generieren Sie Ideen und Konzepte basierend auf Forschungsergebnissen."
          },
          {
            number: 4,
            name: "Design und Prototyping",
            description: "Erstellen Sie Benutzeroberflächen und interaktive Prototypen."
          },
          {
            number: 5,
            name: "Testen und Iteration",
            description: "Testen Sie Designs mit Benutzern und iterieren Sie basierend auf Feedback."
          },
          {
            number: 6,
            name: "Implementierungsunterstützung",
            description: "Arbeiten Sie während der Implementierung mit Entwicklern zusammen, um die Designqualität sicherzustellen."
          }
        ] : [
          {
            number: 1,
            name: "Odkrywanie",
            description: "Zrozumienie celów projektu, grupy docelowej i wymagań biznesowych."
          },
          {
            number: 2,
            name: "Badania",
            description: "Przeprowadzanie badań użytkowników w celu identyfikacji potrzeb, punktów bólowych i możliwości."
          },
          {
            number: 3,
            name: "Generowanie pomysłów i konceptualizacja",
            description: "Generowanie pomysłów i koncepcji na podstawie wyników badań."
          },
          {
            number: 4,
            name: "Projektowanie i prototypowanie",
            description: "Tworzenie interfejsów użytkownika i interaktywnych prototypów."
          },
          {
            number: 5,
            name: "Testowanie i iteracja",
            description: "Testowanie projektów z użytkownikami i iteracja na podstawie opinii."
          },
          {
            number: 6,
            name: "Wsparcie wdrożeniowe",
            description: "Współpraca z deweloperami podczas wdrażania w celu zapewnienia jakości projektu."
          }
        ]
      },
      timeAndComplexity: {
        title: titles[language as keyof typeof titles].timeAndComplexity,
        complexity: language === 'en' 
          ? "Medium, based on the described features and scope." 
          : language === 'de' 
            ? "Mittel, basierend auf den beschriebenen Funktionen und dem Umfang."
            : "Średnia, w oparciu o opisane funkcje i zakres.",
        time: language === 'en'
          ? "Approximately 4-6 months for the complete design process, depending on the scope and feedback cycles."
          : language === 'de'
            ? "Ungefähr 4-6 Monate für den vollständigen Designprozess, abhängig vom Umfang und den Feedback-Zyklen."
            : "Około 4-6 miesięcy na kompletny proces projektowy, w zależności od zakresu i cykli informacji zwrotnej."
      },
      potentialRisks: {
        title: titles[language as keyof typeof titles].potentialRisks,
        risks: language === 'en' ? [
          {
            risk: "Scope creep",
            mitigation: "Clear definition of project scope and regular check-ins to manage expectations."
          },
          {
            risk: "User adoption challenges",
            mitigation: "Early and continuous user testing to ensure the design meets user needs."
          },
          {
            risk: "Technical constraints",
            mitigation: "Close collaboration with the development team to understand limitations early."
          }
        ] : language === 'de' ? [
          {
            risk: "Anforderungsausweitung",
            mitigation: "Klare Definition des Projektumfangs und regelmäßige Check-ins, um Erwartungen zu managen."
          },
          {
            risk: "Herausforderungen bei der Benutzerakzeptanz",
            mitigation: "Frühes und kontinuierliches Benutzertesten, um sicherzustellen, dass das Design die Bedürfnisse der Benutzer erfüllt."
          },
          {
            risk: "Technische Einschränkungen",
            mitigation: "Enge Zusammenarbeit mit dem Entwicklungsteam, um Einschränkungen frühzeitig zu verstehen."
          }
        ] : [
          {
            risk: "Pełzanie zakresu",
            mitigation: "Jasna definicja zakresu projektu i regularne kontrole w celu zarządzania oczekiwaniami."
          },
          {
            risk: "Wyzwania związane z adaptacją użytkowników",
            mitigation: "Wczesne i ciągłe testy z użytkownikami, aby upewnić się, że projekt spełnia potrzeby użytkowników."
          },
          {
            risk: "Ograniczenia techniczne",
            mitigation: "Ścisła współpraca z zespołem programistów w celu wczesnego zrozumienia ograniczeń."
          }
        ]
      },
      relatedProjects: {
        title: titles[language as keyof typeof titles].relatedProjects,
        projects: language === 'en' ? [
          {
            name: domain === 'healthcare' ? "Healthcare Data System" : "Bank Application Redesign",
            relevance: "Similar interface complexity and user-centered approach."
          },
          {
            name: domain === 'ecommerce' ? "E-commerce Platform" : "Partner Portal Project",
            relevance: "Comparable user experience challenges and information architecture solutions."
          }
        ] : language === 'de' ? [
          {
            name: domain === 'healthcare' ? "Gesundheitsdatensystem" : "Banking-Anwendung Neugestaltung",
            relevance: "Ähnliche Schnittstellenkomplexität und benutzerzentrierter Ansatz."
          },
          {
            name: domain === 'ecommerce' ? "E-Commerce-Plattform" : "Partnerportal-Projekt",
            relevance: "Vergleichbare Herausforderungen in der Benutzererfahrung und Lösungen für die Informationsarchitektur."
          }
        ] : [
          {
            name: domain === 'healthcare' ? "System danych opieki zdrowotnej" : "Przebudowa aplikacji bankowej",
            relevance: "Podobna złożoność interfejsu i podejście zorientowane na użytkownika."
          },
          {
            name: domain === 'ecommerce' ? "Platforma e-commerce" : "Projekt portalu partnerskiego",
            relevance: "Porównywalne wyzwania doświadczenia użytkownika i rozwiązania architektury informacji."
          }
        ]
      },
      conclusion: conclusionText[language as keyof typeof conclusionText]
    };
  }
  
  return analysis;
};

// Format helpers for rendering the detailed analysis
const formatSectionTitle = (title: string) => (
  <h3 className="font-bold text-lg text-green-800 mb-3">
    {title}
  </h3>
);

const ProjectAnalysis: React.FC = () => {
  const { language } = useLanguage();
  const [projectDescription, setProjectDescription] = useState('');
  const [analysis, setAnalysis] = useState<DetailedAnalysis | null>(null);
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
      setAnalysis(results);
      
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
      "We're developing an application for parents of children with autism that will provide resources, community support, and tools to track their child's progress."
    ],
    de: [
      "Ich muss eine E-Commerce-Website für handgefertigte Produkte neu gestalten. Die aktuelle Seite hat hohe Absprungraten und schlechte Konversion. Zielgruppe sind 25-45-jährige Kunsthandwerk-Enthusiasten.",
      "Wir entwickeln eine Anwendung für Eltern von Kindern mit Autismus, die Ressourcen, Gemeinschaftsunterstützung und Werkzeuge zur Verfolgung der Fortschritte ihres Kindes bietet."
    ],
    pl: [
      "Potrzebuję przeprojektować stronę e-commerce sprzedającą ręcznie robione rękodzieło. Obecna strona ma wysokie współczynniki odrzuceń i słabą konwersję. Grupa docelowa to entuzjaści rękodzieła w wieku 25-45 lat.",
      "Rozwijamy aplikację dla rodziców dzieci z autyzmem, która zapewni zasoby, wsparcie społeczności i narzędzia do śledzenia postępów ich dziecka."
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
        
        {analysis && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <p className="text-gray-700 mb-6">{analysis.introduction}</p>
            
            {/* Key Needs and Challenges */}
            <div className="mb-6">
              {formatSectionTitle(analysis.keyNeeds.title)}
              <ul className="list-disc pl-5 space-y-2">
                {analysis.keyNeeds.items.map((item, index) => (
                  <li key={index} className="text-gray-700">
                    <strong>{item.name}:</strong> {item.description}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Target Audience */}
            <div className="mb-6">
              {formatSectionTitle(analysis.targetAudience.title)}
              <ul className="list-disc pl-5 space-y-2">
                {analysis.targetAudience.segments.map((segment, index) => (
                  <li key={index} className="text-gray-700">{segment}</li>
                ))}
              </ul>
            </div>
            
            {/* Recommended Services */}
            <div className="mb-6">
              {formatSectionTitle(analysis.recommendedServices.title)}
              <ul className="list-disc pl-5 space-y-2">
                {analysis.recommendedServices.services.map((service, index) => (
                  <li key={index} className="text-gray-700">
                    <strong>{service.name}:</strong> {service.description}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Collaboration Stages */}
            <div className="mb-6">
              {formatSectionTitle(analysis.collaborationStages.title)}
              <ul className="list-decimal pl-5 space-y-2">
                {analysis.collaborationStages.stages.map((stage, index) => (
                  <li key={index} className="text-gray-700">
                    <strong>{stage.name}:</strong> {stage.description}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Time and Complexity */}
            <div className="mb-6">
              {formatSectionTitle(analysis.timeAndComplexity.title)}
              <ul className="list-disc pl-5 space-y-2">
                <li className="text-gray-700">
                  <strong>{language === 'en' ? 'Complexity' : (language === 'de' ? 'Komplexität' : 'Złożoność')}:</strong> {analysis.timeAndComplexity.complexity}
                </li>
                <li className="text-gray-700">
                  <strong>{language === 'en' ? 'Estimated time' : (language === 'de' ? 'Geschätzte Zeit' : 'Szacowany czas')}:</strong> {analysis.timeAndComplexity.time}
                </li>
              </ul>
            </div>
            
            {/* Potential Risks */}
            <div className="mb-6">
              {formatSectionTitle(analysis.potentialRisks.title)}
              <ul className="list-disc pl-5 space-y-2">
                {analysis.potentialRisks.risks.map((riskItem, index) => (
                  <li key={index} className="text-gray-700">
                    <strong>{riskItem.risk}:</strong> {riskItem.mitigation}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Related Projects */}
            <div className="mb-6">
              {formatSectionTitle(analysis.relatedProjects.title)}
              <ul className="list-disc pl-5 space-y-2">
                {analysis.relatedProjects.projects.map((project, index) => (
                  <li key={index} className="text-gray-700">
                    <strong>{project.name}:</strong> {project.relevance}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Conclusion */}
            <p className="text-gray-700 mt-4">{analysis.conclusion}</p>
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

