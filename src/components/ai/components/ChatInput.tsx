
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Loader2 } from 'lucide-react';

interface ChatInputProps {
  newMessage: string;
  setNewMessage: (message: string) => void;
  handleSendMessage: (e: React.FormEvent) => Promise<void>;
  isLoading: boolean;
  placeholder: string;
  sendButtonText: string;
  apiKey: string;
}

const ChatInput: React.FC<ChatInputProps> = ({
  newMessage,
  setNewMessage,
  handleSendMessage,
  isLoading,
  placeholder,
  sendButtonText,
  apiKey
}) => {
  return (
    <form onSubmit={handleSendMessage} className="flex w-full gap-2">
      <Input
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        placeholder={placeholder}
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
  );
};

export default ChatInput;
