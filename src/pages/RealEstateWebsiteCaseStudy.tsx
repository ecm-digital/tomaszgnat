
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const RealEstateWebsiteCaseStudy = () => {
  const { t, language } = useLanguage();
  
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <Link to="/" className="text-blue-600 hover:text-blue-800">
                    {language === 'pl' ? 'Strona główna' : (language === 'de' ? 'Startseite' : 'Home')}
                  </Link>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <Link to="/#projekty" className="text-blue-600 hover:text-blue-800">
                    {language === 'pl' ? 'Projekty' : (language === 'de' ? 'Projekte' : 'Projects')}
                  </Link>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t('projects.small.realestate.title')}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Hero Section */}
          <div className="mb-16">
            <Link to="/#projekty" className="inline-flex items-center text-blue-600 mb-6 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> 
              {language === 'pl' ? 'Powrót do projektów' : (language === 'de' ? 'Zurück zu Projekten' : 'Back to projects')}
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('projects.small.realestate.title')}</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              {t('projects.small.realestate.description')}
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073" 
                alt={t('projects.small.realestate.title')} 
                className="rounded-lg w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Project Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start">
                  <Clock className="text-blue-600 w-5 h-5 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold mb-2">
                      {language === 'pl' ? 'Czas realizacji' : (language === 'de' ? 'Projektdauer' : 'Project timeline')}
                    </h3>
                    <p className="text-gray-600">3 {language === 'pl' ? 'miesiące' : (language === 'de' ? 'Monate' : 'months')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start">
                  <Users className="text-blue-600 w-5 h-5 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold mb-2">
                      {language === 'pl' ? 'Klient' : (language === 'de' ? 'Kunde' : 'Client')}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'pl' ? 'Agencja nieruchomości' : (language === 'de' ? 'Immobilienagentur' : 'Real estate agency')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start">
                  <Target className="text-blue-600 w-5 h-5 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold mb-2">
                      {language === 'pl' ? 'Moja rola' : (language === 'de' ? 'Meine Rolle' : 'My role')}
                    </h3>
                    <div className="flex flex-wrap">
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">UX/UI Design</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">
                        {language === 'pl' ? 'Web Design' : (language === 'de' ? 'Webdesign' : 'Web Design')}
                      </span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">
                        {language === 'pl' ? 'Strategia' : (language === 'de' ? 'Strategie' : 'Strategy')}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/smartglasses-store-case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> 
                {language === 'pl' ? 'Poprzedni projekt: ' : (language === 'de' ? 'Vorheriges Projekt: ' : 'Previous Project: ')}
                {t('projects.small.smartglasses.title')}
              </Link>
              <Link to="/digital-agency-website-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                {language === 'pl' ? 'Następny projekt: ' : (language === 'de' ? 'Nächstes Projekt: ' : 'Next Project: ')}
                {t('projects.small.digital.title')} <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RealEstateWebsiteCaseStudy;
