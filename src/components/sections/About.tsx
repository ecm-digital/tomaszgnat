import { FaBullseye, FaLightbulb, FaChartLine, FaComments } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="o-mnie" className="section bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {t('about.title')}
        </h2>
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 md:pr-12">
            <p className="text-lg mb-6">
              {t('about.description1')}
            </p>
            <p className="text-lg mb-6">
              {t('about.description2')}
            </p>
          </div>
          
          <div className="md:w-1/2 mt-8 md:mt-0">
            <h3 className="text-xl font-semibold mb-4">
              {t('about.values')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <div className="text-blue-600 mr-4 mt-1">
                  <FaBullseye className="text-xl" />
                </div>
                <div>
                  <h4 className="font-medium">
                    {t('about.values.userCentered.title')}
                  </h4>
                  <p className="text-gray-600">
                    {t('about.values.userCentered.description')}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-blue-600 mr-4 mt-1">
                  <FaLightbulb className="text-xl" />
                </div>
                <div>
                  <h4 className="font-medium">
                    {t('about.values.innovation.title')}
                  </h4>
                  <p className="text-gray-600">
                    {t('about.values.innovation.description')}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-blue-600 mr-4 mt-1">
                  <FaChartLine className="text-xl" />
                </div>
                <div>
                  <h4 className="font-medium">
                    {t('about.values.businessResults.title')}
                  </h4>
                  <p className="text-gray-600">
                    {t('about.values.businessResults.description')}
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-blue-600 mr-4 mt-1">
                  <FaComments className="text-xl" />
                </div>
                <div>
                  <h4 className="font-medium">
                    {t('about.values.collaboration.title')}
                  </h4>
                  <p className="text-gray-600">
                    {t('about.values.collaboration.description')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
