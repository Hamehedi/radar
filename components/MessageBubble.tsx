import React from 'react';
import { Message } from '../types';
import { User, Bot, AlertCircle } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.isError;

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-3 items-start`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-[#374151] ${
          isUser ? 'bg-[#1f2937] text-[#ff6633]' : isError ? 'bg-red-900/50 text-red-500' : 'bg-[#ff6633] text-white'
        }`}>
          {isUser ? <User size={16} /> : isError ? <AlertCircle size={16} /> : <Bot size={16} />}
        </div>

        {/* Content Bubble */}
        <div className={`flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed whitespace-pre-wrap border ${
            isError 
              ? 'bg-red-900/20 text-red-200 border-red-900/50' 
              : isUser 
                ? 'bg-[#1f2937] text-slate-200 border-[#374151] rounded-tr-sm' 
                : 'bg-[#112240] text-slate-300 border-[#1f2937] rounded-tl-sm'
          }`}>
            {message.text}
          </div>

          {/* Attachments */}
          {message.attachments && message.attachments.map((att, index) => (
            <div key={index} className="mt-1 overflow-hidden rounded-lg border border-[#374151] shadow-sm max-w-[200px]">
              <img 
                src={`data:${att.mimeType};base64,${att.data}`} 
                alt="Attachment" 
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
          
          {/* Timestamp */}
          <span className="text-xs text-[#6b7280] px-1">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

      </div>
    </div>
  );
};