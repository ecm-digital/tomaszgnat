
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { ArrowLeft, ArrowRight, Check, Clock, Users, Lightbulb, Target, PencilRuler, BarChart, Share2, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const TransplantCaseStudy = () => {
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
                  <BreadcrumbPage>System zarządzania transplantacjami</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Hero Section */}
          <div className="mb-16">
            <Link to="/#projekty" className="inline-flex items-center text-blue-600 mb-6 hover:text-blue-800 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Powrót do projektów
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">System zarządzania transplantacjami</h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Projektowanie złożonego systemu do zarządzania procesami transplantacji dla instytucji opieki zdrowotnej, z uwzględnieniem specyficznych potrzeb medycznych i wysokich standardów użyteczności.
            </p>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <div className="bg-blue-50 p-1 rounded-lg">
              <img 
                src="https://static.wixstatic.com/media/9522e3_a5925c31f9bb4a3ea962533aad777543~mv2.png" 
                alt="System zarządzania transplantacjami - widok interfejsu" 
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
                    <p className="text-gray-600">Publiczna instytucja opieki zdrowotnej</p>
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
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Współpraca z ekspertami dziedzinowymi</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Design System</span>
                      <span className="bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-xs mr-2 mb-2">Dostępność cyfrowa</span>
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
                  Instytucja opieki zdrowotnej korzystała z przestarzałego systemu zarządzania procesami transplantacji, który był nieefektywny i podatny na błędy. Personel medyczny musiał korzystać z wielu oddzielnych systemów, a dane były rozproszone.
                </p>
                <p className="text-gray-700">
                  Proces transplantacji jest skomplikowany i wymaga precyzyjnej koordynacji wielu interesariuszy - od dawców i biorców, przez chirurgów, laborantów, aż po koordynatorów logistycznych. Brak zintegrowanego systemu prowadził do opóźnień i potencjalnych błędów.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Cel projektu</h3>
                <p className="text-gray-700 mb-4">
                  Zaprojektowanie zintegrowanego systemu zarządzania procesami transplantacji, który usprawni koordynację, poprawi bezpieczeństwo pacjentów i umożliwi efektywniejsze wykorzystanie narządów dostępnych do przeszczepu.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Integracja wszystkich etapów procesu transplantacji w jednym systemie</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Zapewnienie najwyższego poziomu bezpieczeństwa danych</p>
                  </div>
                  <div className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Dostosowanie interfejsu do potrzeb różnych grup użytkowników</p>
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
                System zarządzania transplantacjami jest krytycznym narzędziem w procesie ratowania życia. Koordynuje on skomplikowany łańcuch działań, od identyfikacji potencjalnych dawców, przez dopasowanie narządów do biorców, aż po logistykę transportu i sam zabieg przeszczepu.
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
                      <p>Koordynatorzy transplantacji - zarządzają całym procesem</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Lekarze i chirurdzy - oceniają zgodność i przeprowadzają zabiegi</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Personel laboratoryjny - przeprowadza badania zgodności tkankowej</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Logistycy - organizują transport narządów</p>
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
                      <p>Krytyczna czasowość - narządy mają ograniczony czas przydatności do przeszczepu</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Zgodność medyczna - precyzyjne dopasowanie dawcy i biorcy jest kluczowe</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p>Rozproszenie geograficzne - koordynacja między różnymi placówkami</p>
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
                  <h3 className="text-xl font-semibold mb-2">Badania kontekstowe</h3>
                  <p className="text-gray-700">
                    Przeprowadziłem wywiady z personelem medycznym, obserwowałem ich pracę i analizowałem istniejące procesy, aby zrozumieć specyficzne potrzeby różnych grup użytkowników.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">Mapowanie procesów</h3>
                  <p className="text-gray-700">
                    Stworzyłem szczegółowe mapy procesu transplantacji, identyfikując kluczowe punkty interakcji, wymagania informacyjne i potencjalne wąskie gardła.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">Projektowanie architektury informacji</h3>
                  <p className="text-gray-700">
                    Opracowałem strukturę systemu, zapewniającą intuicyjny dostęp do informacji i funkcji, odpowiednio dostosowaną do różnych ról użytkowników.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">4</div>
                  <h3 className="text-xl font-semibold mb-2">Projektowanie UI i design system</h3>
                  <p className="text-gray-700">
                    Stworzyłem spójny system projektowy, który zapewnia czytelność, łatwość użycia i dostępność, z uwzględnieniem specyficznych wymagań środowiska medycznego.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">5</div>
                  <h3 className="text-xl font-semibold mb-2">Prototypowanie i testowanie</h3>
                  <p className="text-gray-700">
                    Stworzyłem interaktywne prototypy i przeprowadziłem testy użyteczności z różnymi grupami użytkowników, aby zweryfikować i udoskonalić zaprojektowane rozwiązania.
                  </p>
                </div>
                <div>
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 mb-4">6</div>
                  <h3 className="text-xl font-semibold mb-2">Współpraca z zespołem deweloperskim</h3>
                  <p className="text-gray-700">
                    Ściśle współpracowałem z programistami, aby zapewnić wierne wdrożenie projektu, z szczególnym uwzględnieniem aspektów bezpieczeństwa i wydajności.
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
                    <p className="text-gray-700">Personel medyczny spędzał średnio 40% czasu na czynności administracyjne zamiast na opiekę nad pacjentami</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">15% narządów do przeszczepu było niewykorzystywanych z powodu opóźnień w procesie koordynacji</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Średni czas od identyfikacji narządu do rozpoczęcia przeszczepu wynosił 10 godzin, z czego 3 godziny stanowiły opóźnienia administracyjne</p>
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
                    <p className="text-gray-700">"Tracimy zbyt dużo czasu na komunikację między różnymi oddziałami i instytucjami" - opinia koordynatora transplantacji</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Personel zgłaszał frustrację z powodu braku dostępu do aktualnych informacji, szczególnie w krytycznych momentach procesu</p>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-600 w-5 h-5 mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Różne grupy użytkowników miały odmienne potrzeby informacyjne, a istniejący system nie oferował dostosowanych widoków</p>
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
                    src="https://static.wixstatic.com/media/9522e3_a5925c31f9bb4a3ea962533aad777543~mv2.png" 
                    alt="Zintegrowany panel zarządzania" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Zintegrowany panel zarządzania</h3>
                <p className="text-gray-700">
                  Zaprojektowałem centralny dashboard dostosowany do różnych ról użytkowników, zapewniający szybki dostęp do najważniejszych informacji i zadań, z wyraźnymi alertami dla krytycznych działań.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_f095698e771c4c3481f939784b398608~mv2.png" 
                    alt="System dopasowania dawców i biorców" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">System dopasowania dawców i biorców</h3>
                <p className="text-gray-700">
                  Stworzyłem intuicyjny interfejs do zarządzania listami oczekujących i dopasowywania dawców do biorców, z wizualną prezentacją stopnia zgodności i priorytetyzacją przypadków.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_4a940095fee64439b2c933537095a3f0~mv2.png" 
                    alt="Moduł logistyczny" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">Moduł logistyczny</h3>
                <p className="text-gray-700">
                  Zaprojektowałem system śledzenia transportu narządów w czasie rzeczywistym, z automatycznymi powiadomieniami dla wszystkich zaangażowanych stron i szybką identyfikacją potencjalnych opóźnień.
                </p>
              </div>
              
              <div>
                <div className="rounded-lg overflow-hidden mb-6 bg-blue-50">
                  <img 
                    src="https://static.wixstatic.com/media/9522e3_19a9e75937a949eb874690852d4a7bb9~mv2.png" 
                    alt="System komunikacji" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">System komunikacji</h3>
                <p className="text-gray-700">
                  Zintegrowałem bezpieczny, szybki system komunikacji między wszystkimi uczestnikami procesu, z możliwością udostępniania dokumentacji medycznej i konsultacji w czasie rzeczywistym.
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
                  <div className="text-blue-600 text-4xl font-bold mb-2">60%</div>
                  <h3 className="font-semibold mb-3">Mniej czasu na administrację</h3>
                  <p className="text-gray-600 text-sm">
                    Personel medyczny zredukował czas poświęcany na zadania administracyjne o 60%, co pozwoliło skupić się na opiece nad pacjentami.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">25%</div>
                  <h3 className="font-semibold mb-3">Więcej przeprowadzonych przeszczepów</h3>
                  <p className="text-gray-600 text-sm">
                    Dzięki lepszej koordynacji i redukcji opóźnień, liczba przeprowadzonych transplantacji wzrosła o 25%.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-blue-600 text-4xl font-bold mb-2">35%</div>
                  <h3 className="font-semibold mb-3">Szybszy proces transplantacji</h3>
                  <p className="text-gray-600 text-sm">
                    Średni czas od identyfikacji narządu do rozpoczęcia przeszczepu skrócił się o 35%.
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
                    Oprócz głównych rezultatów, wdrożenie nowego systemu przyniosło również:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Poprawa współpracy między różnymi instytucjami zaangażowanymi w proces transplantacji</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Lepsza dokumentacja procesu, co przełożyło się na łatwiejsze audyty i zgodność z regulacjami</p>
                    </li>
                    <li className="flex items-start">
                      <Check className="text-green-600 w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-gray-700">Zwiększenie satysfakcji personelu z używanych narzędzi, co wpłynęło na ogólną jakość pracy</p>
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
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Wartość wiedzy eksperckiej</h3>
                <p className="text-gray-700">
                  Ścisła współpraca z ekspertami dziedzinowymi była kluczowa dla zrozumienia złożoności procesu i zaprojektowania skutecznego rozwiązania.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Priorytetyzacja informacji</h3>
                <p className="text-gray-700">
                  W sytuacjach krytycznych czasowo, kluczowe jest zapewnienie szybkiego dostępu do najważniejszych informacji bez przeładowania interfejsu.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Znaczenie dostępności</h3>
                <p className="text-gray-700">
                  Projektowanie z myślą o dostępności nie tylko wspiera użytkowników z niepełnosprawnościami, ale generalnie poprawia użyteczność systemu dla wszystkich.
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
                Współpraca z Tomaszem była prawdziwą przyjemnością. Jego metodyczne podejście do odkrywania potrzeb użytkowników i projektowania rozwiązań pomogło nam znacznie usprawnić nasz system zarządzania transplantacjami. Szczególnie doceniam jego umiejętność komunikacji i przekładania złożonych koncepcji medycznych na jasne i wykonalne projekty.
              </p>
              <div className="flex items-center">
                <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center text-blue-600 font-bold text-xl">
                  AN
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold">Anna Nowak</h4>
                  <p className="text-gray-600 text-sm">Dyrektor ds. Cyfryzacji, Instytucja Zdrowia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <Link to="/bank-app-case-study" className="mb-4 sm:mb-0 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Poprzedni projekt: Aplikacja dla pracowników banku
              </Link>
              <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                Powrót do strony głównej <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TransplantCaseStudy;
