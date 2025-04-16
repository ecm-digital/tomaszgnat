
import { useLanguage } from "@/contexts/LanguageContext";
import { Briefcase, Calendar, CheckCircle, DollarSign } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Freelance = () => {
  const { t } = useLanguage();

  return (
    <section id="freelance" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t('freelance.title')}</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">{t('freelance.description')}</p>
        </div>

        <Tabs defaultValue="services" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="services" className="text-sm sm:text-base">{t('freelance.tab.services')}</TabsTrigger>
            <TabsTrigger value="process" className="text-sm sm:text-base">{t('freelance.tab.process')}</TabsTrigger>
            <TabsTrigger value="pricing" className="text-sm sm:text-base">{t('freelance.tab.pricing')}</TabsTrigger>
          </TabsList>
          
          <TabsContent value="services" className="mt-6">
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300">
                  <h3 className="font-bold text-xl mb-3">{t(`freelance.services.${item}.title`)}</h3>
                  <p className="text-gray-600 mb-4">{t(`freelance.services.${item}.description`)}</p>
                  <ul className="space-y-2">
                    {[1, 2, 3].map((benefit) => (
                      <li key={benefit} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{t(`freelance.services.${item}.benefits.${benefit}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="process" className="mt-6">
            <div className="space-y-8">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex flex-col md:flex-row bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mb-4 md:mb-0 md:mr-6 flex-shrink-0">
                    <span className="font-bold">{step}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">{t(`freelance.process.${step}.title`)}</h3>
                    <p className="text-gray-600">{t(`freelance.process.${step}.description`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="pricing" className="mt-6">
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((plan) => (
                <div key={plan} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300 flex flex-col">
                  <div className="mb-6">
                    <h3 className="font-bold text-xl mb-2">{t(`freelance.pricing.${plan}.title`)}</h3>
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold">{t(`freelance.pricing.${plan}.price`)}</span>
                      <span className="text-gray-500 ml-1">{t(`freelance.pricing.${plan}.unit`)}</span>
                    </div>
                    <p className="text-gray-600 mt-3">{t(`freelance.pricing.${plan}.description`)}</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6 flex-grow">
                    {[1, 2, 3, 4].map((feature) => (
                      <li key={feature} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{t(`freelance.pricing.${plan}.features.${feature}`)}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-auto">
                    <a 
                      href="#kontakt" 
                      className="block w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md text-center transition duration-300"
                    >
                      {t('freelance.cta')}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Freelance;
