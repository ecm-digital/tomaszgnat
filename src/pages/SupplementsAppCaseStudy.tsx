
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const SupplementsAppCaseStudy = () => {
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
                  <BreadcrumbPage>{t('projects.small.supplements.title')}</BreadcrumbPage>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('projects.small.supplements.title')}</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              {t('projects.small.supplements.description')}
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070" 
                alt={t('projects.small.supplements.title')} 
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
                      {language === 'pl' ? 'Firma suplementów' : (language === 'de' ? 'Nahrungsergänzungsmittelunternehmen' : 'Supplements company')}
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
                        {language === 'pl' ? 'Strategia produktu' : (language === 'de' ? 'Produktstrategie' : 'Product Strategy')}
                      </span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">
                        {language === 'pl' ? 'Badania użytkowników' : (language === 'de' ? 'Benutzerforschung' : 'User Research')}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Problem & Challenge */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
              {language === 'pl' ? 'Wyzwanie' : (language === 'de' ? 'Herausforderung' : 'Challenge')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div>
                <h3 className="text-xl font-semibold mb-4">{language === 'pl' ? 'Problem' : (language === 'de' ? 'Problem' : 'Problem')}</h3>
                <p className="text-gray-700 mb-4">
                  {language === 'pl' 
                    ? 'Użytkownicy suplementów diety mieli trudności z utrzymaniem regularności i śledzeniem efektów stosowania różnych produktów. Brakowało narzędzia, które w prosty sposób pozwalałoby monitorować przyjmowanie suplementów i ich wpływ na samopoczucie.'
                    : (language === 'de'
                      ? 'Nahrungsergänzungsmittelnutzer hatten Schwierigkeiten, Regelmäßigkeit zu wahren und die Auswirkungen verschiedener Produkte zu verfolgen. Es fehlte ein Tool, das auf einfache Weise die Einnahme von Nahrungsergänzungsmitteln und deren Auswirkungen auf das Wohlbefinden überwachen würde.'
                      : 'Supplement users had difficulty maintaining regularity and tracking the effects of various products. There was a lack of a tool that would simply allow monitoring supplement intake and its impact on well-being.')}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {language === 'pl' ? 'Cel projektu' : (language === 'de' ? 'Projektziel' : 'Project Goal')}
                </h3>
                <p className="text-gray-700 mb-4">
                  {language === 'pl' 
                    ? 'Stworzenie intuicyjnej aplikacji mobilnej do śledzenia przyjmowania suplementów, ustawiania przypomnień i monitorowania efektów, która zwiększy regularność stosowania i pomoże użytkownikom osiągać lepsze rezultaty.'
                    : (language === 'de'
                      ? 'Entwicklung einer intuitiven mobilen App zur Verfolgung der Nahrungsergänzungsmitteleinnahme, zum Einstellen von Erinnerungen und zur Überwachung der Auswirkungen, die die Regelmäßigkeit der Anwendung erhöht und Benutzern hilft, bessere Ergebnisse zu erzielen.'
                      : 'Create an intuitive mobile app for tracking supplement intake, setting reminders, and monitoring effects that will increase regularity of use and help users achieve better results.')}
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Zwiększenie regularności przyjmowania suplementów o minimum 50%'
                        : (language === 'de'
                          ? 'Steigerung der Regelmäßigkeit der Nahrungsergänzungsmitteleinnahme um mindestens 50%'
                          : 'Increase regularity of supplement intake by at least 50%')}
                    </p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Zapewnienie przejrzystych danych o skuteczności suplementów'
                        : (language === 'de'
                          ? 'Bereitstellung transparenter Daten zur Wirksamkeit von Nahrungsergänzungsmitteln'
                          : 'Provide clear data on supplement effectiveness')}
                    </p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Stworzenie intuicyjnego systemu przypomnień i powiadomień'
                        : (language === 'de'
                          ? 'Erstellung eines intuitiven Erinnerungs- und Benachrichtigungssystems'
                          : 'Create an intuitive reminder and notification system')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results section (simplified) */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
              {language === 'pl' ? 'Rezultaty' : (language === 'de' ? 'Ergebnisse' : 'Results')}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">78%</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Wzrost regularności' : (language === 'de' ? 'Steigerung der Regelmäßigkeit' : 'Increased Regularity')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? 'Użytkownicy raportowali 78% wzrost regularności w przyjmowaniu suplementów.'
                      : (language === 'de'
                        ? 'Benutzer berichteten über eine 78%ige Steigerung der Regelmäßigkeit bei der Einnahme von Nahrungsergänzungsmitteln.'
                        : 'Users reported a 78% increase in regularity of supplement intake.')}
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">92%</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Zadowolenie użytkowników' : (language === 'de' ? 'Benutzerzufriedenheit' : 'User Satisfaction')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? '92% użytkowników oceniło aplikację jako bardzo przydatną w codziennej rutynie.'
                      : (language === 'de'
                        ? '92% der Benutzer bewerteten die App als sehr nützlich in ihrer täglichen Routine.'
                        : '92% of users rated the app as very useful in their daily routine.')}
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">63%</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Lepsza świadomość efektów' : (language === 'de' ? 'Besseres Bewusstsein für Effekte' : 'Better Effect Awareness')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? 'Użytkownicy zgłaszali o 63% lepszą świadomość efektów stosowanych suplementów.'
                      : (language === 'de'
                        ? 'Benutzer berichteten über ein um 63% besseres Bewusstsein für die Wirkungen der verwendeten Nahrungsergänzungsmittel.'
                        : 'Users reported 63% better awareness of the effects of supplements used.')}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/autism-app-case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> 
                {language === 'pl' ? 'Poprzedni projekt: ' : (language === 'de' ? 'Vorheriges Projekt: ' : 'Previous Project: ')}
                {t('projects.small.autism.title')}
              </Link>
              <Link to="/smartglasses-store-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                {language === 'pl' ? 'Następny projekt: ' : (language === 'de' ? 'Nächstes Projekt: ' : 'Next Project: ')}
                {t('projects.small.smartglasses.title')} <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SupplementsAppCaseStudy;
