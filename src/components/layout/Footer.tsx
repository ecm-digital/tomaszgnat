
import { FaLinkedin, FaTwitter, FaDribbble, FaMedium } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { Bot, BadgeCheck, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const { t, language } = useLanguage();
  
  const aiAssistantsText = (language === 'en' 
    ? "AI Assistants" 
    : language === 'de' 
      ? "KI-Assistenten" 
      : "Asystenci AI");
  
  const aiFeaturesText = language === 'en'
    ? "AI Features"
    : language === 'de'
      ? "KI-Funktionen"
      : "Funkcje AI";
  
  const freelanceServicesText = language === 'en'
    ? "Freelance Services"
    : language === 'de'
      ? "Freelance-Dienste"
      : "Usługi Freelancerskie";
  
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold">Tomasz Gnat</h2>
            <p className="text-gray-400">Product Designer & Discovery Consultant</p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://linkedin.com/in/tomaszgnat" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition duration-300">
              <FaLinkedin className="text-xl" />
            </a>
            <a href="https://twitter.com/tomaszgnat" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition duration-300">
              <FaTwitter className="text-xl" />
            </a>
            <a href="https://dribbble.com/tomaszgnat" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition duration-300">
              <FaDribbble className="text-xl" />
            </a>
            <a href="https://medium.com/@tomaszgnat" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition duration-300">
              <FaMedium className="text-xl" />
            </a>
          </div>
        </div>
        
        <hr className="border-gray-800 my-8" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-400 mb-2">kontakt@tomaszgnat.com</p>
            <p className="text-gray-400">+48 535 330 323</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#services" className="hover:text-white transition duration-300">UX/UI Design</a></li>
              <li><a href="#expertise" className="hover:text-white transition duration-300">Discovery Process</a></li>
              <li><a href="#process" className="hover:text-white transition duration-300">Design Systems</a></li>
              <li>
                <Link 
                  to="/freelance-services" 
                  className="hover:text-white transition duration-300 flex items-center"
                >
                  <Briefcase className="w-4 h-4 mr-2" /> 
                  {freelanceServicesText}
                  <BadgeCheck 
                    className="w-4 h-4 ml-2 text-blue-400" 
                    strokeWidth={2.5} 
                  />
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="text-gray-400 space-y-2">
              <li>
                <Link 
                  to="/ai-assistant" 
                  className="hover:text-white transition duration-300 flex items-center"
                >
                  <Bot className="w-4 h-4 mr-2" /> 
                  {aiAssistantsText}
                  <BadgeCheck 
                    className="w-4 h-4 ml-2 text-blue-400" 
                    strokeWidth={2.5} 
                  />
                </Link>
              </li>
              <li><a href="#projects" className="hover:text-white transition duration-300">Case Studies</a></li>
              <li><a href="#about" className="hover:text-white transition duration-300">About Me</a></li>
            </ul>
          </div>
        </div>
        
        <div className="text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Tomasz Gnat. {t('footer.copyright')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
