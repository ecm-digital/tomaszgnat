
import { useState, useEffect, useRef } from 'react';
import { toast } from '@/components/ui/sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { Message } from '../types/chat';
import { getOpenAIResponse } from '../services/openai-service';

export const useOpenAIChat = () => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [apiKey, setApiKey] = useState('');
  const [isApiKeyDialogOpen, setIsApiKeyDialogOpen] = useState(false);
  
  const initialMessageText = language === 'en'
    ? "Hello! I'm an advanced AI assistant powered by GPT. How can I help with your UX/UI design or project needs today?"
    : language === 'de'
      ? "Hallo! Ich bin ein fortschrittlicher KI-Assistent, der von GPT unterstützt wird. Wie kann ich Ihnen heute bei Ihren UX/UI-Design- oder Projektanforderungen helfen?"
      : "Cześć! Jestem zaawansowanym asystentem AI opartym na GPT. Jak mogę pomóc Ci dzisiaj w projektowaniu UX/UI lub potrzebach projektowych?";
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: '0',
        content: initialMessageText,
        sender: 'ai',
        timestamp: new Date()
      }]);
    }
    
    const storedApiKey = localStorage.getItem('openai-api-key');
    if (storedApiKey) {
      setApiKey(storedApiKey);
    } else {
      setIsApiKeyDialogOpen(true);
    }
  }, [language, initialMessageText]);
  
  const handleSaveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('openai-api-key', apiKey);
      setIsApiKeyDialogOpen(false);
      toast.success(
        language === 'en'
          ? "API key saved successfully"
          : language === 'de'
            ? "API-Schlüssel erfolgreich gespeichert"
            : "Klucz API zapisany pomyślnie"
      );
    } else {
      toast.error(
        language === 'en'
          ? "Please enter a valid API key"
          : language === 'de'
            ? "Bitte geben Sie einen gültigen API-Schlüssel ein"
            : "Wprowadź prawidłowy klucz API"
      );
    }
  };
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim()) return;
    
    if (!apiKey) {
      setIsApiKeyDialogOpen(true);
      return;
    }
    
    const userMessage: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsLoading(true);
    
    try {
      const response = await getOpenAIResponse(newMessage, apiKey);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      let errorMsg = 
        language === 'en' 
          ? "Failed to get response" 
          : language === 'de' 
            ? "Antwort konnte nicht abgerufen werden" 
            : "Nie udało się uzyskać odpowiedzi";
            
      if (error instanceof Error) {
        errorMsg += `: ${error.message}`;
      }
      
      toast.error(errorMsg);
      
      if (!apiKey) {
        setIsApiKeyDialogOpen(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const getUITranslations = () => {
    const placeholderText = language === 'en' 
      ? "Type your message here..." 
      : language === 'de' 
        ? "Geben Sie Ihre Nachricht hier ein..." 
        : "Wpisz swoją wiadomość tutaj...";
        
    const sendButtonText = language === 'en' 
      ? "Send" 
      : language === 'de' 
        ? "Senden" 
        : "Wyślij";
        
    const apiKeyPlaceholder = language === 'en'
      ? "Enter your OpenAI API Key"
      : language === 'de'
        ? "Geben Sie Ihren OpenAI API-Schlüssel ein"
        : "Wprowadź swój klucz API OpenAI";
        
    const saveButtonText = language === 'en'
      ? "Save & Connect"
      : language === 'de'
        ? "Speichern & Verbinden"
        : "Zapisz i połącz";
        
    const apiKeyDialogTitle = language === 'en'
      ? "OpenAI API Key"
      : language === 'de'
        ? "OpenAI API-Schlüssel"
        : "Klucz API OpenAI";
        
    const apiKeyDialogDescription = language === 'en'
      ? "Enter your OpenAI API key to enable advanced AI capabilities. Your key is stored locally and is never sent to our servers."
      : language === 'de'
        ? "Geben Sie Ihren OpenAI API-Schlüssel ein, um erweiterte KI-Funktionen zu aktivieren. Ihr Schlüssel wird lokal gespeichert und niemals an unsere Server gesendet."
        : "Wprowadź swój klucz API OpenAI, aby odblokować zaawansowane funkcje AI. Twój klucz jest przechowywany lokalnie i nigdy nie jest wysyłany na nasze serwery.";

    return {
      placeholderText,
      sendButtonText,
      apiKeyPlaceholder,
      saveButtonText,
      apiKeyDialogTitle,
      apiKeyDialogDescription
    };
  };

  return {
    messages,
    newMessage,
    setNewMessage,
    isLoading,
    apiKey,
    setApiKey,
    isApiKeyDialogOpen,
    setIsApiKeyDialogOpen,
    messagesEndRef,
    handleSaveApiKey,
    handleSendMessage,
    getUITranslations
  };
};
