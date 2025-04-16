
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const EcommerceManagementCaseStudy = () => {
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
                  <Link to="/" className="text-blue-600 hover:text-blue-800">Strona główna</Link>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <Link to="/#projekty" className="text-blue-600 hover:text-blue-800">Projekty</Link>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>System zarządzania e-commerce</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Hero Section */}
          <div className="mb-16">
            <Link to="/#projekty" className="inline-flex items-center text-blue-600 mb-6 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Powrót do projektów
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">System zarządzania e-commerce</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Projektowanie systemu backoffice do zarządzania platformą e-commerce, z naciskiem na efektywność operacyjną i intuicyjny interfejs dla pracowników.
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png" 
                alt="System zarządzania e-commerce - widok interfejsu" 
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
                    <h3 className="font-semibold mb-2">Czas realizacji</h3>
                    <p className="text-gray-600">6 miesięcy</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start">
                  <Users className="text-blue-600 w-5 h-5 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold mb-2">Klient</h3>
                    <p className="text-gray-600">Duża platforma e-commerce</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start">
                  <Target className="text-blue-600 w-5 h-5 mt-1 mr-3" />
                  <div>
                    <h3 className="font-semibold mb-2">Moja rola</h3>
                    <div className="flex flex-wrap">
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">UX/UI Design</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Badania użytkowników</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Mapowanie procesów</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Prototypowanie</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Problem & Challenge */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Wyzwanie</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div>
                <h3 className="text-xl font-semibold mb-4">Problem</h3>
                <p className="text-gray-700 mb-4">
                  Duża platforma e-commerce korzystała z kilku oddzielnych systemów do zarządzania różnymi aspektami działalności - od zarządzania produktami, przez obsługę zamówień, po analizę danych. Pracownicy musieli żonglować między wieloma narzędziami, co prowadziło do nieefektywności i błędów.
                </p>
                <p className="text-gray-700">
                  Dodatkowo, rozwój firmy i zwiększająca się liczba produktów i sprzedawców sprawiły, że istniejące rozwiązania przestały spełniać swoje zadanie, a operacje stawały się coraz bardziej skomplikowane i czasochłonne.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Cel projektu</h3>
                <p className="text-gray-700 mb-4">
                  Zaprojektowanie kompleksowego systemu backoffice, który zintegruje wszystkie kluczowe funkcje zarządzania platformą e-commerce w jednym miejscu, zwiększając efektywność operacyjną i zapewniając lepszy wgląd w działalność firmy.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Unifikacja zarządzania produktami, zamówieniami, klientami i raportowaniem</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Optymalizacja przepływów pracy dla zwiększenia efektywności</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Zapewnienie skalowalności dla rosnącego biznesu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Process */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Proces projektowy</h2>
            
            <div className="mt-12 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">1</div>
                  <h3 className="text-xl font-semibold mb-2">Badania i analiza</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem cykl obserwacji i wywiadów z pracownikami różnych działów, aby dogłębnie zrozumieć ich procesy pracy, potrzeby i bolączki.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">Mapowanie procesów</h3>
                  <p className="text-gray-700">
                    Stworzyłem szczegółowe mapy procesów biznesowych, identyfikując możliwości optymalizacji i automatyzacji powtarzalnych zadań.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">Architektura systemu</h3>
                  <p className="text-gray-700">
                    Opracowałem strukturę nowego systemu, definiując główne moduły, ich funkcje i wzajemne powiązania.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">4</div>
                  <h3 className="text-xl font-semibold mb-2">Prototypowanie</h3>
                  <p className="text-gray-700">
                    Zaprojektowałem interaktywne prototypy kluczowych modułów systemu, iteracyjnie dostosowując je na podstawie feedbacku użytkowników.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">5</div>
                  <h3 className="text-xl font-semibold mb-2">Testy użyteczności</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem testy z pracownikami na różnych stanowiskach, aby upewnić się, że interfejs jest intuicyjny i efektywny dla różnych ról.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">6</div>
                  <h3 className="text-xl font-semibold mb-2">Design UI i dokumentacja</h3>
                  <p className="text-gray-700">
                    Opracowałem pełny design systemu wraz ze szczegółową dokumentacją dla zespołu programistów.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Solutions & Insights */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Rozwiązania</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              <div>
                <div className="rounded-lg overflow-hidden mb-6">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png" 
                    alt="Dashboard zarządzania platformą" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Zintegrowany dashboard</h3>
                <p className="text-gray-700">
                  Zaprojektowałem centralny dashboard, który zapewnia szybki dostęp do kluczowych metryk i najważniejszych zadań, dostosowany do roli użytkownika w organizacji.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_19a9e75937a949eb874690852d4a7bb9~mv2.png" 
                    alt="System zarządzania produktami" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Zaawansowane zarządzanie produktami</h3>
                <p className="text-gray-700">
                  Stworzyłem moduł zarządzania katalogiem produktów, który umożliwia masową edycję, zaawansowane filtrowanie oraz sprawne zarządzanie wariantami i cechami produktów.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png" 
                    alt="System przetwarzania zamówień" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Usprawniona obsługa zamówień</h3>
                <p className="text-gray-700">
                  Zaprojektowałem intuicyjny system zarządzania zamówieniami z zaawansowaną automatyzacją procesów i przejrzystą wizualizacją statusów, który znacząco przyspiesza przetwarzanie zamówień.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png" 
                    alt="System analityczny" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Zaawansowana analityka</h3>
                <p className="text-gray-700">
                  Stworzyłem kompleksowy moduł analityczny, który umożliwia tworzenie niestandardowych raportów, śledzenie KPI i identyfikowanie trendów handlowych w czasie rzeczywistym.
                </p>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Rezultaty</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">68%</div>
                  <h3 className="font-semibold mb-3">Większa efektywność</h3>
                  <p className="text-gray-600 text-sm">
                    Skrócenie czasu potrzebnego na typowe zadania administracyjne o 68% dzięki zintegrowanemu systemowi.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">54%</div>
                  <h3 className="font-semibold mb-3">Mniej błędów</h3>
                  <p className="text-gray-600 text-sm">
                    Zmniejszenie liczby błędów operacyjnych o 54% dzięki automatyzacji i lepszej walidacji danych.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">3x</div>
                  <h3 className="font-semibold mb-3">Szybsze wdrażanie pracowników</h3>
                  <p className="text-gray-600 text-sm">
                    Czas potrzebny na szkolenie nowych pracowników skrócił się trzykrotnie dzięki intuicyjnemu interfejsowi.
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg mt-12">
              <div className="flex">
                <div className="mr-4 text-blue-600">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Dodatkowe korzyści</h3>
                  <p className="text-gray-700 mb-4">
                    Wdrożenie nowego systemu zarządzania przyniosło również nieoczekiwane korzyści:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Lepsze zrozumienie trendów biznesowych dzięki zaawansowanej analityce</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Możliwość szybszego reagowania na zmiany rynkowe</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Zwiększenie satysfakcji pracowników dzięki eliminacji monotonnych, powtarzalnych zadań</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Key Learnings */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Kluczowe wnioski</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Dogłębne zrozumienie procesów</h3>
                <p className="text-gray-700">
                  Kluczem do sukcesu w projektowaniu systemów backoffice jest dokładne zrozumienie rzeczywistych procesów pracy i potrzeb użytkowników.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Elastyczna architektura</h3>
                <p className="text-gray-700">
                  Projektowanie z myślą o przyszłym rozwoju i zmianach biznesowych pozwala stworzyć system, który pozostanie wartościowy w dłuższej perspektywie.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Równowaga między standardami a customizacją</h3>
                <p className="text-gray-700">
                  Znalezienie właściwej równowagi między standaryzacją procesów a elastycznością dostosowania do specyficznych potrzeb jest kluczowym wyzwaniem.
                </p>
              </div>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/ecommerce-b2b-case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Poprzedni projekt: E-commerce B2B
              </Link>
              <Link to="/case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                Następny projekt: System konfiguracji urządzeń radiowych <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EcommerceManagementCaseStudy;
