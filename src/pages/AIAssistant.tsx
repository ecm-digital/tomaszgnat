
import React from 'react';
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AIAssistantSection from "../components/sections/AIAssistant";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet";

const AIAssistantPage = () => {
  const { language } = useLanguage();
  
  const pageTitle = language === 'en' 
    ? "AI & ChatGPT Assistant" 
    : language === 'de' 
      ? "KI & ChatGPT-Assistent" 
      : "Asystent AI & ChatGPT";

  const pageDescription = language === 'en'
    ? "Interactive AI assistant with ChatGPT integration for UX/UI design and discovery process"
    : language === 'de'
      ? "Interaktiver KI-Assistent mit ChatGPT-Integration für UX/UI-Design und Discovery-Prozess"
      : "Interaktywny asystent AI z integracją ChatGPT do projektowania UX/UI i procesu discovery";

  return (
    <div className="bg-white">
      <Helmet>
        <title>{pageTitle} | Tomasz Gnat</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="ChatGPT, OpenAI, AI Assistant, UX/UI Design, Project Analysis" />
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
      <AIAssistantSection />
      <Footer />
    </div>
  );
};

export default AIAssistantPage;
