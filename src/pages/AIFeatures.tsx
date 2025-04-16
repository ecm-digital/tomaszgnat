
import React from 'react';
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AIFeaturesSection from "../components/sections/AIFeatures";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";

const AIFeaturesPage = () => {
  const { language } = useLanguage();
  
  const pageTitle = language === 'en' 
    ? "AI Features" 
    : language === 'de' 
      ? "KI-Funktionen" 
      : "Funkcje AI";

  const pageDescription = language === 'en'
    ? "Advanced AI tools for UX/UI design and project planning"
    : language === 'de'
      ? "Fortschrittliche KI-Tools für UX/UI-Design und Projektplanung"
      : "Zaawansowane narzędzia AI do projektowania UX/UI i planowania projektów";

  return (
    <div className="bg-white">
      <Helmet>
        <title>{pageTitle} | Tomasz Gnat</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="AI Features, UX/UI Design, Portfolio Navigator, Design Brief Generator" />
      </Helmet>
      <Header />
      <div className="pt-24 pb-10 bg-gray-50">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-center mb-2">{pageTitle}</h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            {pageDescription}
          </p>
        </div>
      </div>
      <AIFeaturesSection />
      <Footer />
    </div>
  );
};

export default AIFeaturesPage;
