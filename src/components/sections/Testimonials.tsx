
import { FaQuoteLeft } from 'react-icons/fa';

interface TestimonialProps {
  quote: string;
  name: string;
  position: string;
  initials: string;
}

const TestimonialCard = ({ quote, name, position, initials }: TestimonialProps) => (
  <div className="bg-white p-8 rounded-lg shadow-md">
    <div className="text-blue-600 mb-4">
      <FaQuoteLeft className="text-2xl" />
    </div>
    <p className="italic mb-6 text-gray-600">{quote}</p>
    <div className="flex items-center">
      <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center text-blue-600 font-bold text-xl">
        {initials}
      </div>
      <div className="ml-4">
        <h4 className="font-semibold">{name}</h4>
        <p className="text-gray-600 text-sm">{position}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Tomasz wykazał się niezwykłą umiejętnością zrozumienia złożonych potrzeb naszych użytkowników i przekształcenia ich w intuicyjny, elegancki design. Jego praca znacząco poprawiła doświadczenie użytkowników naszej aplikacji, co przełożyło się na zwiększone zaangażowanie i satysfakcję klientów.",
      name: "Marek Kowalski",
      position: "Product Manager, Firma Telekomunikacyjna",
      initials: "MK"
    },
    {
      quote: "Współpraca z Tomaszem była prawdziwą przyjemnością. Jego metodyczne podejście do odkrywania potrzeb użytkowników i projektowania rozwiązań pomogło nam znacznie usprawnić nasz system zarządzania. Szczególnie doceniam jego umiejętność komunikacji i przekładania złożonych koncepcji na jasne i wykonalne projekty.",
      name: "Anna Nowak",
      position: "Dyrektor ds. Cyfryzacji, Instytucja Zdrowia",
      initials: "AN"
    },
    {
      quote: "Tomasz pomógł nam przekształcić naszą platformę e-commerce z przeciętnej w wyjątkową. Jego skupienie na potrzebach użytkowników i procesach biznesowych pozwoliło nam stworzyć system, który nie tylko wygląda świetnie, ale także znacząco zwiększył konwersję i zadowolenie klientów.",
      name: "Jan Wiśniewski",
      position: "CEO, Firma E-commerce",
      initials: "JW"
    },
    {
      quote: "Pracując z Tomaszem nad redesignem naszej aplikacji bankowej, byłam pod wrażeniem jego zdolności do syntezy złożonych wymagań regulacyjnych z nowoczesnym, przyjaznym dla użytkownika designem. Jego projekty spotkały się z entuzjastycznym przyjęciem zarówno przez naszych pracowników, jak i zarząd.",
      name: "Katarzyna Lewandowska",
      position: "UX Lead, Bank",
      initials: "KL"
    }
  ];

  return (
    <section id="referencje" className="section bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-blue-600">Co mówią moi klienci</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              position={testimonial.position}
              initials={testimonial.initials}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
