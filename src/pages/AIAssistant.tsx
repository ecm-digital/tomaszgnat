
import React from 'react';
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AIAssistantSection from "../components/sections/AIAssistant";
import { useLanguage } from "@/contexts/LanguageContext";

const AIAssistantPage = () => {
  const { language } = useLanguage();
  
  const pageTitle = language === 'en' 
    ? "AI Assistant" 
    : language === 'de' 
      ? "KI-Assistent" 
      : "Asystent AI";

  return (
    <div className="bg-white">
      <Header />
      <div className="pt-24 pb-10 bg-gray-50">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold text-center mb-2">{pageTitle}</h1>
        </div>
      </div>
      <AIAssistantSection />
      <Footer />
    </div>
  );
};

export default AIAssistantPage;
