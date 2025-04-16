
import React, { useState, useEffect } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Button } from '@/components/ui/button';
import { 
  Smartphone, ShoppingCart, Banknote, Heart, Phone, LayoutGrid, 
  Gauge, Zap, CheckCircle, Clock, BarChart2, Users, ChevronLeft, ChevronRight, 
  TabletSmartphone, Printer, Briefcase, Brain, Pill, Glasses, Home, Globe, Dumbbell,
  ArrowLeft, ArrowRight, MoveRight
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';

interface ProjectProps {
  title: string;
  description: string;
  client: string;
  roles: string[];
  results: string[];
  resultIcons: React.ReactNode[];
  imageSrc: string;
  isReversed?: boolean;
  caseStudyUrl: string;
}

const FeaturedProject = ({ title, description, client, roles, results, resultIcons, imageSrc, isReversed = false, caseStudyUrl }: ProjectProps) => {
  const { t } = useLanguage();
  
  return (
    <div className="mb-20">
      <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} mb-12 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300`}>
        <div className="md:w-1/2 md:px-0 mb-0">
          <div className="bg-blue-50 p-1 rounded-none">
            <img src={imageSrc} alt={title} className="w-full h-full object-cover aspect-video" />
          </div>
        </div>
        <div className="md:w-1/2 p-8 bg-white">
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
            <ul className="list-none space-y-2 text-gray-600">
              {results.map((result, index) => (
                <li key={index} className="flex items-start">
                  <div className="text-blue-600 mr-3 mt-1 flex-shrink-0">
                    {resultIcons[index] || <CheckCircle className="w-5 h-5" />}
                  </div>
                  {result}
                </li>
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
  return (
    <Card className="h-full overflow-hidden project-card transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="aspect-video overflow-hidden bg-blue-50">
        <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
      </div>
      <CardContent className="p-6">
        <h4 className="font-semibold text-lg mb-2">{title}</h4>
        <p className="text-gray-600 mb-4">{description}</p>
      </CardContent>
    </Card>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("wszystkie");
  const { t, language } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;
  
  const getFilterValue = (pl: string) => {
    if (language === 'pl') return pl;
    if (language === 'en') {
      if (pl === "wszystkie") return "all";
      if (pl === "e-commerce") return "ecommerce";
      if (pl === "bankowość") return "banking";
      if (pl === "ochrona zdrowia") return "healthcare";
      if (pl === "mobilne") return "mobile";
      if (pl === "telekomunikacja") return "telecom";
      if (pl === "osobiste") return "personal";
    }
    if (language === 'de') {
      if (pl === "wszystkie") return "alle";
      if (pl === "e-commerce") return "ecommerce";
      if (pl === "bankowość") return "banking";
      if (pl === "ochrona zdrowia") return "gesundheitswesen";
      if (pl === "mobilne") return "mobile";
      if (pl === "telekomunikacja") return "telekommunikation";
      if (pl === "osobiste") return "persönlich";
    }
    return pl;
  };
  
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
            "Increased efficiency: Reduced configuration time by 40%",
            "Error reduction: Decreased configuration errors by 65%",
            "Enhanced user experience: 92% user satisfaction rating",
            "Streamlined workflows: Intuitive step-by-step configuration guide"
          ]
        : (language === 'de'
          ? [
              "Gesteigerte Effizienz: Konfigurationszeit um 40% reduziert",
              "Fehlerreduzierung: Konfigurationsfehler um 65% verringert",
              "Verbesserte Benutzererfahrung: 92% Benutzerzufriedenheit",
              "Optimierte Arbeitsabläufe: Intuicyjne Schritt-für-Schritt-Konfigurationsanleitung"
            ]
          : [
              "Zwiększona efektywność: Skrócenie czasu konfiguracji o 40%",
              "Redukcja błędów: Zmniejszenie liczby błędów konfiguracji o 65%",
              "Lepsza jakość użytkowania: 92% satysfakcja użytkowników",
              "Usprawnione procesy: Intuicyjny przewodnik konfiguracji krok po kroku"
            ]),
      resultIcons: [<Clock className="w-5 h-5" />, <CheckCircle className="w-5 h-5" />, <Users className="w-5 h-5" />, <Zap className="w-5 h-5" />],
      imageSrc: "https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png",
      isReversed: false,
      caseStudyUrl: "/radio-case-study"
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
            "Unified experience: Consistent design system across all applications",
            "Improved efficiency: 35% reduction in transaction completion time",
            "Higher engagement: 28% increase in feature adoption by employees",
            "User satisfaction: 95% positive feedback from banking staff"
          ]
        : (language === 'de'
          ? [
              "Einheitliche Erfahrung: Konsistentes Designsystem für alle Anwendungen",
              "Verbesserte Effizienz: 35% Reduzierung der Transaktionsabschlusszeit",
              "Höheres Engagement: 28% Steigerung der Funktionsnutzung durch Mitarbeiter",
              "Benutzerzufriedenheit: 95% positives Feedback vom Bankpersonal"
            ]
          : [
              "Spójne doświadczenie: Jednolity system projektowy dla wszystkich aplikacji",
              "Zwiększona wydajność: 35% redukcja czasu realizacji transakcji",
              "Wyższe zaangażowanie: 28% wzrost adopcji funkcji przez pracowników",
              "Zadowolenie użytkowników: 95% pozytywnych opinii od personelu bankowego"
            ]),
      resultIcons: [<LayoutGrid className="w-5 h-5" />, <Clock className="w-5 h-5" />, <BarChart2 className="w-5 h-5" />, <Users className="w-5 h-5" />],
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
            "Enhanced workflow: 42% reduction in process completion time",
            "Better accessibility: Full WCAG 2.1 AA compliance achieved",
            "Improved data clarity: 53% fewer data interpretation errors",
            "Cross-team collaboration: Streamlined communication between specialists"
          ]
        : (language === 'de'
          ? [
              "Verbesserter Arbeitsablauf: 42% Reduzierung der Prozessabschlusszeit",
              "Bessere Zugänglichkeit: Vollständige WCAG 2.1 AA-Konformität erreicht",
              "Verbesserte Datenklarheit: 53% weniger Dateninterpretationsfehler",
              "Teamübergreifende Zusammenarbeit: Optimierte Kommunikation zwischen Spezialisten"
            ]
          : [
              "Usprawnienie procesów: 42% redukcja czasu realizacji procesów",
              "Lepsza dostępność: Pełna zgodność z WCAG 2.1 AA",
              "Poprawa czytelności danych: 53% mniej b��ędów interpretacji danych",
              "Współpraca międzyzespołowa: Usprawniona komunikacja między specjalistami"
            ]),
      resultIcons: [<Zap className="w-5 h-5" />, <CheckCircle className="w-5 h-5" />, <Gauge className="w-5 h-5" />, <Users className="w-5 h-5" />],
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
      title: t('projects.small.mobileapp.title'),
      description: t('projects.small.mobileapp.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png",
      caseStudyUrl: "/mobile-code-of-conduct-case-study",
      category: "mobilne"
    },
    {
      title: t('projects.small.pos.title'),
      description: t('projects.small.pos.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png",
      caseStudyUrl: "/pos-system-case-study",
      category: "e-commerce"
    },
    {
      title: t('projects.featured.transplant.title'),
      description: t('projects.featured.transplant.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_a5925c31f9bb4a3ea962533aad777543~mv2.png",
      caseStudyUrl: "/transplant-case-study",
      category: "ochrona zdrowia"
    },
    {
      title: t('projects.small.autism.title'),
      description: t('projects.small.autism.description'),
      imageSrc: "https://images.unsplash.com/photo-1488751045188-3c55bbf9a3fa?q=80&w=2070",
      caseStudyUrl: "/autism-app-case-study",
      category: "osobiste"
    },
    {
      title: t('projects.small.supplements.title'),
      description: t('projects.small.supplements.description'),
      imageSrc: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070",
      caseStudyUrl: "/supplements-app-case-study",
      category: "osobiste"
    },
    {
      title: t('projects.small.smartglasses.title'),
      description: t('projects.small.smartglasses.description'),
      imageSrc: "https://images.unsplash.com/photo-1527264935190-1401c51b5bbc?q=80&w=2070",
      caseStudyUrl: "/smartglasses-store-case-study",
      category: "osobiste"
    },
    {
      title: t('projects.small.realestate.title'),
      description: t('projects.small.realestate.description'),
      imageSrc: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073",
      caseStudyUrl: "/realestate-website-case-study",
      category: "osobiste"
    },
    {
      title: t('projects.small.digital.title'),
      description: t('projects.small.digital.description'),
      imageSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070",
      caseStudyUrl: "/digital-agency-website-case-study",
      category: "osobiste"
    },
    {
      title: t('projects.small.workout.title'),
      description: t('projects.small.workout.description'),
      imageSrc: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070",
      caseStudyUrl: "/workout-app-case-study",
      category: "osobiste"
    },
    {
      title: t('projects.featured.bank.title'),
      description: t('projects.featured.bank.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png",
      caseStudyUrl: "/bank-app-case-study",
      category: "bankowość"
    },
    {
      title: t('projects.featured.radio.title'),
      description: t('projects.featured.radio.description'),
      imageSrc: "https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png",
      caseStudyUrl: "/radio-case-study",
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
        if (filter === "telekomunikacja" || filter === "telekomunikacja") return project.category === "telekomunikacja";
        if (filter === "personal" || filter === "osobiste" || filter === "persönlich") return project.category === "osobiste";
        return true;
      });

  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * projectsPerPage,
    currentPage * projectsPerPage
  );
  
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <section id="projekty" className="section py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {t('projects.title')}
        </h2>
        
        <div className="bg-white rounded-xl p-10 shadow-sm mb-16">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={index} {...project} />
          ))}
          
          <div className="flex justify-center mt-10">
            <Button variant="outline-primary" size="lg" asChild className="font-medium">
              <NavLink to="/case-study" className="flex items-center gap-2">
                {t('projects.viewMore')}
                <MoveRight />
              </NavLink>
            </Button>
          </div>
        </div>
        
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">{t('projects.more')}</h3>
          
          <div className="mb-10">
            <ToggleGroup type="single" value={activeFilter} onValueChange={(value) => { 
              if (value) {
                setActiveFilter(value);
                setCurrentPage(1);
              }
            }} className="justify-center flex-wrap">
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
              <ToggleGroupItem value={getFilterValue("osobiste")} aria-label="Show personal projects" className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                <span>{t('projects.filter.personal') || "Personal projects"}</span>
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          
          {filteredProjects.length > 0 ? (
            <>
              <Carousel
                opts={{ 
                  align: "start",
                  loop: true
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-2 md:-ml-4">
                  {paginatedProjects.map((project, index) => (
                    <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                      <SmallProject {...project} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="flex justify-center mt-8 gap-4">
                  <CarouselPrevious className="static translate-y-0 h-10 w-10" />
                  <CarouselNext className="static translate-y-0 h-10 w-10" />
                </div>
              </Carousel>
              
              {totalPages > 1 && (
                <div className="mt-10">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={handlePrevPage} 
                          className={currentPage === 1 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                        />
                      </PaginationItem>
                      
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <PaginationItem key={i}>
                          <PaginationLink 
                            isActive={currentPage === i + 1}
                            onClick={() => setCurrentPage(i + 1)}
                          >
                            {i + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      
                      <PaginationItem>
                        <PaginationNext 
                          onClick={handleNextPage}
                          className={currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
              
              <div className="flex justify-center mt-12">
                <Button variant="outline-primary" size="lg" asChild className="font-medium">
                  <NavLink to="/case-study" className="flex items-center gap-2">
                    {t('projects.viewMore')}
                    <MoveRight />
                  </NavLink>
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-10 text-gray-500">
              {t('projects.noResults')}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
