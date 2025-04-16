
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const CaseStudy = () => {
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
                  <BreadcrumbPage>System konfiguracji urządzeń radiowych</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Hero Section */}
          <div className="mb-16">
            <Link to="/#projekty" className="inline-flex items-center text-blue-600 mb-6 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Powrót do projektów
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">System konfiguracji urządzeń radiowych</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Zaprojektowanie intuicyjnego interfejsu użytkownika dla systemu konfiguracji urządzeń radiowych dla firmy telekomunikacyjnej, który znacznie usprawnia proces i zmniejsza liczbę błędów.
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png" 
                alt="System konfiguracji urządzeń radiowych - widok interfejsu" 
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
                    <p className="text-gray-600">Firma rozwiązań telekomunikacyjnych</p>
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
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Prototypowanie</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Testowanie użyteczności</span>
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
                  Firma telekomunikacyjna korzystała z przestarzałego systemu do konfiguracji urządzeń radiowych, który był skomplikowany i podatny na błędy. Inżynierowie tracili zbyt dużo czasu na konfigurację, a błędy w ustawieniach powodowały problemy techniczne i dodatkowe koszty.
                </p>
                <p className="text-gray-700">
                  Stary interfejs był nieintuicyjny, pełen żargonu technicznego i nie zapewniał odpowiedniego feedbacku, czy konfiguracja jest poprawna. Brakowało również spójności wizualnej i jasnego przepływu pracy.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Cel projektu</h3>
                <p className="text-gray-700 mb-4">
                  Zaprojektowanie nowego, intuicyjnego interfejsu użytkownika, który przyspieszy proces konfiguracji urządzeń radiowych i zminimalizuje możliwość popełnienia błędów.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Skrócenie czasu potrzebnego na konfigurację o minimum 30%</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Zmniejszenie liczby błędów w konfiguracji o 50%</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Poprawa satysfakcji użytkowników z używania systemu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* New Section: Context and Background */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Kontekst i tło projektu</h2>
            <div className="mt-12">
              <p className="text-gray-700 mb-6">
                Firma telekomunikacyjna obsługuje setki urządzeń radiowych w różnych lokalizacjach. Inżynierowie konfigurują te urządzenia zarówno przy instalacji, jak i podczas regularnej konserwacji. Proces konfiguracji wymaga ustawienia wielu złożonych parametrów, które muszą być precyzyjnie dopasowane do specyfikacji sieci i lokalnych warunków.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <Share2 className="w-5 h-5 mr-2 text-blue-600" />
                    Użytkownicy systemu
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Inżynierowie terenowi - wykonują konfigurację w terenie na urządzeniach</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Specjaliści sieci - planują i weryfikują konfiguracje z biura</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Technicy serwisowi - diagnozują i naprawiają błędy w konfiguracji</p>
                    </li>
                  </ul>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4 flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-blue-600" />
                    Kluczowe wyzwania
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Złożoność techniczna - konfiguracja wymaga ustawienia ponad 50 parametrów</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Wysokie ryzyko błędu - niewłaściwa konfiguracja może zakłócić działanie sieci</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Różnorodne warunki pracy - system musi być używany w terenie na różnych urządzeniach</p>
                    </li>
                  </ul>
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
                    Przeprowadziłem wywiady z 12 inżynierami, którzy korzystali z systemu na co dzień, aby zrozumieć ich potrzeby, frustracje i przepływ pracy. Analizowałem też dane o błędach i czasie konfiguracji.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">Mapowanie procesów</h3>
                  <p className="text-gray-700">
                    Stworzyłem mapy przepływu pracy, które ujawniły kluczowe punkty bólu i możliwości optymalizacji. Zidentyfikowałem miejsca, gdzie użytkownicy najczęściej popełniali błędy.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">Projektowanie UX/UI</h3>
                  <p className="text-gray-700">
                    Na podstawie zebranych danych stworzyłem wireframy i prototypy, które następnie były iteracyjnie udoskonalane na podstawie feedbacku od użytkowników.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">4</div>
                  <h3 className="text-xl font-semibold mb-2">Testowanie użyteczności</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem testy użyteczności z 8 inżynierami, aby sprawdzić, czy nowy interfejs faktycznie rozwiązuje zidentyfikowane problemy i spełnia wyznaczone cele.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">5</div>
                  <h3 className="text-xl font-semibold mb-2">Iteracje i udoskonalenia</h3>
                  <p className="text-gray-700">
                    Na podstawie wyników testów wprowadziłem szereg ulepszeń do projektu, koncentrując się na obszarach, które wciąż sprawiały trudności użytkownikom.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">6</div>
                  <h3 className="text-xl font-semibold mb-2">Finalizacja i wdrożenie</h3>
                  <p className="text-gray-700">
                    Przygotowałem ostateczne projekty UI wraz z dokumentacją dla zespołu deweloperskiego, a następnie współpracowałem z nimi podczas wdrażania systemu.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Research Findings Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Wnioski z badań</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-5">
                  <BarChart className="text-blue-600 w-8 h-8 mr-3" />
                  <h3 className="text-xl font-semibold">Ilościowe</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Średni czas konfiguracji wynosił 45 minut, przy czym 30% tego czasu było marnowane na walkę z interfejsem</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Około 23% konfiguracji zawierało błędy, które trzeba było naprawiać w dodatkowych wizytach</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Nowi inżynierowie potrzebowali średnio 3 tygodni, aby nauczyć się efektywnie korzystać z systemu</p>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-5">
                  <PencilRuler className="text-blue-600 w-8 h-8 mr-3" />
                  <h3 className="text-xl font-semibold">Jakościowe</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">"Interfejs jest chaotyczny i trudno znaleźć potrzebne opcje" - najczęstsza opinia użytkowników</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Brak jasnego wskazania, które pola są wymagane, a które opcjonalne powodował frustrację</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Użytkownicy często tworzyli własne notatki z instrukcjami, aby nie popełniać błędów</p>
                  </li>
                </ul>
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
                    src="https://static.wixstatic.com/media/9522e3_02324cb9e24f490c975b49c0375cc0c1~mv2.png" 
                    alt="Nowy interfejs konfiguracji" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Uproszczony interfejs użytkownika</h3>
                <p className="text-gray-700">
                  Zaprojektowałem przejrzysty, nowoczesny interfejs z intuicyjnymi kontrolkami i jasną hierarchią wizualną. Zastosowałem karty dla różnych sekcji konfiguracji, co pozwoliło użytkownikom łatwiej nawigować przez proces.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png" 
                    alt="Przewodnik konfiguracji krok po kroku" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Przewodnik krok po kroku</h3>
                <p className="text-gray-700">
                  Zaimplementowałem podejście krok po kroku, które prowadzi użytkowników przez złożony proces konfiguracji, z jasnym wskazaniem aktualnego postępu i pozostałych zadań.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_a5925c31f9bb4a3ea962533aad777543~mv2.png" 
                    alt="System walidacji w czasie rzeczywistym" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Walidacja w czasie rzeczywistym</h3>
                <p className="text-gray-700">
                  Dodałem system walidacji, który natychmiast informuje użytkowników o potencjalnych błędach w konfiguracji, zanim zostaną one zapisane. Wyraźne komunikaty błędów wyjaśniają problem i sugerują rozwiązania.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png" 
                    alt="Wizualizacja połączeń" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Wizualizacja połączeń</h3>
                <p className="text-gray-700">
                  Stworzyłem interaktywną wizualizację, która pokazuje, jak różne komponenty systemu łączą się ze sobą, co pomogło użytkownikom lepiej zrozumieć wpływ ich konfiguracji na całość systemu.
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
                  <div className="text-blue-600 text-4xl font-bold mb-2">40%</div>
                  <h3 className="font-semibold mb-3">Skrócenie czasu konfiguracji</h3>
                  <p className="text-gray-600 text-sm">
                    Średni czas konfiguracji urządzenia spadł z 45 do 27 minut, co przekroczyło założony cel o 10%.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">65%</div>
                  <h3 className="font-semibold mb-3">Mniej błędów konfiguracji</h3>
                  <p className="text-gray-600 text-sm">
                    Liczba błędów w konfiguracji spadła o 65%, co przełożyło się na mniej problemów technicznych i niższe koszty napraw.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">92%</div>
                  <h3 className="font-semibold mb-3">Satysfakcja użytkowników</h3>
                  <p className="text-gray-600 text-sm">
                    92% użytkowników oceniło nowy system jako "znacznie lepszy" lub "lepszy" od poprzedniego rozwiązania.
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
                    Oprócz spełnienia głównych celów projektu, nowy system przyniósł również nieoczekiwane korzyści:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Zmniejszenie kosztów szkolenia nowych pracowników o 30% dzięki intuicyjnemu interfejsowi</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Zwiększenie zdolności zespołu do obsługi większej liczby konfiguracji miesięcznie o 45%</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Poprawa współpracy między różnymi działami dzięki przejrzystym wizualizacjom systemu</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Key Learnings Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Kluczowe wnioski</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Prostota jest kluczem</h3>
                <p className="text-gray-700">
                  Nawet najbardziej złożone zadanie można przedstawić w sposób przystępny i intuicyjny. Uproszczenie nie oznacza ograniczenia funkcjonalności, ale lepsze jej zaprezentowanie.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Kontekst ma znaczenie</h3>
                <p className="text-gray-700">
                  Zrozumienie środowiska pracy użytkowników (terenowe warunki, różne urządzenia) miało kluczowe znaczenie dla stworzenia odpowiedniego rozwiązania.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Zapobieganie błędom</h3>
                <p className="text-gray-700">
                  Znacznie skuteczniejsze jest projektowanie systemu, który zapobiega błędom, niż takiego, który jedynie pomaga je naprawiać po fakcie.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="mb-16">
            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
              <div className="text-blue-600 mb-4 text-3xl">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-lg text-gray-700 mb-6 italic">
                Tomasz wykazał się niezwykłą umiejętnością zrozumienia złożonych potrzeb naszych użytkowników i przekształcenia ich w intuicyjny, elegancki design. Jego praca znacząco poprawiła doświadczenie użytkowników naszego systemu, co przełożyło się na zwiększoną efektywność i zadowolenie zespołu inżynierskiego.
              </p>
              <div className="flex items-center">
                <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center text-blue-600 font-bold text-xl">
                  MK
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold">Marek Kowalski</h4>
                  <p className="text-gray-600 text-sm">Product Manager, Firma Telekomunikacyjna</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/#projekty" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Powrót do projektów
              </Link>
              <Link to="/bank-app-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                Następny projekt: Aplikacja dla pracowników banku <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudy;
