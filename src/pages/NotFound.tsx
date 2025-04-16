import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center py-20">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4 text-blue-600">404</h1>
          <p className="text-2xl text-gray-600 mb-6">Strona nie znaleziona</p>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">Przepraszamy, ale strona której szukasz nie istnieje lub została przeniesiona.</p>
          <a href="/" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300 inline-block">
            Wróć do strony głównej
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
