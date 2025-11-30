import React, { useState, useRef, ChangeEvent, KeyboardEvent } from 'react';
import { Send, Paperclip, X } from 'lucide-react';
import { Attachment } from '../types';

interface InputAreaProps {
  onSend: (text: string, attachment: Attachment | null) => void;
  isLoading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSend, isLoading }) => {
  const [text, setText] = useState('');
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if ((!text.trim() && !attachment) || isLoading) return;
    onSend(text, attachment);
    setText('');
    setAttachment(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Only image files are supported in this demo.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      
      setAttachment({
        mimeType: file.type,
        data: base64Data
      });
    };
    reader.readAsDataURL(file);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachment = () => {
    setAttachment(null);
  };

  const handleInput = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 150)}px`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-6">
      <div className="bg-[#1f2937] rounded-2xl shadow-xl border border-[#374151] overflow-hidden relative p-2 flex flex-col gap-2">
        
        {attachment && (
          <div className="flex items-center gap-3 p-2 bg-[#112240] rounded-lg mx-2 mt-2 w-fit relative group border border-[#374151]">
            <div className="w-12 h-12 rounded overflow-hidden border border-[#374151]">
              <img 
                src={`data:${attachment.mimeType};base64,${attachment.data}`} 
                alt="Preview" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-xs text-[#9ca3af] font-medium">Chart attached</div>
            <button 
              onClick={removeAttachment}
              className="absolute -top-2 -right-2 bg-[#1f2937] rounded-full p-1 shadow-md border border-[#374151] text-[#9ca3af] hover:text-rose-500 transition-colors"
            >
              <X size={12} />
            </button>
          </div>
        )}

        <div className="flex items-end gap-2">
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="p-3 text-[#9ca3af] hover:text-[#ff6633] hover:bg-[#112240] rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Attach Chart"
          >
            <Paperclip size={20} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*"
            onChange={handleFileChange} 
          />

          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Ask the Analyst (e.g., 'Analyze the trend of GP')..."
            rows={1}
            disabled={isLoading}
            className="flex-1 max-h-[150px] py-3 px-2 bg-transparent border-0 focus:ring-0 resize-none text-slate-200 placeholder:text-[#6b7280] leading-relaxed"
          />

          <button 
            onClick={handleSend}
            disabled={(!text.trim() && !attachment) || isLoading}
            className={`p-3 rounded-xl transition-all duration-200 mb-[1px] ${
              (!text.trim() && !attachment) || isLoading
                ? 'bg-[#112240] text-[#4b5563] cursor-not-allowed'
                : 'bg-[#ff6633] text-white shadow-md hover:bg-[#e65c2e] hover:shadow-lg hover:scale-105 active:scale-95'
            }`}
          >
            <Send size={20} className={isLoading ? 'animate-pulse' : ''} />
          </button>
        </div>
      </div>
    </div>
  );
};