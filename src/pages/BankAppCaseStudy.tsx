
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const BankAppCaseStudy = () => {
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
                  <BreadcrumbPage>Aplikacja dla pracowników banku</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Hero Section */}
          <div className="mb-16">
            <Link to="/#projekty" className="inline-flex items-center text-blue-600 mb-6 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Powrót do projektów
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Aplikacja dla pracowników banku</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Przeprojektowanie aplikacji wewnętrznej dla pracowników islandzkiego banku, skupiające się na poprawie użyteczności, spójności wizualnej i efektywności procesów.
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png" 
                alt="Aplikacja dla pracowników banku - widok interfejsu" 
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
                    <p className="text-gray-600">4 miesiące</p>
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
                    <p className="text-gray-600">Islandzki bank</p>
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
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Redesign UX/UI</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Design System</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Mapowanie procesów</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Współpraca z interesariuszami</span>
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
                  Bank korzystał z przestarzałej aplikacji wewnętrznej, która była niespójna wizualnie i trudna w obsłudze dla pracowników. Interfejs był przeładowany informacjami, a nawigacja między sekcjami była skomplikowana.
                </p>
                <p className="text-gray-700">
                  Pracownicy tracili zbyt dużo czasu na wykonanie prostych zadań, co prowadziło do frustracji i niższej efektywności. Dodatkowo, system nie był dostosowany do obsługi mobilnej, co utrudniało pracę poza biurem.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Cel projektu</h3>
                <p className="text-gray-700 mb-4">
                  Redesign aplikacji wewnętrznej, który podniesie efektywność pracowników, zmniejszy liczbę błędów i zapewni spójne doświadczenie użytkownika we wszystkich modułach systemu.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Stworzenie spójnego systemu projektowego dla całej aplikacji</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Uproszczenie nawigacji i przepływów zadań</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Dostosowanie interfejsu do urządzeń mobilnych dla pracowników terenowych</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Context and Background */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Kontekst i tło projektu</h2>
            <div className="mt-12">
              <p className="text-gray-700 mb-6">
                Islandzki bank obsługuje dziesiątki tysięcy klientów indywidualnych i biznesowych. Pracownicy oddziałów i centrali korzystają z wewnętrznej aplikacji do obsługi klientów, zarządzania kontami, przeprowadzania transakcji i generowania raportów.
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
                      <p>Doradcy klienta - obsługują klientów w oddziałach</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Analitycy finansowi - analizują dane i przygotowują raporty</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Menedżerowie - monitorują wyniki i zarządzają zespołami</p>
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
                      <p>Niespójny interfejs - różne moduły miały różny wygląd i zachowanie</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Skomplikowana nawigacja - trudności w znalezieniu potrzebnych funkcji</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Brak responsywności - niemożność efektywnej pracy poza biurem</p>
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
                  <h3 className="text-xl font-semibold mb-2">Audyt UX</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem szczegółowy audyt istniejącego systemu, identyfikując niespójności, problemy użyteczności i obszary wymagające poprawy.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">Wywiady z użytkownikami</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem 15 wywiadów z pracownikami różnych działów, aby zrozumieć ich codzienne zadania, frustracje i potrzeby.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">Design System</h3>
                  <p className="text-gray-700">
                    Stworzyłem kompleksowy system projektowy, obejmujący komponenty UI, typografię, kolorystykę i zasady interakcji.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">4</div>
                  <h3 className="text-xl font-semibold mb-2">Prototypowanie</h3>
                  <p className="text-gray-700">
                    Zaprojektowałem interaktywne prototypy kluczowych przepływów pracy, koncentrując się na uproszczeniu nawigacji i poprawie efektywności.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">5</div>
                  <h3 className="text-xl font-semibold mb-2">Testowanie z użytkownikami</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem testy użyteczności z 10 pracownikami, aby zweryfikować nowe rozwiązania i wprowadzić niezbędne korekty.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">6</div>
                  <h3 className="text-xl font-semibold mb-2">Dokumentacja i wdrożenie</h3>
                  <p className="text-gray-700">
                    Przygotowałem szczegółową dokumentację projektową i współpracowałem z zespołem developerskim podczas wdrażania nowego interfejsu.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Research Findings */}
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
                    <p className="text-gray-700">Pracownicy spędzali średnio 35% czasu na nawigację po systemie</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">78% użytkowników zgłaszało problemy z odnalezieniem potrzebnych funkcji</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Pracownicy obsługiwali średnio o 25% mniej klientów dziennie z powodu problemów z systemem</p>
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
                    <p className="text-gray-700">"Każdy moduł wygląda inaczej, przez co czuję się zagubiony" - typowa opinia pracowników</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Pracownicy terenowi czuli się wykluczeni, nie mogąc efektywnie korzystać z systemu poza biurem</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Nowi pracownicy potrzebowali średnio 6 tygodni, aby nauczyć się sprawnie korzystać z systemu</p>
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
                    src="https://static.wixstatic.com/media/9522e3_6536a470dd164b8bbeb80e44928a95a9~mv2.png" 
                    alt="Spójny system projektowy" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Spójny system projektowy</h3>
                <p className="text-gray-700">
                  Stworzyłem kompleksowy system projektowy z biblioteką komponentów, który zapewnił jednolity wygląd i zachowanie interfejsu we wszystkich modułach aplikacji.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_19a9e75937a949eb874690852d4a7bb9~mv2.png" 
                    alt="Uproszczona nawigacja" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Uproszczona nawigacja</h3>
                <p className="text-gray-700">
                  Zaprojektowałem intuicyjny system nawigacji z wyraźną hierarchią, co pozwoliło użytkownikom szybciej odnajdywać potrzebne funkcje i efektywniej wykonywać zadania.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png" 
                    alt="Zoptymalizowane przepływy pracy" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Zoptymalizowane przepływy pracy</h3>
                <p className="text-gray-700">
                  Przeanalizowałem i przeprojektowałem kluczowe ścieżki użytkownika, skupiając się na redukcji liczby kroków potrzebnych do wykonania najczęstszych zadań.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png" 
                    alt="Responsywny design" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Responsywny design</h3>
                <p className="text-gray-700">
                  Dostosowałem interfejs do pracy na różnych urządzeniach, co umożliwiło pracownikom terenowym efektywną obsługę klientów poza biurem.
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
                  <div className="text-blue-600 text-4xl font-bold mb-2">45%</div>
                  <h3 className="font-semibold mb-3">Szybsza nawigacja</h3>
                  <p className="text-gray-600 text-sm">
                    Pracownicy spędzają o 45% mniej czasu na odnajdywanie potrzebnych funkcji w systemie.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">30%</div>
                  <h3 className="font-semibold mb-3">Więcej obsługiwanych klientów</h3>
                  <p className="text-gray-600 text-sm">
                    Dzięki bardziej efektywnemu interfejsowi pracownicy mogą obsłużyć o 30% więcej klientów dziennie.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">2x</div>
                  <h3 className="font-semibold mb-3">Szybsze wdrożenie nowych pracowników</h3>
                  <p className="text-gray-600 text-sm">
                    Czas potrzebny na pełne przeszkolenie nowych pracowników skrócił się o połowę.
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
                      <p className="text-gray-700">Zwiększenie satysfakcji pracowników, co przełożyło się na niższą rotację</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Poprawa obsługi klienta dzięki szybszemu dostępowi do informacji</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Łatwiejsze wdrażanie nowych funkcji dzięki spójnemu systemowi projektowemu</p>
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
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Spójność zwiększa efektywność</h3>
                <p className="text-gray-700">
                  Jednolity system projektowy znacząco wpływa na szybkość uczenia się i efektywność pracy, zwłaszcza w złożonych aplikacjach biznesowych.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Włączenie użytkowników w proces</h3>
                <p className="text-gray-700">
                  Regularne konsultacje z pracownikami na każdym etapie projektu zapewniły, że końcowy produkt rzeczywiście odpowiada na ich potrzeby.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Równowaga między prostotą a funkcjonalnością</h3>
                <p className="text-gray-700">
                  Znalezienie odpowiedniego balansu między uproszczeniem interfejsu a zachowaniem wszystkich potrzebnych funkcji było kluczowe dla sukcesu projektu.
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
                Współpraca z Tomaszem była kluczowa dla sukcesu naszego projektu redesignu. Jego metodyczne podejście i głębokie zrozumienie potrzeb użytkowników pozwoliły nam stworzyć system, który nie tylko wygląda nowocześnie, ale przede wszystkim znacząco poprawił efektywność naszych pracowników.
              </p>
              <div className="flex items-center">
                <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center text-blue-600 font-bold text-xl">
                  KL
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold">Katarzyna Lewandowska</h4>
                  <p className="text-gray-600 text-sm">UX Lead, Islandzki Bank</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Poprzedni projekt: System konfiguracji urządzeń radiowych
              </Link>
              <Link to="/transplant-case-study" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                Następny projekt: System zarządzania transplantacjami <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BankAppCaseStudy;
