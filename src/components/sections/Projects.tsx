
import { FaArrowRight } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Smartphone, ShoppingCart, Banknote, Heart, Phone, LayoutGrid } from 'lucide-react';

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

const FeaturedProject = ({ title, description, client, roles, results, imageSrc, isReversed = false, caseStudyUrl }: ProjectProps) => (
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
          <h4 className="font-semibold text-gray-800 mb-2">Klient:</h4>
          <p className="text-gray-600">{client}</p>
        </div>
        
        <div className="mb-6">
          <h4 className="font-semibold text-gray-800 mb-2">Moja rola:</h4>
          <div className="flex flex-wrap">
            {roles.map((role, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 rounded-full px-4 py-1 text-sm mr-2 mb-2">
                {role}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mb-6">
          <h4 className="font-semibold text-gray-800 mb-2">Kluczowe rezultaty:</h4>
          <ul className="list-disc list-inside text-gray-600">
            {results.map((result, index) => (
              <li key={index}>{result}</li>
            ))}
          </ul>
        </div>
        
        <NavLink to={caseStudyUrl} className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition duration-300">
          Zobacz pełne case study
          <FaArrowRight className="ml-2" />
        </NavLink>
      </div>
    </div>
  </div>
);

interface SmallProjectProps {
  title: string;
  description: string;
  imageSrc: string;
  caseStudyUrl: string;
  category: string;
}

const SmallProject = ({ title, description, imageSrc, caseStudyUrl }: SmallProjectProps) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden project-card transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
    <img src={imageSrc} alt={title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h4 className="font-semibold text-lg mb-2">{title}</h4>
      <p className="text-gray-600 mb-4">{description}</p>
      <NavLink to={caseStudyUrl} className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center">
        Zobacz więcej
        <FaArrowRight className="ml-2 w-4 h-4" />
      </NavLink>
    </div>
  </div>
);

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("wszystkie");
  
  const featuredProjects = [
    {
      title: "System konfiguracji urządzeń radiowych",
      description: "Zaprojektowanie intuicyjnego interfejsu użytkownika dla systemu konfiguracji urządzeń radiowych dla firmy telekomunikacyjnej, który znacznie usprawnia proces i zmniejsza liczbę błędów.",
      client: "Firma rozwiązań telekomunikacyjnych",
      roles: ["UX/UI Design", "Badania użytkowników", "Prototypowanie", "Testowanie użyteczności"],
      results: [
        "Zwiększona efektywność: Skrócenie czasu potrzebnego na konfigurację urządzeń radiowych",
        "Zmniejszona liczba błędów: Usprawnione przepływy pracy i jasne wskaźniki",
        "Nowoczesna estetyka: Czysta, atrakcyjna wizualnie konstrukcja z intuicyjnym interfejsem",
        "Nowe mechanizmy sprzężenia zwrotnego: Dodane systemy informujące użytkowników o sukcesie lub niepowodzeniu"
      ],
      imageSrc: "https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png",
      isReversed: false,
      caseStudyUrl: "/case-study"
    },
    {
      title: "Aplikacja dla pracowników banku",
      description: "Przeprojektowanie aplikacji wewnętrznej dla pracowników islandzkiego banku, skupiające się na poprawie użyteczności, spójności wizualnej i efektywności procesów.",
      client: "Islandzki bank",
      roles: ["Redesign UX/UI", "Design System", "Mapowanie procesów", "Współpraca z interesariuszami"],
      results: [
        "Spójne doświadczenie: Ujednolicony design zapewnia intuicyjne korzystanie z aplikacji",
        "Optymalizacja zorientowana na użytkownika: Funkcje dopracowane we współpracy z użytkownikami końcowymi",
        "Pozytywny odbiór: Nowe projekty spotkały się z doskonałym feedbackiem podczas prezentacji dla pracowników",
        "Zwiększone zaangażowanie: Spójny wygląd i optymalizacja zwiększają satysfakcję pracowników"
      ],
      imageSrc: "https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png",
      isReversed: true,
      caseStudyUrl: "/bank-app-case-study"
    },
    {
      title: "System zarządzania transplantacjami",
      description: "Projektowanie złożonego systemu do zarządzania procesami transplantacji dla instytucji opieki zdrowotnej, z uwzględnieniem specyficznych potrzeb medycznych i wysokich standardów użyteczności.",
      client: "Publiczna instytucja opieki zdrowotnej",
      roles: ["UX/UI Design", "Współpraca z ekspertami dziedzinowymi", "Design System", "Dostępność cyfrowa"],
      results: [
        "Zoptymalizowane przepływy użytkowników: Współpraca z ekspertami dziedzinowymi usprawniła przepływy w aplikacji",
        "Zwiększona spójność UI: Przewodnik stylu i nowa biblioteka komponentów UI zapewniły jednolity design",
        "Lepsza dostępność: Zgodność z wytycznymi dostępności zwiększyła ogólną funkcjonalność",
        "Usprawnione doświadczenie użytkownika: Feedback użytkowników został zintegrowany, tworząc bardziej intuicyjny interfejs"
      ],
      imageSrc: "https://static.wixstatic.com/media/9522e3_a5925c31f9bb4a3ea962533aad777543~mv2.png",
      isReversed: false,
      caseStudyUrl: "/transplant-case-study"
    }
  ];

  const smallProjects = [
    {
      title: "Portal dla partnerów firmy",
      description: "Redesign portalu dla partnerów firmy z branży retail, skupiający się na poprawie doświadczenia użytkownika i uproszczeniu procesów biznesowych.",
      imageSrc: "https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png",
      caseStudyUrl: "/partner-portal-case-study",
      category: "e-commerce"
    },
    {
      title: "E-commerce B2B",
      description: "Projektowanie platformy e-commerce B2B dla firmy z branży elektrotechnicznej, ze szczególnym uwzględnieniem złożonych procesów zamawiania i relacji B2B.",
      imageSrc: "https://static.wixstatic.com/media/9522e3_19a9e75937a949eb874690852d4a7bb9~mv2.png",
      caseStudyUrl: "/ecommerce-b2b-case-study",
      category: "e-commerce"
    },
    {
      title: "System zarządzania e-commerce",
      description: "Projektowanie systemu backoffice do zarządzania platformą e-commerce, z naciskiem na efektywność operacyjną i intuicyjny interfejs dla pracowników.",
      imageSrc: "https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png",
      caseStudyUrl: "/ecommerce-management-case-study",
      category: "e-commerce"
    },
    {
      title: "Aplikacja bankowa dla klientów indywidualnych",
      description: "Projekt interfejsu aplikacji bankowej z nowoczesnymi funkcjami zarządzania finansami osobistymi i intuicyjną nawigacją.",
      imageSrc: "https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png",
      caseStudyUrl: "/banking-app-case-study",
      category: "bankowość"
    },
    {
      title: "System monitorowania zdrowia pacjentów",
      description: "Projektowanie platformy do monitorowania parametrów zdrowotnych pacjentów z przewlekłymi chorobami, z naciskiem na dostępność i łatwość użycia.",
      imageSrc: "https://static.wixstatic.com/media/9522e3_a5925c31f9bb4a3ea962533aad777543~mv2.png",
      caseStudyUrl: "/healthcare-monitoring-case-study",
      category: "ochrona zdrowia"
    },
    {
      title: "Aplikacja mobilna do zarządzania dostawami",
      description: "Projektowanie aplikacji mobilnej do zarządzania logistyką i dostawami w czasie rzeczywistym dla firmy transportowej.",
      imageSrc: "https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png",
      caseStudyUrl: "/logistics-app-case-study",
      category: "mobilne"
    },
    {
      title: "System konfiguracji usług telekomunikacyjnych",
      description: "Projektowanie interfejsu dla systemu konfiguracji i zarządzania usługami telekomunikacyjnymi dla klientów biznesowych.",
      imageSrc: "https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png",
      caseStudyUrl: "/telecom-config-case-study",
      category: "telekomunikacja"
    }
  ];

  const filteredProjects = activeFilter === "wszystkie" 
    ? smallProjects 
    : smallProjects.filter(project => {
        if (activeFilter === "e-commerce") return project.category === "e-commerce";
        if (activeFilter === "bankowość") return project.category === "bankowość";
        if (activeFilter === "ochrona zdrowia") return project.category === "ochrona zdrowia";
        if (activeFilter === "mobilne") return project.category === "mobilne";
        if (activeFilter === "telekomunikacja") return project.category === "telekomunikacja";
        return true;
      });

  return (
    <section id="projekty" className="section py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Wybrane projekty</h2>
        
        {/* Featured Projects */}
        {featuredProjects.map((project, index) => (
          <FeaturedProject key={index} {...project} />
        ))}
        
        {/* More Projects */}
        <div className="text-center mt-8">
          <h3 className="text-xl font-semibold mb-8">Więcej projektów</h3>
          
          {/* Project Filters */}
          <div className="mb-10">
            <ToggleGroup type="single" value={activeFilter} onValueChange={(value) => value && setActiveFilter(value)} className="justify-center">
              <ToggleGroupItem value="wszystkie" aria-label="Pokaż wszystkie projekty" className="flex items-center gap-2">
                <LayoutGrid className="h-4 w-4" />
                <span>Wszystkie</span>
              </ToggleGroupItem>
              <ToggleGroupItem value="e-commerce" aria-label="Pokaż projekty e-commerce" className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                <span>E-commerce</span>
              </ToggleGroupItem>
              <ToggleGroupItem value="bankowość" aria-label="Pokaż projekty bankowe" className="flex items-center gap-2">
                <Banknote className="h-4 w-4" />
                <span>Bankowość</span>
              </ToggleGroupItem>
              <ToggleGroupItem value="ochrona zdrowia" aria-label="Pokaż projekty ochrony zdrowia" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                <span>Ochrona zdrowia</span>
              </ToggleGroupItem>
              <ToggleGroupItem value="mobilne" aria-label="Pokaż projekty mobilne" className="flex items-center gap-2">
                <Smartphone className="h-4 w-4" />
                <span>Mobilne</span>
              </ToggleGroupItem>
              <ToggleGroupItem value="telekomunikacja" aria-label="Pokaż projekty telekomunikacyjne" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>Telekomunikacja</span>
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
