import { useLanguage } from '@/contexts/LanguageContext';

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  quote?: string;
}

const ProcessStep = ({ number, title, description, quote }: ProcessStepProps) => (
  <div className="process-step pb-12 relative pl-8">
    <div className="absolute top-[7px] left-0 w-[15px] h-[15px] rounded-full bg-blue-600"></div>
    {/* Vertical line for all but the last item */}
    <div className="absolute top-[22px] left-[7px] w-[1px] h-[calc(100%-15px)] bg-gray-300"></div>
    <h3 className="text-xl font-semibold mb-2">{number}. {title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    {quote && (
      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-800 italic">{quote}</p>
      </div>
    )}
  </div>
);

const Process = () => {
  const { t, language } = useLanguage();
  
  const steps = language === 'en' ? [
    {
      number: "1",
      title: "Understanding",
      description: "I begin by focusing on a deep understanding of the problem, user needs, and business goals. I conduct interviews, analyze data, and uncover key insights.",
      quote: "\"Taking time to thoroughly understand the problem is half the battle in product design.\""
    },
    {
      number: "2",
      title: "Definition",
      description: "I define clear project goals, key user paths, and success metrics. I create personas and user experience maps to better understand their needs and pain points."
    },
    {
      number: "3",
      title: "Ideation",
      description: "I generate diverse ideas and solutions. I use creative techniques such as brainstorming, sketching, and co-design workshops with stakeholders and the product team."
    },
    {
      number: "4",
      title: "Prototyping",
      description: "I transform ideas into tangible prototypes with varying levels of detail - from sketches and wireframes to interactive mockups. This helps quickly visualize and evaluate solutions."
    },
    {
      number: "5",
      title: "Testing",
      description: "I verify prototypes with real users through usability tests, interviews, and other research methods. I collect valuable feedback and identify areas for improvement."
    },
    {
      number: "6",
      title: "Implementation & Iteration",
      description: "I collaborate with development teams to implement solutions. After launch, I collect data, monitor results, and make iterative improvements based on actual usage."
    }
  ] : language === 'de' ? [
    {
      number: "1",
      title: "Verständnis",
      description: "Ich beginne damit, mich auf ein tiefes Verständnis des Problems, der Benutzerbedürfnisse und der Geschäftsziele zu konzentrieren. Ich führe Interviews, analysiere Daten und decke wichtige Erkenntnisse auf.",
      quote: "\"Die Zeit zu nehmen, um das Problem gründlich zu verstehen, ist die halbe Miete beim Produktdesign.\""
    },
    {
      number: "2",
      title: "Definition",
      description: "Ich definiere klare Projektziele, wichtige Benutzerpfade und Erfolgsmetriken. Ich erstelle Personas und Karten der Benutzererfahrung, um ihre Bedürfnisse und Schmerzpunkte besser zu verstehen."
    },
    {
      number: "3",
      title: "Ideenfindung",
      description: "Ich generiere vielfältige Ideen und Lösungen. Ich verwende kreative Techniken wie Brainstorming, Skizzieren und Co-Design-Workshops mit Stakeholdern und dem Produktteam."
    },
    {
      number: "4",
      title: "Prototyping",
      description: "Ich verwandle Ideen in greifbare Prototypen mit unterschiedlichen Detailgraden - von Skizzen und Wireframes bis hin zu interaktiven Mockups. Dies hilft, Lösungen schnell zu visualisieren und zu bewerten."
    },
    {
      number: "5",
      title: "Testen",
      description: "Ich überprüfe Prototypen mit echten Benutzern durch Usability-Tests, Interviews und andere Forschungsmethoden. Ich sammle wertvolles Feedback und identifiziere Verbesserungsbereiche."
    },
    {
      number: "6",
      title: "Implementierung & Iteration",
      description: "Ich arbeite mit Entwicklungsteams zusammen, um Lösungen zu implementieren. Nach dem Start sammle ich Daten, überwache Ergebnisse und nehme iterative Verbesserungen auf Basis der tatsächlichen Nutzung vor."
    }
  ] : language === 'ar' ? [
    {
      number: "1",
      title: "الفهم",
      description: "أبدأ بالتركيز على فهم عميق للمشكلة واحتياجات المستخدم وأهداف العمل. أجري المقابلات وأحلل البيانات وأكشف عن الرؤى الرئيسية.",
      quote: "\"إن تخصيص الوقت لفهم المشكلة جيدًا هو نصف المعركة في تصميم المنتج.\""
    },
    {
      number: "2",
      title: "التعريف",
      description: "أحدد أهداف المشروع الواضحة ومسارات المستخدم الرئيسية ومقاييس النجاح. أقوم بإنشاء شخصيات المستخدم وخرائط تجربة المستخدم لفهم احتياجاتهم ونقاط الألم بشكل أفضل."
    },
    {
      number: "3",
      title: "توليد الأفكار",
      description: "أقوم بتوليد أفكار وحلول متنوعة. أستخدم تقنيات إبداعية مثل العصف الذهني والرسم التخطيطي وورش عمل التصميم المشترك مع أصحاب المصلحة وفريق المنتج."
    },
    {
      number: "4",
      title: "النماذج الأولية",
      description: "أقوم بتحويل الأفكار إلى نماذج أولية ملموسة بمستويات متفاوتة من التفاصيل - من الرسومات التخطيطية والإطارات السلكية إلى النماذج التفاعلية. يساعد هذا في تصور الحلول وتقييمها بسرعة."
    },
    {
      number: "5",
      title: "الاختبار",
      description: "أتحقق من النماذج الأولية مع مستخدمين حقيقيين من خلال اختبارات قابلية الاستخدام والمقابلات وطرق البحث الأخرى. أجمع ملاحظات قيمة وأحدد مجالات التحسين."
    },
    {
      number: "6",
      title: "التنفيذ والتكرار",
      description: "أتعاون مع فرق التطوير لتنفيذ الحلول. بعد الإطلاق، أجمع البيانات وأراقب النتائج وأجري تحسينات تكرارية بناءً على الاستخدام الفعلي."
    }
  ] : [
    {
      number: "1",
      title: "Zrozumienie",
      description: "Na początku skupiam się na dogłębnym zrozumieniu problemu, potrzeb użytkowników i celów biznesowych. Prowadzę wywiady, analizuję dane i odkrywam kluczowe spostrzeżenia.",
      quote: "\"Poświęcenie czasu na gruntowne zrozumienie problemu to połowa sukcesu w projektowaniu produktu.\""
    },
    {
      number: "2",
      title: "Definicja",
      description: "Definiuję jasne cele projektu, kluczowe ścieżki użytkownika i metryki sukcesu. Tworzę persony i mapy doświadczeń użytkownika, aby lepiej zrozumieć ich potrzeby i bolączki."
    },
    {
      number: "3",
      title: "Ideacja",
      description: "Generuję różnorodne pomysły i rozwiązania. Stosuję techniki kreatywne, takie jak burza mózgów, szkicowanie i warsztaty współprojektowania z interesariuszami i zespołem produktowym."
    },
    {
      number: "4",
      title: "Prototypowanie",
      description: "Przekształcam pomysły w namacalne prototypy różnego poziomu szczegółowości - od szkiców i wireframów po interaktywne makiety. To pomaga szybko wizualizować i oceniać rozwiązania."
    },
    {
      number: "5",
      title: "Testowanie",
      description: "Weryfikuję prototypy z rzeczywistymi użytkownikami poprzez testy użyteczności, wywiady i inne metody badawcze. Zbieram cenny feedback i identyfikuję obszary do poprawy."
    },
    {
      number: "6",
      title: "Wdrożenie i iteracja",
      description: "Współpracuję z zespołami developerskimi przy wdrażaniu rozwiązań. Po uruchomieniu zbieram dane, monitoruję wyniki i wprowadzam iteracyjne ulepszenia w oparciu o rzeczywiste użytkowanie."
    }
  ];

  return (
    <section id="proces" className="section bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {t('process.title')}
        </h2>
        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              number={step.number}
              title={step.title}
              description={step.description}
              quote={step.quote}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
