
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sparkles, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import ApiKeyDialog from './components/ApiKeyDialog';
import { useOpenAIChat } from './hooks/useOpenAIChat';

const OpenAIChat: React.FC = () => {
  const { language } = useLanguage();
  const {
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
  } = useOpenAIChat();

  const {
    placeholderText,
    sendButtonText,
    apiKeyPlaceholder,
    saveButtonText,
    apiKeyDialogTitle,
    apiKeyDialogDescription
  } = getUITranslations();
  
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
                <ChatMessage key={message.id} message={message} />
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
          <ChatInput 
            newMessage={newMessage}
            setNewMessage={setNewMessage}
            handleSendMessage={handleSendMessage}
            isLoading={isLoading}
            placeholder={placeholderText}
            sendButtonText={sendButtonText}
            apiKey={apiKey}
          />
        </CardFooter>
      </Card>
      
      <ApiKeyDialog 
        isOpen={isApiKeyDialogOpen}
        setIsOpen={setIsApiKeyDialogOpen}
        apiKey={apiKey}
        setApiKey={setApiKey}
        handleSaveApiKey={handleSaveApiKey}
        title={apiKeyDialogTitle}
        description={apiKeyDialogDescription}
        placeholder={apiKeyPlaceholder}
        saveButtonText={saveButtonText}
      />
    </>
  );
};

export default OpenAIChat;
