import { 
  FaSearchPlus, 
  FaPencilRuler, 
  FaSyncAlt, 
  FaSitemap, 
  FaUsers, 
  FaLaptopCode,
  FaTools
} from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';

interface ExpertiseItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ExpertiseItem = ({ title, description, icon }: ExpertiseItemProps) => (
  <div className="bg-white p-8 rounded-lg shadow-md hover-lift interactive-card">
    <div className="text-blue-600 mb-4 icon-container">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const ToolsCategory = ({ title, tools }: { title: string; tools: string[] }) => (
  <div className="mb-6">
    <h3 className="text-lg font-semibold mb-2 text-blue-600">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {tools.map((tool, index) => (
        <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
          {tool}
        </span>
      ))}
    </div>
  </div>
);

const Expertise = () => {
  const { t } = useLanguage();
  
  const expertiseAreas = [
    {
      titleKey: "expertise.area.discovery.title",
      descriptionKey: "expertise.area.discovery.description",
      icon: <FaSearchPlus className="text-4xl" />
    },
    {
      titleKey: "expertise.area.design.title",
      descriptionKey: "expertise.area.design.description",
      icon: <FaPencilRuler className="text-4xl" />
    },
    {
      titleKey: "expertise.area.optimization.title",
      descriptionKey: "expertise.area.optimization.description",
      icon: <FaSyncAlt className="text-4xl" />
    },
    {
      titleKey: "expertise.area.systems.title",
      descriptionKey: "expertise.area.systems.description",
      icon: <FaSitemap className="text-4xl" />
    },
    {
      titleKey: "expertise.area.workshops.title",
      descriptionKey: "expertise.area.workshops.description",
      icon: <FaUsers className="text-4xl" />
    },
    {
      titleKey: "expertise.area.prototyping.title",
      descriptionKey: "expertise.area.prototyping.description",
      icon: <FaLaptopCode className="text-4xl" />
    }
  ];

  const toolsByCategory = [
    {
      titleKey: "expertise.toolkit.category.research",
      tools: ["Formless", "Hotjar", "Perplexity Pro", "Fireletics", "Google Analytics"]
    },
    {
      titleKey: "expertise.toolkit.category.discovery",
      tools: ["Amplitude", "Jira Product Discovery", "Productboard"]
    },
    {
      titleKey: "expertise.toolkit.category.ideation",
      tools: ["Miro", "UX Pilot", "FigJam", "Mural", "Mobbin", "Chat GPT Plus"]
    },
    {
      titleKey: "expertise.toolkit.category.prototyping",
      tools: ["Figma", "Replit"]
    },
    {
      titleKey: "expertise.toolkit.category.testing",
      tools: ["Maze", "Lyssna", "Useberry", "Userzoom Go"]
    },
    {
      titleKey: "expertise.toolkit.category.creation",
      tools: ["Replit", "VS Code", "Cursor"]
    }
  ];

  return (
    <section id="expertise" className="section py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {t('expertise.title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {expertiseAreas.map((area, index) => (
            <ExpertiseItem
              key={index}
              title={t(area.titleKey)}
              description={t(area.descriptionKey)}
              icon={area.icon}
            />
          ))}
        </div>
        
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <FaTools className="text-blue-600" />
            <span>{t('expertise.toolkit.title')}</span>
          </h2>
          
          <Card className="border shadow-md">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {toolsByCategory.map((category, index) => (
                  <ToolsCategory key={index} title={t(category.titleKey)} tools={category.tools} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
