
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const PartnerPortalCaseStudy = () => {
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
                  <BreadcrumbPage>Portal dla partnerów firmy</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Hero Section */}
          <div className="mb-16">
            <Link to="/#projekty" className="inline-flex items-center text-blue-600 mb-6 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Powrót do projektów
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Portal dla partnerów firmy</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Redesign portalu dla partnerów firmy z branży retail, skupiający się na poprawie doświadczenia użytkownika i uproszczeniu procesów biznesowych.
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png" 
                alt="Portal dla partnerów firmy - widok interfejsu" 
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
                    <p className="text-gray-600">3 miesiące</p>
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
                    <p className="text-gray-600">Firma z branży retail</p>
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
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Architektura informacji</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Prototypowanie</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Badania użytkowników</span>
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
                  Istniejący portal dla partnerów biznesowych był przestarzały, trudny w nawigacji i nie spełniał rosnących potrzeb użytkowników. Partnerzy zgłaszali problemy z dostępem do kluczowych informacji oraz trudności w zarządzaniu swoimi relacjami z firmą.
                </p>
                <p className="text-gray-700">
                  Portal nie był zoptymalizowany pod kątem urządzeń mobilnych, co było znaczącym problemem dla partnerów pracujących w terenie. Dodatkowo, system charakteryzował się powolnym działaniem i częstymi awariami.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Cel projektu</h3>
                <p className="text-gray-700 mb-4">
                  Stworzenie nowoczesnego, intuicyjnego portalu dla partnerów, który usprawni komunikację, uprości procesy biznesowe i zapewni łatwy dostęp do niezbędnych informacji i narzędzi.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Optymalizacja kluczowych przepływów zadań dla partnerów</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Zapewnienie responsywnego designu dostępnego na wszystkich urządzeniach</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Wdrożenie nowych funkcji wspierających efektywną współpracę</p>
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
                  <h3 className="text-xl font-semibold mb-2">Analiza potrzeb</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem wywiady z partnerami biznesowymi i pracownikami firmy, aby zrozumieć ich potrzeby, bolączki i oczekiwania wobec nowego portalu.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">Architektura informacji</h3>
                  <p className="text-gray-700">
                    Opracowałem nową strukturę informacji i przepływy zadań, które odzwierciedlają rzeczywiste procesy biznesowe i potrzeby partnerów.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">Prototypowanie</h3>
                  <p className="text-gray-700">
                    Stworzyłem interaktywne prototypy kluczowych funkcji portalu, które zostały przetestowane z rzeczywistymi użytkownikami.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">4</div>
                  <h3 className="text-xl font-semibold mb-2">Projektowanie UI</h3>
                  <p className="text-gray-700">
                    Zaprojektowałem nowy interfejs użytkownika, który jest nowoczesny, intuicyjny i zgodny z identyfikacją wizualną firmy.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">5</div>
                  <h3 className="text-xl font-semibold mb-2">Testowanie z użytkownikami</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem testy użyteczności z partnerami biznesowymi, aby zidentyfikować i rozwiązać problemy przed wdrożeniem.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">6</div>
                  <h3 className="text-xl font-semibold mb-2">Iteracje i wdrożenie</h3>
                  <p className="text-gray-700">
                    Na podstawie feedbacku wprowadziłem niezbędne korekty i przygotowałem finalną dokumentację projektową do wdrożenia.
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
                    src="https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png" 
                    alt="Nowy dashboard portalu partnerskiego" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Personalizowany dashboard</h3>
                <p className="text-gray-700">
                  Zaprojektowałem personalizowany dashboard, który prezentuje najważniejsze informacje i akcje dostosowane do specyfiki konkretnego partnera i jego relacji z firmą.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_19a9e75937a949eb874690852d4a7bb9~mv2.png" 
                    alt="System zarządzania zamówieniami" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Uproszczony system zamówień</h3>
                <p className="text-gray-700">
                  Zoptymalizowałem proces składania i zarządzania zamówieniami, redukując liczbę kroków potrzebnych do realizacji typowych zadań i wprowadzając intuicyjne wskaźniki statusu.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png" 
                    alt="Panel analityczny" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Zaawansowana analityka</h3>
                <p className="text-gray-700">
                  Wprowadziłem nowe narzędzia analityczne, które umożliwiają partnerom lepsze śledzenie wyników sprzedaży, trendów rynkowych i efektywności działań marketingowych.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png" 
                    alt="Mobilny dostęp" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Pełna responsywność</h3>
                <p className="text-gray-700">
                  Zaprojektowałem interfejs, który doskonale działa na wszystkich urządzeniach - od komputerów stacjonarnych po smartfony, umożliwiając partnerom efektywną pracę niezależnie od lokalizacji.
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
                  <div className="text-blue-600 text-4xl font-bold mb-2">63%</div>
                  <h3 className="font-semibold mb-3">Wzrost aktywności</h3>
                  <p className="text-gray-600 text-sm">
                    Zwiększenie aktywności partnerów w portalu o 63% w pierwszych 3 miesiącach po wdrożeniu.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">42%</div>
                  <h3 className="font-semibold mb-3">Poprawa efektywności</h3>
                  <p className="text-gray-600 text-sm">
                    Redukcja czasu potrzebnego na realizację kluczowych zadań biznesowych o 42%.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">28%</div>
                  <h3 className="font-semibold mb-3">Wzrost sprzedaży</h3>
                  <p className="text-gray-600 text-sm">
                    Wzrost wolumenu zamówień składanych przez portal o 28% w porównaniu do okresu przed redesignem.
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
                    Redesign portalu przyniósł również inne istotne korzyści:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Zwiększenie satysfakcji partnerów, co przełożyło się na poprawę relacji biznesowych</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Redukcja liczby zgłoszeń do działu wsparcia o 35%</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Łatwiejsze pozyskiwanie nowych partnerów dzięki nowoczesnemu narzędziu współpracy</p>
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
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Poznaj prawdziwe potrzeby</h3>
                <p className="text-gray-700">
                  Głębokie zrozumienie codziennych wyzwań partnerów było kluczem do stworzenia rozwiązania, które istotnie poprawiło ich doświadczenie z portalem.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Priorytetyzuj wartość</h3>
                <p className="text-gray-700">
                  Skupienie się na funkcjach o największym wpływie na efektywność biznesową pozwoliło osiągnąć znaczące wyniki przy ograniczonym budżecie i czasie.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Iteracyjne podejście</h3>
                <p className="text-gray-700">
                  Wczesne i regularne testowanie z użytkownikami umożliwiło stopniowe dopracowywanie rozwiązań i uniknięcie kosztownych poprawek na późniejszych etapach.
                </p>
              </div>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/transplant-case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Poprzedni projekt: System zarządzania transplantacjami
              </Link>
              <Link to="/ecommerce-b2b-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                Następny projekt: E-commerce B2B <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PartnerPortalCaseStudy;
