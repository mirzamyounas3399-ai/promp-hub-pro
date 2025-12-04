import React, { useState, useRef, useEffect } from 'react';
import { Prompt, ChatMessage } from '../types';
import { streamResponse } from '../services/geminiService';
import { Send, ChevronLeft, Sparkles, Copy, X, Image as ImageIcon } from './Icons';

interface PlaygroundProps {
  initialPrompt: Prompt | null;
  onClose: () => void;
}

export const Playground: React.FC<PlaygroundProps> = ({ initialPrompt, onClose }) => {
  const [input, setInput] = useState(initialPrompt ? initialPrompt.content : '');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      image: selectedImage || undefined,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    const currentImage = selectedImage;
    setSelectedImage(null); // Clear image after sending
    setIsLoading(true);

    // Placeholder for AI response
    const aiMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: aiMsgId,
      role: 'model',
      text: '', // Start empty
      timestamp: Date.now()
    }]);

    try {
      await streamResponse(userMsg.text, currentImage, (chunkText, chunkImage) => {
        setMessages(prev => prev.map(msg => 
          msg.id === aiMsgId ? { ...msg, text: chunkText, image: chunkImage || msg.image } : msg
        ));
      });
    } catch (error) {
      setMessages(prev => prev.map(msg => 
        msg.id === aiMsgId ? { ...msg, text: "Error: Could not generate response. Please check your API key.", isError: true } : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-background flex flex-col md:flex-row h-full w-full animate-fade-in">
      {/* Header Mobile / Sidebar Desktop */}
      <div className="md:w-64 bg-surface border-b md:border-b-0 md:border-r border-slate-700 p-4 flex md:flex-col justify-between items-center md:items-stretch gap-4 shrink-0">
         <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-700 text-slate-300 transition-colors md:hidden">
              <ChevronLeft size={24} />
            </button>
            <div className="flex items-center gap-2 font-bold text-xl text-white">
              <Sparkles className="text-primary" />
              <span className="hidden md:inline">Playground</span>
              <span className="md:hidden">Run Prompt</span>
            </div>
         </div>
         
         <div className="hidden md:block flex-1 overflow-y-auto">
           {initialPrompt && (
             <div className="bg-background/50 rounded-lg p-4 border border-slate-700/50">
               <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">Original Prompt</div>
               <h3 className="font-semibold text-white mb-2">{initialPrompt.title}</h3>
               <p className="text-sm text-slate-400 line-clamp-6">{initialPrompt.description}</p>
             </div>
           )}
         </div>

         <div className="hidden md:block">
            <button onClick={onClose} className="w-full py-3 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 transition-colors flex items-center justify-center gap-2">
               <ChevronLeft size={16} /> Back to Library
            </button>
         </div>
         <button onClick={onClose} className="md:hidden p-2 text-slate-400">
           <X size={24} />
         </button>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-background">
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50 p-8">
              <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mb-4 text-primary">
                <Sparkles size={32} />
              </div>
              <h3 className="text-xl font-medium text-white mb-2">Ready to edit</h3>
              <p className="text-slate-400 max-w-md">
                Upload a photo and use a prompt to edit or analyze it with Gemini 2.5.
              </p>
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-4 ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-surface text-slate-200 border border-slate-700/50 rounded-bl-none'
                }`}>
                  {msg.image && (
                    <div className="mb-3 rounded-lg overflow-hidden border border-white/10">
                      <img src={msg.image} alt="Content" className="max-w-full h-auto max-h-64 object-contain bg-black/50" />
                    </div>
                  )}
                  <div className={`whitespace-pre-wrap leading-relaxed ${msg.isError ? 'text-red-400' : ''}`}>
                    {msg.text}
                    {msg.role === 'model' && isLoading && msg.id === messages[messages.length - 1].id && !msg.text && !msg.image && (
                       <span className="inline-block w-2 h-4 ml-1 bg-primary animate-pulse align-middle"></span>
                    )}
                  </div>
                  {msg.role === 'model' && !isLoading && (
                    <div className="mt-3 flex justify-end">
                      <button 
                        onClick={() => navigator.clipboard.writeText(msg.text)}
                        className="text-xs text-slate-500 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <Copy size={12} /> Copy
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-surface border-t border-slate-700">
          <div className="max-w-4xl mx-auto flex flex-col gap-2">
            {selectedImage && (
              <div className="relative inline-block w-fit">
                <div className="h-16 w-16 rounded-lg overflow-hidden border border-slate-600 bg-black/50">
                  <img src={selectedImage} alt="Preview" className="h-full w-full object-cover" />
                </div>
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-2 -right-2 bg-slate-700 rounded-full p-0.5 text-white hover:bg-red-500 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            )}
            
            <div className="relative flex items-end gap-2">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageSelect} 
                accept="image/*" 
                className="hidden" 
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-3 mb-1 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700 flex-shrink-0"
                title="Upload image"
              >
                <ImageIcon size={20} />
              </button>
              
              <div className="relative flex-1">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Describe your edits..."
                  className="w-full bg-background border border-slate-700 rounded-xl pl-4 pr-14 py-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none min-h-[60px] max-h-[200px] shadow-inner"
                  style={{ height: 'auto', minHeight: '60px' }}
                />
                <button
                  onClick={handleSend}
                  disabled={(!input.trim() && !selectedImage) || isLoading}
                  className="absolute right-3 bottom-3 p-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/20"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
          <div className="text-center mt-2">
             <span className="text-[10px] text-slate-500">
               Powered by Gemini 2.5 Flash-Image. Upload photos to edit.
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};