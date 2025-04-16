
import React from 'react';
import { Bot, User } from 'lucide-react';
import { Message } from '../types/chat';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div 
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
  );
};

export default ChatMessage;
