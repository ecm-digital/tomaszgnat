
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const AutismAppCaseStudy = () => {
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
                  <BreadcrumbPage>{t('projects.small.autism.title')}</BreadcrumbPage>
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('projects.small.autism.title')}</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              {t('projects.small.autism.description')}
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://images.unsplash.com/photo-1488751045188-3c55bbf9a3fa?q=80&w=2070" 
                alt={t('projects.small.autism.title')} 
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
                    <p className="text-gray-600">4 {language === 'pl' ? 'miesiące' : (language === 'de' ? 'Monate' : 'months')}</p>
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
                      {language === 'pl' ? 'Organizacja non-profit' : (language === 'de' ? 'Gemeinnützige Organisation' : 'Non-profit organization')}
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
                        {language === 'pl' ? 'Badania użytkowników' : (language === 'de' ? 'Benutzerforschung' : 'User Research')}
                      </span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">
                        {language === 'pl' ? 'Prototypowanie' : (language === 'de' ? 'Prototyping' : 'Prototyping')}
                      </span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">
                        {language === 'pl' ? 'Dostępność cyfrowa' : (language === 'de' ? 'Digitale Barrierefreiheit' : 'Digital Accessibility')}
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
                    ? 'Rodzice i opiekunowie dzieci z autyzmem mieli trudności z monitorowaniem postępów i komunikacją ze specjalistami. Brak dedykowanego narzędzia utrudniał spójną terapię i wymianę informacji.'
                    : (language === 'de'
                      ? 'Eltern und Betreuer von Kindern mit Autismus hatten Schwierigkeiten, Fortschritte zu verfolgen und mit Fachleuten zu kommunizieren. Das Fehlen eines speziellen Tools erschwerte die konsistente Therapie und den Informationsaustausch.'
                      : 'Parents and caregivers of children with autism struggled to track progress and communicate with specialists. The lack of a dedicated tool made consistent therapy and information exchange difficult.')}
                </p>
                <p className="text-gray-700">
                  {language === 'pl' 
                    ? 'Istniejące rozwiązania nie były dostosowane do specyficznych potrzeb osób z autyzmem oraz nie uwzględniały perspektywy zarówno opiekunów jak i specjalistów.'
                    : (language === 'de'
                      ? 'Bestehende Lösungen waren nicht auf die spezifischen Bedürfnisse von Menschen mit Autismus zugeschnitten und berücksichtigten nicht die Perspektiven von sowohl Betreuern als auch Fachleuten.'
                      : 'Existing solutions were not tailored to the specific needs of individuals with autism and did not consider the perspectives of both caregivers and specialists.')}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {language === 'pl' ? 'Cel projektu' : (language === 'de' ? 'Projektziel' : 'Project Goal')}
                </h3>
                <p className="text-gray-700 mb-4">
                  {language === 'pl' 
                    ? 'Zaprojektowanie przyjaznej aplikacji mobilnej, która ułatwi komunikację między rodzicami, opiekunami i specjalistami oraz pomoże w monitorowaniu postępów terapeutycznych dzieci z autyzmem.'
                    : (language === 'de'
                      ? 'Entwicklung einer benutzerfreundlichen mobilen App, die die Kommunikation zwischen Eltern, Betreuern und Fachleuten erleichtert und hilft, die therapeutischen Fortschritte von Kindern mit Autismus zu überwachen.'
                      : 'Design a user-friendly mobile app that facilitates communication between parents, caregivers, and specialists, and helps monitor the therapeutic progress of children with autism.')}
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Poprawienie komunikacji między wszystkimi zaangażowanymi stronami'
                        : (language === 'de'
                          ? 'Verbesserung der Kommunikation zwischen allen beteiligten Parteien'
                          : 'Improve communication between all involved parties')}
                    </p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Zapewnienie narzędzi do śledzenia postępów w terapii'
                        : (language === 'de'
                          ? 'Bereitstellung von Tools zur Verfolgung des Therapiefortschritts'
                          : 'Provide tools for tracking therapy progress')}
                    </p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">
                      {language === 'pl' 
                        ? 'Stworzenie aplikacji dostępnej i przyjaznej dla użytkowników z różnymi potrzebami'
                        : (language === 'de'
                          ? 'Entwicklung einer zugänglichen und benutzerfreundlichen App für Benutzer mit unterschiedlichen Bedürfnissen'
                          : 'Create an accessible and user-friendly app for users with various needs')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Process */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
              {language === 'pl' ? 'Proces projektowy' : (language === 'de' ? 'Design-Prozess' : 'Design Process')}
            </h2>
            
            <div className="mt-12 space-y-12">
              {/* Process steps - simplified for brevity */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">1</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {language === 'pl' ? 'Badania i analiza' : (language === 'de' ? 'Forschung und Analyse' : 'Research and Analysis')}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'pl' 
                      ? 'Przeprowadziłem wywiady z rodzicami, opiekunami i terapeutami, aby zrozumieć ich potrzeby i wyzwania w codziennej pracy z dziećmi z autyzmem.'
                      : (language === 'de'
                        ? 'Ich führte Interviews mit Eltern, Betreuern und Therapeuten durch, um ihre Bedürfnisse und Herausforderungen in der täglichen Arbeit mit autistischen Kindern zu verstehen.'
                        : 'I conducted interviews with parents, caregivers, and therapists to understand their needs and challenges in daily work with children with autism.')}
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {language === 'pl' ? 'Projektowanie UX/UI' : (language === 'de' ? 'UX/UI-Design' : 'UX/UI Design')}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'pl' 
                      ? 'Stworzyłem wireframy i prototypy, uwzględniając zasady projektowania dla osób neuroróżnorodnych i zapewniając wysoką dostępność.'
                      : (language === 'de'
                        ? 'Ich erstellte Wireframes und Prototypen unter Berücksichtigung von Designprinzipien für neurodivergente Personen und gewährleistete hohe Zugänglichkeit.'
                        : 'I created wireframes and prototypes, incorporating design principles for neurodiverse individuals and ensuring high accessibility.')}
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {language === 'pl' ? 'Testowanie i wdrożenie' : (language === 'de' ? 'Testen und Implementierung' : 'Testing and Implementation')}
                  </h3>
                  <p className="text-gray-700">
                    {language === 'pl' 
                      ? 'Przeprowadziłem testy użyteczności z różnymi grupami użytkowników, zbierając feedback i iteracyjnie udoskonalając projekt przed finalnym wdrożeniem.'
                      : (language === 'de'
                        ? 'Ich führte Usability-Tests mit verschiedenen Benutzergruppen durch, sammelte Feedback und verbesserte das Design iterativ vor der endgültigen Implementierung.'
                        : 'I conducted usability tests with various user groups, gathering feedback and iteratively refining the design before final implementation.')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
              {language === 'pl' ? 'Rezultaty' : (language === 'de' ? 'Ergebnisse' : 'Results')}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">85%</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Poprawa komunikacji' : (language === 'de' ? 'Verbesserte Kommunikation' : 'Improved Communication')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? '85% użytkowników zgłosiło znaczącą poprawę w komunikacji między rodzicami a specjalistami.'
                      : (language === 'de'
                        ? '85% der Benutzer berichteten über eine signifikante Verbesserung der Kommunikation zwischen Eltern und Fachleuten.'
                        : '85% of users reported significant improvement in communication between parents and specialists.')}
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">73%</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Lepsza spójność terapii' : (language === 'de' ? 'Bessere Therapiekonsistenz' : 'Better Therapy Consistency')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? 'Spójność stosowanych metod terapeutycznych wzrosła o 73% dzięki lepszej wymianie informacji.'
                      : (language === 'de'
                        ? 'Die Konsistenz der angewandten therapeutischen Methoden stieg um 73% dank besseren Informationsaustauschs.'
                        : 'The consistency of applied therapeutic methods increased by 73% due to better information exchange.')}
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">95%</div>
                  <h3 className="font-semibold mb-3">
                    {language === 'pl' ? 'Satysfakcja użytkowników' : (language === 'de' ? 'Benutzerzufriedenheit' : 'User Satisfaction')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'pl' 
                      ? '95% użytkowników oceniło aplikację jako "bardzo pomocną" w codziennej opiece i terapii.'
                      : (language === 'de'
                        ? '95% der Benutzer bewerteten die App als "sehr hilfreich" in der täglichen Betreuung und Therapie.'
                        : '95% of users rated the app as "very helpful" in daily care and therapy.')}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/projects" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> 
                {language === 'pl' ? 'Powrót do projektów' : (language === 'de' ? 'Zurück zu Projekten' : 'Back to Projects')}
              </Link>
              <Link to="/supplements-app-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                {language === 'pl' ? 'Następny projekt: ' : (language === 'de' ? 'Nächstes Projekt: ' : 'Next Project: ')}
                {t('projects.small.supplements.title')} <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AutismAppCaseStudy;
