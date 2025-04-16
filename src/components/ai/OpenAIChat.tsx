
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from '@/components/ui/sonner';
import { Bot, User, Send, Loader2, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

// Mock OpenAI API response - in a real app, this would call the actual OpenAI API
const getOpenAIResponse = async (message: string, apiKey: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Simulate API delay
    setTimeout(() => {
      // Simple mock response based on message content
      if (!apiKey) {
        reject(new Error("API key is required"));
        return;
      }
      
      const lowerMessage = message.toLowerCase();
      
      if (lowerMessage.includes('design') || lowerMessage.includes('ux') || lowerMessage.includes('ui')) {
        resolve("Based on current UX/UI best practices, I recommend focusing on simplicity and user-centered design. Consider conducting user research to validate your assumptions and iterate based on feedback. Remember that good design solves problems rather than just looking beautiful.");
      } else if (lowerMessage.includes('project') || lowerMessage.includes('development')) {
        resolve("For your project development, I recommend breaking down the work into smaller, manageable tasks. Consider using agile methodologies to iterate quickly and get feedback early. Don't forget to document your process and decisions for future reference.");
      } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('showcase')) {
        resolve("When building your portfolio, focus on showcasing the process behind your work, not just the final product. Include case studies that highlight the problems you solved, your approach, and the outcomes. This will demonstrate your critical thinking and problem-solving abilities to potential clients or employers.");
      } else {
        resolve("I understand your question about " + message.substring(0, 20) + "... As an AI assistant, I can help with UX/UI design questions, project planning, portfolio development, and more. Could you provide more specific details about what you're looking for?");
      }
    }, 1500);
  });
};

// Message interface
interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const OpenAIChat: React.FC = () => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [apiKey, setApiKey] = useState('');
  const [isApiKeyDialogOpen, setIsApiKeyDialogOpen] = useState(false);
  
  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // Placeholder translations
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
      
  const initialMessageText = language === 'en'
    ? "Hello! I'm an advanced AI assistant powered by GPT. How can I help with your UX/UI design or project needs today?"
    : language === 'de'
      ? "Hallo! Ich bin ein fortschrittlicher KI-Assistent, der von GPT unterstützt wird. Wie kann ich Ihnen heute bei Ihren UX/UI-Design- oder Projektanforderungen helfen?"
      : "Cześć! Jestem zaawansowanym asystentem AI opartym na GPT. Jak mogę pomóc Ci dzisiaj w projektowaniu UX/UI lub potrzebach projektowych?";
      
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
  
  // Add initial message on component mount
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: '0',
        content: initialMessageText,
        sender: 'ai',
        timestamp: new Date()
      }]);
    }
    
    // Check if API key is in local storage
    const storedApiKey = localStorage.getItem('openai-api-key');
    if (storedApiKey) {
      setApiKey(storedApiKey);
    } else {
      // Show dialog if no API key is found
      setIsApiKeyDialogOpen(true);
    }
  }, [language]);
  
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
    
    // Add user message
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
      // Get AI response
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
  
  return (
    <>
      <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-t-lg">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            {language === 'en' 
              ? "ChatGPT Assistant" 
              : language === 'de' 
                ? "ChatGPT-Assistent" 
                : "Asystent ChatGPT"}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[400px] p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`flex items-start gap-2 max-w-[80%] ${
                      message.sender === 'user' 
                        ? 'bg-indigo-100 text-gray-800' 
                        : 'bg-gray-100 text-gray-800'
                    } p-3 rounded-lg`}
                  >
                    <div className={`rounded-full p-1 ${
                      message.sender === 'user' 
                        ? 'bg-indigo-200' 
                        : 'bg-gray-200'
                    }`}>
                      {message.sender === 'user' 
                        ? <User className="h-4 w-4 text-indigo-700" /> 
                        : <Bot className="h-4 w-4 text-gray-700" />}
                    </div>
                    <div>
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-lg flex items-center space-x-2 max-w-[80%]">
                    <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
                    <p className="text-sm text-gray-500">
                      {language === 'en' 
                        ? "Thinking..." 
                        : language === 'de' 
                          ? "Denken..." 
                          : "Myślenie..."}
                    </p>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="border-t p-4">
          <form onSubmit={handleSendMessage} className="flex w-full gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder={placeholderText}
              disabled={isLoading}
              className="flex-1"
            />
            <Button 
              type="submit" 
              size="sm" 
              disabled={isLoading || !newMessage.trim() || !apiKey}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  {sendButtonText}
                </>
              )}
            </Button>
          </form>
        </CardFooter>
      </Card>
      
      {/* API Key Dialog */}
      <Dialog open={isApiKeyDialogOpen} onOpenChange={setIsApiKeyDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{apiKeyDialogTitle}</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-gray-500 mb-4">
              {apiKeyDialogDescription}
            </p>
            <Textarea
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={apiKeyPlaceholder}
              className="w-full"
            />
          </div>
          <DialogFooter>
            <Button 
              onClick={handleSaveApiKey}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              {saveButtonText}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default OpenAIChat;
