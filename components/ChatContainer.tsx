import React, { useState, useRef, useEffect } from 'react';
import { Message, Attachment } from '../types';
import { streamChatResponse } from '../services/geminiService';
import { MessageBubble } from './MessageBubble';
import { InputArea } from './InputArea';
import { Sparkles } from 'lucide-react';

export const ChatContainer: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string, attachment: Attachment | null) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      attachments: attachment ? [attachment] : undefined,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const botMessageId = (Date.now() + 1).toString();
      setMessages(prev => [
        ...prev,
        {
          id: botMessageId,
          role: 'model',
          text: '',
          timestamp: Date.now()
        }
      ]);

      const stream = streamChatResponse(messages, text, attachment);
      
      let fullText = '';
      for await (const chunk of stream) {
        if (chunk) {
          fullText += chunk;
          setMessages(prev => 
            prev.map(msg => 
              msg.id === botMessageId ? { ...msg, text: fullText } : msg
            )
          );
        }
      }

    } catch (error) {
      console.error("Failed to generate response", error);
      setMessages(prev => [
        ...prev.filter(m => m.text !== ''),
        {
          id: Date.now().toString(),
          role: 'model',
          text: 'Error: Connection to Analyst AI failed.',
          timestamp: Date.now(),
          isError: true
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#0a1a2f]">
      {/* Header */}
      <header className="flex-none p-4 border-b border-[#1f2937] bg-[#0a1a2f]/80 backdrop-blur-md sticky top-0 z-10 flex justify-between items-center">
         <div>
           <h2 className="text-xl font-bold text-white">AI Research Analyst</h2>
           <p className="text-xs text-[#6b7280]">Powered by MetaBrain Engine (Gemini 2.5)</p>
         </div>
      </header>

      {/* Messages Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-[#6b7280] gap-4 opacity-50">
            <Sparkles size={48} className="text-[#1f2937]" />
            <p className="text-lg font-medium">Ask the Analyst about DSE/CSE trends...</p>
          </div>
        ) : (
          <div className="flex flex-col max-w-4xl mx-auto">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      {/* Input Area */}
      <footer className="flex-none bg-[#0a1a2f] pt-4 border-t border-[#1f2937]">
        <InputArea onSend={handleSendMessage} isLoading={isLoading} />
      </footer>
    </div>
  );
};