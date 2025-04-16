
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const EcommerceB2BCaseStudy = () => {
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
                  <BreadcrumbPage>E-commerce B2B</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Hero Section */}
          <div className="mb-16">
            <Link to="/#projekty" className="inline-flex items-center text-blue-600 mb-6 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Powrót do projektów
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">E-commerce B2B</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Projektowanie platformy e-commerce B2B dla firmy z branży elektrotechnicznej, ze szczególnym uwzględnieniem złożonych procesów zamawiania i relacji B2B.
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://static.wixstatic.com/media/9522e3_19a9e75937a949eb874690852d4a7bb9~mv2.png" 
                alt="E-commerce B2B - widok interfejsu" 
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
                    <p className="text-gray-600">5 miesięcy</p>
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
                    <p className="text-gray-600">Firma z branży elektrotechnicznej</p>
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
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Analiza procesów B2B</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Prototypowanie</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Architektura informacji</span>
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
                  Firma z branży elektrotechnicznej obsługiwała zamówienia B2B poprzez kombinację maili, telefonów i przestarzałego systemu online. Proces był czasochłonny, podatny na błędy i frustrujący zarówno dla klientów, jak i pracowników firmy.
                </p>
                <p className="text-gray-700">
                  Dodatkowo, klienci B2B mieli specyficzne potrzeby związane z zamawianiem - wielopoziomowe zatwierdzenia, indywidualne warunki cenowe, złożone specyfikacje produktów - których istniejący system nie był w stanie obsłużyć.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Cel projektu</h3>
                <p className="text-gray-700 mb-4">
                  Zaprojektowanie nowoczesnej platformy e-commerce B2B, która zautomatyzuje proces zamawiania, zmniejszy liczbę błędów i zapewni klientom biznesowym narzędzia dostosowane do ich specyficznych potrzeb.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Stworzenie intuicyjnego interfejsu dla złożonych procesów B2B</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Implementacja wielopoziomowych ról użytkowników i przepływów akceptacji</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Integracja z istniejącymi systemami ERP i CRM</p>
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
                  <h3 className="text-xl font-semibold mb-2">Analiza procesów B2B</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem szczegółową analizę istniejących procesów B2B, mapując ścieżki zamówień, role użytkowników i punkty integracji z innymi systemami.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">Wywiady z klientami</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem serię wywiadów z kluczowymi klientami B2B, aby zrozumieć ich specyficzne potrzeby, frustracje i oczekiwania.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">Architektura informacji</h3>
                  <p className="text-gray-700">
                    Opracowałem strukturę informacji i nawigacji platformy, uwzględniającą złożone katalogi produktowe i wielopoziomowe uprawnienia użytkowników.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">4</div>
                  <h3 className="text-xl font-semibold mb-2">Prototypowanie</h3>
                  <p className="text-gray-700">
                    Stworzyłem interaktywne prototypy kluczowych funkcji platformy, ze szczególnym uwzględnieniem procesów zamawiania i zarządzania kontami.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">5</div>
                  <h3 className="text-xl font-semibold mb-2">Testowanie z użytkownikami</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem testy użyteczności z reprezentantami różnych grup użytkowników, aby zidentyfikować i rozwiązać potencjalne problemy.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">6</div>
                  <h3 className="text-xl font-semibold mb-2">Design UI i specyfikacja</h3>
                  <p className="text-gray-700">
                    Zaprojektowałem interfejs użytkownika i przygotowałem szczegółową specyfikację dla zespołu developrskiego, uwzględniającą wszystkie przypadki użycia.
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
                    src="https://static.wixstatic.com/media/9522e3_19a9e75937a949eb874690852d4a7bb9~mv2.png" 
                    alt="Panel zamówień B2B" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Zaawansowany system zamówień</h3>
                <p className="text-gray-700">
                  Zaprojektowałem intuicyjny interfejs zamówień, który obsługuje złożone konfiguracje produktów, wielopoziomowe zatwierdzenia i indywidualne warunki cenowe dla różnych klientów.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png" 
                    alt="Panel zarządzania kontami" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Hierarchiczny system uprawnień</h3>
                <p className="text-gray-700">
                  Stworzyłem system zarządzania kontami, który pozwala na definiowanie różnych ról i uprawnień w ramach organizacji klienta, z możliwością kontrolowania limitów zamówień i zatwierdzania transakcji.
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
                <h3 className="text-xl font-semibold mb-3">Narzędzia analityczne</h3>
                <p className="text-gray-700">
                  Zaprojektowałem zestaw dashboardów analitycznych, które umożliwiają klientom B2B śledzenie historii zamówień, wydatków, statusów dostaw i innych kluczowych metryk biznesowych.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png" 
                    alt="Konfiguracja produktów" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Inteligentny konfigurator produktów</h3>
                <p className="text-gray-700">
                  Stworzyłem intuicyjny konfigurator produktów, który prowadzi użytkowników przez proces wyboru kompatybilnych komponentów i rozwiązań, eliminując błędy w specyfikacjach technicznych.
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
                  <div className="text-blue-600 text-4xl font-bold mb-2">85%</div>
                  <h3 className="font-semibold mb-3">Redukcja błędów</h3>
                  <p className="text-gray-600 text-sm">
                    Zmniejszenie liczby błędów w zamówieniach o 85% dzięki zautomatyzowanym procesom i inteligentnym walidacjom.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">67%</div>
                  <h3 className="font-semibold mb-3">Szybsze zamawianie</h3>
                  <p className="text-gray-600 text-sm">
                    Czas potrzebny na złożenie i przetworzenie zamówienia skrócił się o 67%.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">34%</div>
                  <h3 className="font-semibold mb-3">Wzrost sprzedaży</h3>
                  <p className="text-gray-600 text-sm">
                    Zwiększenie wartości zamówień B2B o 34% w ciągu pierwszych 6 miesięcy po wdrożeniu platformy.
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
                    Wdrożenie nowej platformy e-commerce B2B przyniosło również nieoczekiwane korzyści:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Redukcja obciążenia zespołu obsługi klienta o 42%, dzięki automatyzacji rutynowych zapytań</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Poprawa dokładności prognozowania sprzedaży dzięki lepszej widoczności pipline'u zamówień</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Wzrost cross-sellingu i up-sellingu dzięki inteligentnym rekomendacjom produktowym</p>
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
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Złożoność wymaga prostoty</h3>
                <p className="text-gray-700">
                  Im bardziej złożone procesy biznesowe, tym ważniejszy jest prosty i intuicyjny interfejs, który ukrywa tę złożoność przed użytkownikiem.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">B2B ≠ B2C</h3>
                <p className="text-gray-700">
                  Projektowanie e-commerce B2B wymaga zupełnie innego podejścia niż B2C - kluczowa jest efektywność, kontrola procesu i integracja z biznesowymi przepływami pracy.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Automatyzacja przede wszystkim</h3>
                <p className="text-gray-700">
                  Największą wartość dla klientów B2B przynosi automatyzacja czasochłonnych, powtarzalnych zadań, która eliminuje błędy i przyspiesza procesy biznesowe.
                </p>
              </div>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/partner-portal-case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Poprzedni projekt: Portal dla partnerów firmy
              </Link>
              <Link to="/ecommerce-management-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                Następny projekt: System zarządzania e-commerce <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EcommerceB2BCaseStudy;
