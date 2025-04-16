
import { FaBullseye, FaLightbulb, FaChartLine, FaComments } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { language } = useLanguage();

  return (
    <section id="o-mnie" className="section bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {language === 'en' ? 'About Me' : 'O mnie'}
        </h2>
        <div className="flex flex-col md:flex-row">
          <div className="md:w-2/3 md:pr-12">
            <p className="text-lg mb-6">
              {language === 'en' 
                ? "I'm a Product Designer and Discovery Consultant, working with companies and entrepreneurs to improve user experiences with their products. My mission is to help businesses grow by optimizing processes and costs to increase profitability."
                : "Jestem Product Designerem i Konsultantem ds. Product Discovery, współpracującym z firmami i przedsiębiorcami, aby poprawić doświadczenia użytkowników z ich produktami. Moim zadaniem jest pomoc w rozwoju poprzez optymalizację procesów i kosztów w celu zwiększenia rentowności."}
            </p>
            <p className="text-lg mb-6">
              {language === 'en'
                ? "I am passionate about designing products that not only meet user needs but exceed their expectations. My approach combines a deep understanding of user needs, business knowledge, and the latest trends in UX/UI design."
                : "Z pasją podchodzę do projektowania produktów, które nie tylko spełniają potrzeby użytkowników, ale także przekraczają ich oczekiwania. Moje podejście łączy głębokie zrozumienie potrzeb użytkowników, znajomość biznesu oraz najnowsze trendy w projektowaniu UX/UI."}
            </p>
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">
                {language === 'en' ? 'My Values' : 'Moje wartości'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <div className="text-blue-600 mr-4 mt-1">
                    <FaBullseye className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-medium">
                      {language === 'en' ? 'User-Centered' : 'Zorientowanie na użytkownika'}
                    </h4>
                    <p className="text-gray-600">
                      {language === 'en'
                        ? "I always put user needs at the center of the design process."
                        : "Zawsze stawiam potrzeby użytkowników w centrum procesu projektowania."}
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-blue-600 mr-4 mt-1">
                    <FaLightbulb className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-medium">
                      {language === 'en' ? 'Innovation' : 'Innowacyjność'}
                    </h4>
                    <p className="text-gray-600">
                      {language === 'en'
                        ? "I seek creative solutions that will distinguish the product in the market."
                        : "Szukam kreatywnych rozwiązań, które wyróżnią produkt na rynku."}
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-blue-600 mr-4 mt-1">
                    <FaChartLine className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-medium">
                      {language === 'en' ? 'Business Results' : 'Wyniki biznesowe'}
                    </h4>
                    <p className="text-gray-600">
                      {language === 'en'
                        ? "I design with business goals and measurable results in mind."
                        : "Projektuję z myślą o celach biznesowych i mierzalnych rezultatach."}
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-blue-600 mr-4 mt-1">
                    <FaComments className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-medium">
                      {language === 'en' ? 'Collaboration' : 'Współpraca'}
                    </h4>
                    <p className="text-gray-600">
                      {language === 'en'
                        ? "I believe in the power of interdisciplinary team collaboration."
                        : "Wierzę w siłę współpracy interdyscyplinarnych zespołów."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/3 mt-8 md:mt-0">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">
                {language === 'en' ? 'Key Skills' : 'Kluczowe umiejętności'}
              </h3>
              <div className="flex flex-wrap">
                {[
                  "UX/UI Design",
                  "Product Discovery",
                  "User Research",
                  "Design Thinking",
                  "Prototyping",
                  "Usability Testing",
                  "Design Systems",
                  "Wireframing",
                  "User Flows",
                  "Information Architecture",
                  "Visual Design",
                  "Agile/Scrum"
                ].map((skill, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 rounded-full px-4 py-1 text-sm mr-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
              
              <h3 className="text-xl font-semibold mt-8 mb-4">
                {language === 'en' ? 'Tools' : 'Narzędzia'}
              </h3>
              <div className="flex flex-wrap">
                {[
                  "Figma",
                  "Sketch",
                  "Adobe XD",
                  "InVision",
                  "Marvel",
                  "Miro",
                  "Jira",
                  "Notion",
                  "UserTesting"
                ].map((tool, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 rounded-full px-4 py-1 text-sm mr-2 mb-2">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
