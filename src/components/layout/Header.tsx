
import { useState, useEffect, useRef } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const isMobile = useIsMobile();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    // Close menu when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    // Close menu when window is resized to desktop size
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Close menu when a link is clicked
  const handleNavLinkClick = () => {
    if (isMobile) {
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed w-full bg-white shadow-sm z-50">
      <div className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
        <a href="#" className="text-xl sm:text-2xl font-bold text-blue-600">Tomasz Gnat</a>
        
        {/* Desktop Menu */}
        <nav className="hidden md:flex md:items-center md:space-x-8">
          <a href="#o-mnie" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.about')}</a>
          <a href="#expertise" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.expertise')}</a>
          <a href="#projekty" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.projects')}</a>
          <a href="#proces" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.process')}</a>
          <a href="#kontakt" className="text-gray-600 hover:text-blue-600 transition duration-300">{t('nav.contact')}</a>
          <LanguageSelector />
        </nav>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            className="text-gray-600 hover:text-blue-600 focus:outline-none p-2"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div 
          ref={menuRef}
          className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-fade-in"
        >
          <nav className="container mx-auto px-6 py-3 flex flex-col space-y-4">
            <a 
              href="#o-mnie" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100"
              onClick={handleNavLinkClick}
            >
              {t('nav.about')}
            </a>
            <a 
              href="#expertise" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100"
              onClick={handleNavLinkClick}
            >
              {t('nav.expertise')}
            </a>
            <a 
              href="#projekty" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100"
              onClick={handleNavLinkClick}
            >
              {t('nav.projects')}
            </a>
            <a 
              href="#proces" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100"
              onClick={handleNavLinkClick}
            >
              {t('nav.process')}
            </a>
            <a 
              href="#kontakt" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100"
              onClick={handleNavLinkClick}
            >
              {t('nav.contact')}
            </a>
            <div className="py-2">
              <LanguageSelector />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
