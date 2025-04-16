
import { FaLinkedin, FaTwitter, FaDribbble, FaMedium } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  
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
        
        <div className="text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Tomasz Gnat. {t('footer.copyright')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
