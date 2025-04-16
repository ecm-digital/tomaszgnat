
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
  const { language } = useLanguage();
  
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
      description: "Współpracuję z zespołami developerskymi przy wdrażaniu rozwiązań. Po uruchomieniu zbieram dane, monitoruję wyniki i wprowadzam iteracyjne ulepszenia w oparciu o rzeczywiste użytkowanie."
    }
  ];

  return (
    <section id="proces" className="section bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">
          {language === 'en' ? 'My Process' : 'Mój proces'}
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
