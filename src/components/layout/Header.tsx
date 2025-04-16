
import { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed w-full bg-white shadow-sm z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-blue-600">Tomasz Gnat</a>
        <nav className={`
          md:flex md:items-center md:space-x-10
          ${isMenuOpen 
            ? 'absolute top-16 right-6 bg-white shadow-lg p-4 rounded-lg flex flex-col space-y-4' 
            : 'hidden md:flex'}
        `}>
          <a href="#o-mnie" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.about')}</a>
          <a href="#expertise" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.expertise')}</a>
          <a href="#projekty" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.projects')}</a>
          <a href="#proces" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.process')}</a>
          <a href="#kontakt" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.contact')}</a>
          <LanguageSelector />
        </nav>
        <div className="md:hidden">
          <button 
            className="text-gray-600 hover:text-blue-600 focus:outline-none"
            onClick={toggleMenu}
          >
            <FaBars className="text-xl" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
