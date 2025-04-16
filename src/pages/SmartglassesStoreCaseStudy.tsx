
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const SmartglassesStoreCaseStudy = () => {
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
                  <BreadcrumbPage>{t('projects.small.smartglasses.title')}</BreadcrumbPage>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('projects.small.smartglasses.title')}</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              {t('projects.small.smartglasses.description')}
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://images.unsplash.com/photo-1527264935190-1401c51b5bbc?q=80&w=2070" 
                alt={t('projects.small.smartglasses.title')} 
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
                    <p className="text-gray-600">2 {language === 'pl' ? 'miesiące' : (language === 'de' ? 'Monate' : 'months')}</p>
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
                      {language === 'pl' ? 'Startup technologiczny' : (language === 'de' ? 'Technologie-Startup' : 'Technology startup')}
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
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">E-commerce</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">
                        {language === 'pl' ? 'Projektowanie interakcji' : (language === 'de' ? 'Interaktionsdesign' : 'Interaction Design')}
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
                    ? 'Startup wprowadzający innowacyjne okulary AR miał trudności ze sprzedażą złożonego produktu technologicznego online. Potencjalni klienci nie rozumieli wszystkich funkcji i korzyści, co przekładało się na niski współczynnik konwersji.'
                    : (language === 'de'
                      ? 'Ein Startup, das innovative AR-Brillen einführte, hatte Schwierigkeiten, ein komplexes technologisches Produkt online zu verkaufen. Potenzielle Kunden verstanden nicht alle Funktionen und Vorteile, was zu einer niedrigen Konversionsrate führte.'
                      : 'A startup introducing innovative AR glasses had difficulty selling a complex technological product online. Potential customers did not understand all features and benefits, which translated into a low conversion rate.')}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {language === 'pl' ? 'Cel projektu' : (language === 'de' ? 'Projektziel' : 'Project Goal')}
                </h3>
                <p className="text-gray-700 mb-4">
                  {language === 'pl' 
                    ? 'Zaprojektowanie sklepu e-commerce, który w angażujący sposób prezentuje zaawansowane funkcje okularów AR, demonstruje korzyści i pomaga klientom podjąć świadomą decyzję zakupową.'
                    : (language === 'de'
                      ? 'Gestaltung eines E-Commerce-Shops, der auf ansprechende Weise fortschrittliche AR-Brillenfunktionen präsentiert, Vorteile demonstriert und Kunden hilft, eine fundierte Kaufentscheidung zu treffen.'
                      : 'Design an e-commerce store that engagingly presents advanced AR glasses features, demonstrates benefits, and helps customers make an informed purchase decision.')}
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Zwiększenie współczynnika konwersji o minimum 30%'
                        : (language === 'de'
                          ? 'Steigerung der Konversionsrate um mindestens 30%'
                          : 'Increase conversion rate by at least 30%')}
                    </p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Zmniejszenie liczby pytań przedsprzedażowych o 50%'
                        : (language === 'de'
                          ? 'Reduzierung der Anzahl der Vorverkaufsfragen um 50%'
                          : 'Reduce the number of pre-sales questions by 50%')}
                    </p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Stworzenie interaktywnych demonstracji funkcji AR'
                        : (language === 'de'
                          ? 'Erstellung interaktiver AR-Funktionsdemonstrationen'
                          : 'Create interactive AR feature demonstrations')}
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
                  <div className="text-blue-600 text-4xl font-bold mb-2">47%</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Wzrost konwersji' : (language === 'de' ? 'Steigerung der Konversion' : 'Conversion Increase')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? 'Współczynnik konwersji wzrósł o 47%, znacznie przekraczając założony cel.'
                      : (language === 'de'
                        ? 'Die Konversionsrate stieg um 47% und übertraf das gesetzte Ziel deutlich.'
                        : 'The conversion rate increased by 47%, significantly exceeding the set goal.')}
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">68%</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Mniej pytań' : (language === 'de' ? 'Weniger Fragen' : 'Fewer Questions')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? 'Liczba pytań przedsprzedażowych spadła o 68% dzięki lepszej prezentacji produktu.'
                      : (language === 'de'
                        ? 'Die Anzahl der Vorverkaufsfragen sank dank besserer Produktpräsentation um 68%.'
                        : 'The number of pre-sales questions decreased by 68% thanks to better product presentation.')}
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">3.2x</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Dłuższy czas na stronie' : (language === 'de' ? 'Längere Verweildauer' : 'Longer Time on Site')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? 'Użytkownicy spędzali 3,2 razy więcej czasu na interaktywnych demonstracjach.'
                      : (language === 'de'
                        ? 'Benutzer verbrachten 3,2-mal mehr Zeit mit interaktiven Demonstrationen.'
                        : 'Users spent 3.2 times more time on interactive demonstrations.')}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/supplements-app-case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> 
                {language === 'pl' ? 'Poprzedni projekt: ' : (language === 'de' ? 'Vorheriges Projekt: ' : 'Previous Project: ')}
                {t('projects.small.supplements.title')}
              </Link>
              <Link to="/realestate-website-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                {language === 'pl' ? 'Następny projekt: ' : (language === 'de' ? 'Nächstes Projekt: ' : 'Next Project: ')}
                {t('projects.small.realestate.title')} <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SmartglassesStoreCaseStudy;
