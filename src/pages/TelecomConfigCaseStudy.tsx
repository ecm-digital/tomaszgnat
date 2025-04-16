
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const TelecomConfigCaseStudy = () => {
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
                    {language === 'pl' ? 'Strona główna' : (language === 'de' ? 'Startseite' : (language === 'ar' ? 'الرئيسية' : 'Home'))}
                  </Link>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <Link to="/#projekty" className="text-blue-600 hover:text-blue-800">
                    {language === 'pl' ? 'Projekty' : (language === 'de' ? 'Projekte' : (language === 'ar' ? 'المشاريع' : 'Projects'))}
                  </Link>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    {language === 'pl' ? 'Konfiguracja usług telekomunikacyjnych' : (language === 'de' ? 'Telekommunikationsdienste-Konfiguration' : (language === 'ar' ? 'تكوين خدمات الاتصالات' : 'Telecom Services Configuration'))}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Hero Section */}
          <div className="mb-16">
            <Link to="/#projekty" className="inline-flex items-center text-blue-600 mb-6 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> 
              {language === 'pl' ? 'Powrót do projektów' : (language === 'de' ? 'Zurück zu Projekten' : (language === 'ar' ? 'العودة إلى المشاريع' : 'Back to projects'))}
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {language === 'pl' ? 'Konfiguracja usług telekomunikacyjnych' : (language === 'de' ? 'Telekommunikationsdienste-Konfiguration' : (language === 'ar' ? 'تكوين خدمات الاتصالات' : 'Telecom Services Configuration'))}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              {language === 'pl' ? 'Projektowanie intuicyjnego interfejsu konfiguracji dla usług telekomunikacyjnych, który upraszcza złożone procesy i zmniejsza liczbę błędów operatorów.' : (language === 'de' ? 'Gestaltung einer intuitiven Konfigurationsschnittstelle für Telekommunikationsdienste, die komplexe Prozesse vereinfacht und Bedienerfehler reduziert.' : (language === 'ar' ? 'تصميم واجهة تكوين بديهية لخدمات الاتصالات، تبسط العمليات المعقدة وتقلل من أخطاء المشغل.' : 'Designing an intuitive configuration interface for telecommunications services that simplifies complex processes and reduces operator errors.'))}
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://images.unsplash.com/photo-1563770660941-10a63e16de54?q=80&w=2070" 
                alt="Telecom Services Configuration" 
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
                      {language === 'pl' ? 'Czas realizacji' : (language === 'de' ? 'Projektdauer' : (language === 'ar' ? 'المدة الزمنية' : 'Timeline'))}
                    </h3>
                    <p className="text-gray-600">4 {language === 'pl' ? 'miesiące' : (language === 'de' ? 'Monate' : (language === 'ar' ? 'أشهر' : 'months'))}</p>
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
                      {language === 'pl' ? 'Klient' : (language === 'de' ? 'Kunde' : (language === 'ar' ? 'العميل' : 'Client'))}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'pl' ? 'Operator telekomunikacyjny' : (language === 'de' ? 'Telekommunikationsanbieter' : (language === 'ar' ? 'مشغل اتصالات' : 'Telecommunications Operator'))}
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
                      {language === 'pl' ? 'Moja rola' : (language === 'de' ? 'Meine Rolle' : (language === 'ar' ? 'دوري' : 'My role'))}
                    </h3>
                    <div className="flex flex-wrap">
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">UX/UI Design</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">
                        {language === 'pl' ? 'Badania użytkowników' : (language === 'de' ? 'Benutzerforschung' : (language === 'ar' ? 'أبحاث المستخدمين' : 'User Research'))}
                      </span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">
                        {language === 'pl' ? 'Testowanie użyteczności' : (language === 'de' ? 'Usability-Tests' : (language === 'ar' ? 'اختبار قابلية الاستخدام' : 'Usability Testing'))}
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
              <Link to="/radio-case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> 
                {language === 'pl' ? 'Poprzedni projekt: System konfiguracji urządzeń radiowych' : (language === 'de' ? 'Vorheriges Projekt: Funkkonfigurationssystem' : (language === 'ar' ? 'المشروع السابق: نظام تكوين معدات الراديو' : 'Previous Project: Radio Equipment Configuration System'))}
              </Link>
              <Link to="/bank-app-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                {language === 'pl' ? 'Następny projekt: Aplikacja dla pracowników banku' : (language === 'de' ? 'Nächstes Projekt: Bankmitarbeiter-App' : (language === 'ar' ? 'المشروع التالي: تطبيق موظفي البنك' : 'Next Project: Banking Staff Application'))} <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TelecomConfigCaseStudy;
