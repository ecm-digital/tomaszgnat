
import { useState } from 'react';
import { FaBars } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed w-full bg-white shadow-sm z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-blue-600">Tomasz Gnat</a>
        <nav className={`
          md:flex md:space-x-10
          ${isMenuOpen 
            ? 'absolute top-16 right-6 bg-white shadow-lg p-4 rounded-lg flex flex-col space-y-4' 
            : 'hidden'}
        `}>
          <a href="#o-mnie" className="text-gray-600 hover:text-blue-600 transition duration-300">O mnie</a>
          <a href="#expertise" className="text-gray-600 hover:text-blue-600 transition duration-300">Expertise</a>
          <a href="#projekty" className="text-gray-600 hover:text-blue-600 transition duration-300">Projekty</a>
          <a href="#proces" className="text-gray-600 hover:text-blue-600 transition duration-300">Proces</a>
          <a href="#referencje" className="text-gray-600 hover:text-blue-600 transition duration-300">Referencje</a>
          <a href="#kontakt" className="text-gray-600 hover:text-blue-600 transition duration-300">Kontakt</a>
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
