
import { useState, useEffect, useRef } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const isMobile = useIsMobile();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavLinkClick = () => {
    if (isMobile) {
      setIsMenuOpen(false);
    }
  };

  const headerClasses = scrolled 
    ? "fixed w-full bg-white shadow-md z-50 transition-all duration-300" 
    : "fixed w-full bg-white shadow-sm z-50 transition-all duration-300";

  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl sm:text-2xl font-bold text-blue-600 hover-bright">Tomasz Gnat</Link>
        
        <nav className="hidden md:flex md:items-center md:space-x-8">
          <a href="#o-mnie" className="animate-link">{t('nav.about')}</a>
          <a href="#expertise" className="animate-link">{t('nav.expertise')}</a>
          <a href="#proces" className="animate-link">{t('nav.process')}</a>
          <a href="#freelance" className="animate-link">{t('nav.freelance')}</a>
          <a href="#projekty" className="animate-link">{t('nav.projects')}</a>
          <a href="#kontakt" className="animate-link">{t('nav.contact')}</a>
          <LanguageSelector />
        </nav>
        
        <div className="md:hidden">
          <button 
            className="text-gray-600 hover:text-blue-600 focus:outline-none p-2 hover-scale"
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
      
      {isMenuOpen && (
        <div ref={menuRef} className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-fade-in">
          <nav className="container mx-auto px-6 py-3 flex flex-col space-y-4">
            <a 
              href="#o-mnie" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100 hover-lift"
              onClick={handleNavLinkClick}
            >
              {t('nav.about')}
            </a>
            <a 
              href="#expertise" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100 hover-lift"
              onClick={handleNavLinkClick}
            >
              {t('nav.expertise')}
            </a>
            <a 
              href="#proces" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100 hover-lift"
              onClick={handleNavLinkClick}
            >
              {t('nav.process')}
            </a>
            <a 
              href="#freelance" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100 hover-lift"
              onClick={handleNavLinkClick}
            >
              {t('nav.freelance')}
            </a>
            <a 
              href="#projekty" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100 hover-lift"
              onClick={handleNavLinkClick}
            >
              {t('nav.projects')}
            </a>
            <a 
              href="#kontakt" 
              className="text-gray-600 hover:text-blue-600 transition duration-300 py-2 border-b border-gray-100 hover-lift"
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
