
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from '@/components/ui/sonner';
import { Bot, User, Send, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Simulated AI responses based on keywords
const getAIResponse = (message: string, language: string): Promise<string> => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      const lowerMessage = message.toLowerCase();
      
      // English responses
      if (language === 'en') {
        if (lowerMessage.includes('project') || lowerMessage.includes('help')) {
          resolve("I'd be happy to help with your project! Could you tell me more about your goals and requirements?");
        } else if (lowerMessage.includes('design') || lowerMessage.includes('ux')) {
          resolve("For your design needs, I recommend focusing on user-centered approaches. Could you share more about your target audience?");
        } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('showcase')) {
          resolve("Building a portfolio is crucial. I can help you highlight your best work and create a compelling narrative around your projects.");
        } else {
          resolve("Thank you for your message. I'm here to help with your UX/UI design and discovery needs. Could you provide more details about what you're looking for?");
        }
      } 
      // German responses
      else if (language === 'de') {
        if (lowerMessage.includes('projekt') || lowerMessage.includes('hilfe')) {
          resolve("Ich helfe gerne bei Ihrem Projekt! Können Sie mir mehr über Ihre Ziele und Anforderungen erzählen?");
        } else if (lowerMessage.includes('design') || lowerMessage.includes('ux')) {
          resolve("Für Ihre Design-Anforderungen empfehle ich nutzerzentrierte Ansätze. Können Sie mehr über Ihre Zielgruppe mitteilen?");
        } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('showcase')) {
          resolve("Der Aufbau eines Portfolios ist entscheidend. Ich kann Ihnen helfen, Ihre beste Arbeit hervorzuheben und eine überzeugende Erzählung rund um Ihre Projekte zu erstellen.");
        } else {
          resolve("Vielen Dank für Ihre Nachricht. Ich bin hier, um Ihnen bei Ihren UX/UI-Design- und Discovery-Bedürfnissen zu helfen. Könnten Sie weitere Details zu Ihren Anforderungen angeben?");
        }
      } 
      // Polish responses
      else {
        if (lowerMessage.includes('projekt') || lowerMessage.includes('pomoc')) {
          resolve("Z przyjemnością pomogę przy Twoim projekcie! Czy mógłbyś powiedzieć więcej o swoich celach i wymaganiach?");
        } else if (lowerMessage.includes('design') || lowerMessage.includes('ux')) {
          resolve("Dla Twoich potrzeb projektowych zalecam podejście zorientowane na użytkownika. Czy możesz podzielić się informacjami o swojej grupie docelowej?");
        } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('showcase')) {
          resolve("Budowanie portfolio jest kluczowe. Mogę pomóc Ci wyróżnić Twoje najlepsze prace i stworzyć przekonującą narrację wokół Twoich projektów.");
        } else {
          resolve("Dziękuję za Twoją wiadomość. Jestem tutaj, aby pomóc w projektowaniu UX/UI i procesie discovery. Czy możesz podać więcej szczegółów na temat tego, czego szukasz?");
        }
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

const AIChat: React.FC = () => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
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
    ? "Hello! I'm Tomasz's AI assistant. How can I help you with your UX/UI design or discovery needs today?"
    : language === 'de'
      ? "Hallo! Ich bin Tomasz' KI-Assistent. Wie kann ich Ihnen heute bei Ihren UX/UI-Design- oder Discovery-Bedürfnissen helfen?"
      : "Cześć! Jestem asystentem AI Tomasza. Jak mogę pomóc Ci dzisiaj w projektowaniu UX/UI lub potrzebach discovery?";
      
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
  }, [language]);
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim()) return;
    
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
      const response = await getAIResponse(newMessage, language);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      toast.error(
        language === 'en' 
          ? "Failed to get response" 
          : language === 'de' 
            ? "Antwort konnte nicht abgerufen werden" 
            : "Nie udało się uzyskać odpowiedzi"
      );
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="bg-purple-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          {language === 'en' 
            ? "AI Chat Assistant" 
            : language === 'de' 
              ? "KI-Chat-Assistent" 
              : "Asystent Czatu AI"}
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
                      ? 'bg-purple-100 text-gray-800' 
                      : 'bg-gray-100 text-gray-800'
                  } p-3 rounded-lg`}
                >
                  <div className={`rounded-full p-1 ${
                    message.sender === 'user' 
                      ? 'bg-purple-200' 
                      : 'bg-gray-200'
                  }`}>
                    {message.sender === 'user' 
                      ? <User className="h-4 w-4 text-purple-700" /> 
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
                  <Loader2 className="h-4 w-4 animate-spin text-purple-600" />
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
            disabled={isLoading || !newMessage.trim()}
            className="bg-purple-600 hover:bg-purple-700"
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
  );
};

export default AIChat;
