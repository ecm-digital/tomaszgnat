
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  
  const languages = [
    { code: 'pl', name: 'Polski' },
    { code: 'en', name: 'English' },
    { code: 'de', name: 'Deutsch' },
    { code: 'ar', name: 'العربية' }
  ];
  
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  
  const selectLanguage = (code: 'pl' | 'en' | 'de' | 'ar') => {
    setLanguage(code);
    setIsOpen(false);
  };
  
  return (
    <div className="relative">
      <button 
        className="flex items-center text-gray-600 hover:text-blue-600 transition duration-300"
        onClick={toggleDropdown}
        aria-label="Select language"
      >
        <Globe className="w-5 h-5 mr-1" />
        <span className="uppercase">{language}</span>
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 py-2 w-32 bg-white rounded-lg shadow-lg z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition duration-300 ${
                language === lang.code ? 'text-blue-600 font-medium' : 'text-gray-700'
              }`}
              onClick={() => selectLanguage(lang.code as 'pl' | 'en' | 'de' | 'ar')}
            >
              {lang.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
