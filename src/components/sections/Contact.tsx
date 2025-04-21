import { FaEnvelope, FaPhone, FaLinkedin } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  link: string;
  href: string;
}

const ContactCard = ({ icon, title, link, href }: ContactCardProps) => (
  <div className="bg-white bg-opacity-10 p-6 rounded-lg hover-lift transition-all duration-300 hover:bg-opacity-15 hover:shadow-lg">
    <div className="text-blue-100 mb-4 text-4xl flex justify-center icon-container">
      {icon}
    </div>
    <h3 className="font-semibold mb-2 text-center">{title}</h3>
    <a href={href} 
       target={href.startsWith('http') ? "_blank" : undefined}
       rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
       className="text-white hover:text-blue-200 transition duration-300 block text-center hover-bright">
      {link}
    </a>
  </div>
);

const Contact = () => {
  const { t } = useLanguage();
  
  const contactMethods = [
    {
      icon: <FaEnvelope />,
      title: t('contact.email'),
      link: "kontakt@tomaszgnat.com",
      href: "mailto:kontakt@tomaszgnat.com"
    },
    {
      icon: <FaPhone />,
      title: t('contact.phone'),
      link: "+48 535 330 323",
      href: "tel:+48535330323"
    },
    {
      icon: <FaLinkedin />,
      title: t('contact.linkedin'),
      link: "linkedin.com/in/tomaszgnat",
      href: "https://linkedin.com/in/tomaszgnat"
    }
  ];

  return (
    <section id="kontakt" className="section bg-blue-600 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in">{t('contact.title')}</h2>
            <p className="text-lg md:text-xl mb-0 animate-fade-in max-w-3xl mx-auto" style={{ animationDelay: '100ms' }}>{t('contact.description')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
        </div>
      </div>
    </section>
  );
};

export default Contact;
