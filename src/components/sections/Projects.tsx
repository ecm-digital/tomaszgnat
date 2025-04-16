
import { FaArrowRight } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Smartphone, ShoppingCart, Banknote, Heart, Phone, LayoutGrid } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProjectProps {
  title: string;
  description: string;
  client: string;
  roles: string[];
  results: string[];
  imageSrc: string;
  isReversed?: boolean;
  caseStudyUrl: string;
}

const FeaturedProject = ({ title, description, client, roles, results, imageSrc, isReversed = false, caseStudyUrl }: ProjectProps) => {
  const { t } = useLanguage();
  
  return (
    <div className="mb-24">
      <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} mb-12`}>
        <div className="md:w-1/2 md:px-8 mb-8 md:mb-0">
          <div className="bg-blue-50 p-1 rounded-lg">
            <img src={imageSrc} alt={title} className="rounded-lg w-full" />
          </div>
        </div>
        <div className="md:w-1/2">
          <h3 className="text-2xl font-semibold mb-4">{title}</h3>
          <p className="text-gray-700 mb-6">{description}</p>
          
          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-2">{t('projects.client')}</h4>
            <p className="text-gray-600">{client}</p>
          </div>
          
          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-2">{t('projects.role')}</h4>
            <div className="flex flex-wrap">
              {roles.map((role, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 rounded-full px-4 py-1 text-sm mr-2 mb-2">
                  {role}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-2">{t('projects.results')}</h4>
            <ul className="list-disc list-inside text-gray-600">
              {results.map((result, index) => (
                <li key={index}>{result}</li>
              ))}
            </ul>
          </div>
          
          <NavLink to={caseStudyUrl} className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition duration-300">
            {t('projects.viewCaseStudy')}
            <FaArrowRight className="ml-2" />
          </NavLink>
        </div>
      </div>
    </div>
  );
};

interface SmallProjectProps {
  title: string;
  description: string;
  imageSrc: string;
  caseStudyUrl: string;
  category: string;
}

const SmallProject = ({ title, description, imageSrc, caseStudyUrl }: SmallProjectProps) => {
  const { t } = useLanguage();
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden project-card transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
      <img src={imageSrc} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h4 className="font-semibold text-lg mb-2">{title}</h4>
        <p className="text-gray-600 mb-4">{description}</p>
        <NavLink to={caseStudyUrl} className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center">
          {t('projects.viewMore')}
          <FaArrowRight className="ml-2 w-4 h-4" />
        </NavLink>
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("wszystkie");
  const { t, language } = useLanguage();
  
  const getFilterValue = (pl: string) => {
    if (language === 'pl') return pl;
    if (language === 'en') {
      if (pl === "wszystkie") return "all";
      if (pl === "e-commerce") return "ecommerce";
      if (pl === "bankowość") return "banking";
      if (pl === "ochrona zdrowia") return "healthcare";
      if (pl === "mobilne") return "mobile";
      if (pl === "telekomunikacja") return "telecom";
    }
    if (language === 'de') {
      if (pl === "wszystkie") return "alle";
      if (pl === "e-commerce") return "ecommerce";
      if (pl === "bankowość") return "banking";
      if (pl === "ochrona zdrowia") return "gesundheitswesen";
      if (pl === "mobilne") return "mobile";
      if (pl === "telekomunikacja") return "telekommunikation";
    }
    return pl;
  };
  
  // Update the activeFilter based on language
  useEffect(() => {
    if (language === 'en') setActiveFilter("all");
    else if (language === 'de') setActiveFilter("alle");
    else setActiveFilter("wszystkie");
  }, [language]);
  
  const featuredProjects = [
    {
      title: t('projects.featured.radio.title'),
      description: t('projects.featured.radio.description'),
      client: t('projects.featured.radio.client'),
      roles: language === 'en'
        ? ["UX/UI Design", "User Research", "Prototyping", "Usability Testing"]
        : (language === 'de'
          ? ["UX/UI-Design", "Benutzerforschung", "Prototyping", "Usability-Tests"]
          : ["UX/UI Design", "Badania użytkowników", "Prototypowanie", "Testowanie użyteczności"]),
      results: language === 'en'
        ? [
            "Increased efficiency: Reduced time needed to configure radio devices",
            "Reduced errors: Streamlined workflows and clear indicators",
            "Modern aesthetics: Clean, visually appealing design with intuitive interface",
            "New feedback mechanisms: Added systems informing users of success or failure"
          ]
        : (language === 'de'
          ? [
              "Erhöhte Effizienz: Verkürzung der Zeit für die Konfiguration von Funkgeräten",
              "Reduzierte Fehler: Optimierte Arbeitsabläufe und klare Indikatoren",
              "Moderne Ästhetik: Sauberes, visuell ansprechendes Design mit intuitiver Benutzeroberfläche",
              "Neue Feedback-Mechanismen: Hinzugefügte Systeme, die Benutzer über Erfolg oder Misserfolg informieren"
            ]
          : [
              "Zwiększona efektywność: Skrócenie czasu potrzebnego na konfigurację urządzeń radiowych",
              "Zmniejszona liczba błędów: Usprawnione przepływy pracy i jasne wskaźniki",
              "Nowoczesna estetyka: Czysta, atrakcyjna wizualnie konstrukcja z intuicyjnym interfejsem",
              "Nowe mechanizmy sprzężenia zwrotnego: Dodane systemy informujące użytkowników o sukcesie lub niepowodzeniu"
            ]),
      imageSrc: "https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png",
      isReversed: false,
      caseStudyUrl: "/case-study"
    },
    {
      title: t('projects.featured.bank.title'),
      description: t('projects.featured.bank.description'),
      client: t('projects.featured.bank.client'),
      roles: language === 'en'
        ? ["UX/UI Redesign", "Design System", "Process Mapping", "Stakeholder Collaboration"]
        : (language === 'de'
          ? ["UX/UI-Neugestaltung", "Design-System", "Prozessabbildung", "Stakeholder-Zusammenarbeit"]
          : ["Redesign UX/UI", "Design System", "Mapowanie procesów", "Współpraca z interesariuszami"]),
      results: language === 'en'
        ? [
            "Consistent experience: Unified design ensures intuitive application use",
            "User-centered optimization: Features refined in collaboration with end users",
            "Positive reception: New designs met with excellent feedback during staff presentations",
            "Increased engagement: Consistent look and optimization increase employee satisfaction"
          ]
        : (language === 'de'
          ? [
              "Konsistente Erfahrung: Einheitliches Design sorgt für intuitive Anwendungsnutzung",
              "Nutzerorientierte Optimierung: Funktionen in Zusammenarbeit mit Endnutzern verfeinert",
              "Positive Resonanz: Neue Designs erhielten ausgezeichnetes Feedback bei Mitarbeiterpräsentationen",
              "Erhöhtes Engagement: Konsistentes Erscheinungsbild und Optimierung steigern die Mitarbeiterzufriedenheit"
            ]
          : [
              "Spójne doświadczenie: Ujednolicony design zapewnia intuicyjne korzystanie z aplikacji",
              "Optymalizacja zorientowana na użytkownika: Funkcje dopracowane we współpracy z użytkownikami końcowymi",
              "Pozytywny odbiór: Nowe projekty spotkały się z doskonałym feedbackiem podczas prezentacji dla pracowników",
              "Zwiększone zaangażowanie: Spójny wygląd i optymalizacja zwiększają satysfakcję pracowników"
            ]),
      imageSrc: "https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png",
      isReversed: true,
      caseStudyUrl: "/bank-app-case-study"
    },
    {
      title: t('projects.featured.transplant.title'),
      description: t('projects.featured.transplant.description'),
      client: t('projects.featured.transplant.client'),
      roles: language === 'en'
        ? ["UX/UI Design", "Domain Expert Collaboration", "Design System", "Digital Accessibility"]
        : (language === 'de'
          ? ["UX/UI-Design", "Zusammenarbeit mit Domänenexperten", "Design-System", "Digitale Zugänglichkeit"]
          : ["UX/UI Design", "Współpraca z ekspertami dziedzinowymi", "Design System", "Dostępność cyfrowa"]),
      results: language === 'en'
        ? [
            "Optimized user flows: Collaboration with domain experts streamlined application flows",
            "Increased UI consistency: Style guide and new UI component library ensured unified design",
            "Improved accessibility: Compliance with accessibility guidelines increased overall functionality",
            "Enhanced user experience: User feedback was integrated, creating a more intuitive interface"
          ]
        : (language === 'de'
          ? [
              "Optimierte Benutzerflüsse: Zusammenarbeit mit Domänenexperten optimierte Anwendungsflüsse",
              "Erhöhte UI-Konsistenz: Stilrichtlinien und neue UI-Komponentenbibliothek sorgten für einheitliches Design",
              "Verbesserte Zugänglichkeit: Einhaltung von Zugänglichkeitsrichtlinien erhöhte die Gesamtfunktionalität",
              "Verbesserte Benutzererfahrung: Benutzerfeedback wurde integriert und schuf eine intuitivere Benutzeroberfläche"
            ]
          : [
              "Zoptymalizowane przepływy użytkowników: Współpraca z ekspertami dziedzinowymi usprawniła przepływy w aplikacji",
              "Zwiększona spójność UI: Przewodnik stylu i nowa biblioteka komponentów UI zapewniły jednolity design",
              "Lepsza dostępność: Zgodność z wytycznymi dostępności zwiększyła ogólną funkcjonalność",
              "Usprawnione doświadczenie użytkownika: Feedback użytkowników został zintegrowany, tworząc bardziej intuicyjny interfejs"
            ]),
      imageSrc: "https://static.wixstatic.com/media/9522e3_a5925c31f9bb4a3ea962533aad777543~mv2.png",
      isReversed: false,
      caseStudyUrl: "/transplant-case-study"
    }
  ];

  const smallProjects = [
    {
      title: t('projects.small.portal.title'),
      description: t('projects.small.portal.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png",
      caseStudyUrl: "/partner-portal-case-study",
      category: "e-commerce"
    },
    {
      title: t('projects.small.ecommerce.title'),
      description: t('projects.small.ecommerce.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_19a9e75937a949eb874690852d4a7bb9~mv2.png",
      caseStudyUrl: "/ecommerce-b2b-case-study",
      category: "e-commerce"
    },
    {
      title: t('projects.small.management.title'),
      description: t('projects.small.management.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png",
      caseStudyUrl: "/ecommerce-management-case-study",
      category: "e-commerce"
    },
    {
      title: t('projects.small.banking.title'),
      description: t('projects.small.banking.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png",
      caseStudyUrl: "/banking-app-case-study",
      category: "bankowość"
    },
    {
      title: t('projects.small.monitoring.title'),
      description: t('projects.small.monitoring.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_a5925c31f9bb4a3ea962533aad777543~mv2.png",
      caseStudyUrl: "/healthcare-monitoring-case-study",
      category: "ochrona zdrowia"
    },
    {
      title: t('projects.small.mobile.title'),
      description: t('projects.small.mobile.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png",
      caseStudyUrl: "/logistics-app-case-study",
      category: "mobilne"
    },
    {
      title: t('projects.small.telecom.title'),
      description: t('projects.small.telecom.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png",
      caseStudyUrl: "/telecom-config-case-study",
      category: "telekomunikacja"
    }
  ];

  const filteredProjects = activeFilter === getFilterValue("wszystkie") 
    ? smallProjects 
    : smallProjects.filter(project => {
        const filter = getFilterValue(activeFilter);
        if (filter === "ecommerce" || filter === "e-commerce") return project.category === "e-commerce";
        if (filter === "banking" || filter === "bankowość") return project.category === "bankowość";
        if (filter === "healthcare" || filter === "ochrona zdrowia") return project.category === "ochrona zdrowia";
        if (filter === "mobile" || filter === "mobilne") return project.category === "mobilne";
        if (filter === "telecom" || filter === "telekomunikacja") return project.category === "telekomunikacja";
        return true;
      });

  return (
    <section id="projekty" className="section py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">{t('projects.title')}</h2>
        
        {featuredProjects.map((project, index) => (
          <FeaturedProject key={index} {...project} />
        ))}
        
        <div className="text-center mt-8">
          <h3 className="text-xl font-semibold mb-8">{t('projects.more')}</h3>
          
          <div className="mb-10">
            <ToggleGroup type="single" value={activeFilter} onValueChange={(value) => value && setActiveFilter(value)} className="justify-center">
              <ToggleGroupItem value={getFilterValue("wszystkie")} aria-label="Show all projects" className="flex items-center gap-2">
                <LayoutGrid className="h-4 w-4" />
                <span>{t('projects.filter.all')}</span>
              </ToggleGroupItem>
              <ToggleGroupItem value={getFilterValue("e-commerce")} aria-label="Show e-commerce projects" className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                <span>{t('projects.filter.ecommerce')}</span>
              </ToggleGroupItem>
              <ToggleGroupItem value={getFilterValue("bankowość")} aria-label="Show banking projects" className="flex items-center gap-2">
                <Banknote className="h-4 w-4" />
                <span>{t('projects.filter.banking')}</span>
              </ToggleGroupItem>
              <ToggleGroupItem value={getFilterValue("ochrona zdrowia")} aria-label="Show healthcare projects" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                <span>{t('projects.filter.healthcare')}</span>
              </ToggleGroupItem>
              <ToggleGroupItem value={getFilterValue("mobilne")} aria-label="Show mobile projects" className="flex items-center gap-2">
                <Smartphone className="h-4 w-4" />
                <span>{t('projects.filter.mobile')}</span>
              </ToggleGroupItem>
              <ToggleGroupItem value={getFilterValue("telekomunikacja")} aria-label="Show telecom projects" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>{t('projects.filter.telecom')}</span>
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <SmallProject key={index} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
