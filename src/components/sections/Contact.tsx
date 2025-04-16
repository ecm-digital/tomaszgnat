
import { FaEnvelope, FaPhone, FaLinkedin } from 'react-icons/fa';

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  link: string;
  href: string;
}

const ContactCard = ({ icon, title, link, href }: ContactCardProps) => (
  <div className="bg-white bg-opacity-10 p-6 rounded-lg">
    <div className="text-white mb-4 text-3xl flex justify-center">
      {icon}
    </div>
    <h3 className="font-semibold mb-2 text-center">{title}</h3>
    <a href={href} 
       target={href.startsWith('http') ? "_blank" : undefined}
       rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
       className="text-white hover:text-blue-200 transition duration-300 block text-center">
      {link}
    </a>
  </div>
);

const Contact = () => {
  const contactMethods = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      link: "kontakt@tomaszgnat.com",
      href: "mailto:kontakt@tomaszgnat.com"
    },
    {
      icon: <FaPhone />,
      title: "Telefon",
      link: "+48 123 456 789",
      href: "tel:+48123456789"
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      link: "linkedin.com/in/tomaszgnat",
      href: "https://linkedin.com/in/tomaszgnat"
    }
  ];

  return (
    <section id="kontakt" className="section bg-blue-600 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Rozpocznijmy współpracę</h2>
          <p className="text-lg mb-8">Jeśli szukasz doświadczonego projektanta produktu, który pomoże Ci przekształcić Twoje pomysły w wyjątkowe doświadczenia cyfrowe, skontaktuj się ze mną. Wspólnie stworzymy produkt, który zachwaci Twoich użytkowników i spełni cele biznesowe.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {contactMethods.map((method, index) => (
              <ContactCard
                key={index}
                icon={method.icon}
                title={method.title}
                link={method.link}
                href={method.href}
              />
            ))}
          </div>
          
          <a href="mailto:kontakt@tomaszgnat.com" className="inline-block bg-white text-blue-600 font-medium py-3 px-8 rounded-lg hover:bg-blue-50 transition duration-300">
            Napisz do mnie
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
