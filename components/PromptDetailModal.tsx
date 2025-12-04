import React, { useState } from 'react';
import { Prompt, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { Copy, X, Heart, ThumbsUp, User, Users, Smile, LayoutGrid, Zap, ExternalLink, ChevronDown, Share2 } from './Icons';

interface PromptDetailModalProps {
  prompt: Prompt;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onLike: (id: string) => void;
  onShare: (prompt: Prompt) => void;
}

export const PromptDetailModal: React.FC<PromptDetailModalProps> = ({ prompt, onClose, onToggleFavorite, onLike, onShare }) => {
  const [copied, setCopied] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openExternalLink = (url: string) => {
    window.open(url, '_blank');
    setIsCreateOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in" onClick={onClose}>
      <div 
        className="bg-surface w-full max-w-4xl rounded-2xl border border-slate-700 shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh] animate-scale-in transition-all"
        onClick={e => e.stopPropagation()}
      >
        {/* Image Section */}
        <div className="md:w-1/2 bg-black relative flex items-center justify-center bg-slate-900 overflow-hidden group">
          {prompt.demoImage ? (
            <>
              <div className="absolute inset-0 bg-cover bg-center blur-xl opacity-30 scale-110" style={{ backgroundImage: `url(${prompt.demoImage})` }}></div>
              <img 
                src={prompt.demoImage} 
                alt={prompt.title} 
                className="relative w-full h-full object-contain max-h-[50vh] md:max-h-full z-10 transition-transform duration-700 group-hover:scale-105"
              />
            </>
          ) : (
            <div className="text-slate-600 flex flex-col items-center animate-pulse-slow">
              <Zap size={64} className="mb-4 opacity-50" />
              <span>No Preview Available</span>
            </div>
          )}
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 md:hidden bg-black/50 p-2 rounded-full text-white z-20 hover:bg-black/70 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Details Section */}
        <div className="md:w-1/2 flex flex-col bg-surface">
          <div className="flex items-center justify-between p-6 border-b border-slate-700">
            <div className="flex items-center gap-3">
               <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${CATEGORY_COLORS[prompt.category]} shadow-sm`}>
                 {prompt.category}
               </span>
               <span className="text-xs text-slate-400">{new Date(prompt.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
               <button 
                 onClick={() => onToggleFavorite(prompt.id)}
                 className={`p-2 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 ${prompt.isFavorite ? 'text-red-500 bg-red-500/10' : 'text-slate-400 hover:bg-slate-800'}`}
                 title={prompt.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
               >
                 <Heart size={20} fill={prompt.isFavorite ? "currentColor" : "none"} className={prompt.isFavorite ? "animate-scale-in" : ""} />
               </button>
               <button onClick={onClose} className="hidden md:block text-slate-400 hover:text-white hover:rotate-90 transition-all duration-300">
                 <X size={24} />
               </button>
            </div>
          </div>

          <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">{prompt.title}</h2>
            <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
              <span>By {prompt.author}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><ThumbsUp size={12} /> {prompt.likes} likes</span>
            </div>

            <div className="bg-background rounded-xl p-4 border border-slate-700 mb-6 relative overflow-hidden group/code">
              <div className="absolute top-2 right-2 opacity-0 group-hover/code:opacity-100 transition-opacity">
                <button onClick={handleCopy} className="p-1.5 rounded-md bg-slate-700 text-slate-300 hover:text-white">
                  <Copy size={14} />
                </button>
              </div>
              <p className="text-slate-200 whitespace-pre-wrap leading-relaxed font-mono text-sm selection:bg-primary/30">
                {prompt.content}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {prompt.tags.map(tag => (
                <span key={tag} className="px-2.5 py-1 bg-slate-800/50 hover:bg-slate-800 rounded-md text-xs text-slate-400 border border-slate-700/50 transition-colors cursor-default">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-700 bg-surface/50 flex flex-wrap gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-all active:scale-95 hover:shadow-lg"
            >
              {copied ? <span className="text-green-400 flex items-center gap-2"><span className="animate-scale-in">✔</span> Copied!</span> : <><Copy size={18} /> Copy</>}
            </button>
            
            <button
               onClick={() => onShare(prompt)}
               className="flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 transition-all active:scale-95 hover:border-slate-600"
            >
               <Share2 size={18} />
               <span>Share</span>
            </button>

            <button
               onClick={() => onLike(prompt.id)}
               className="flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 transition-all active:scale-95 hover:border-slate-600 group/like"
            >
               <ThumbsUp size={18} className="group-active/like:scale-125 transition-transform" />
               <span>Like</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setIsCreateOpen(!isCreateOpen)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/20 transition-all active:scale-95 hover:-translate-y-0.5 ${isCreateOpen ? 'ring-2 ring-primary/50' : ''}`}
              >
                Create <ChevronDown size={16} className={`transition-transform duration-300 ${isCreateOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isCreateOpen && (
                <div className="absolute bottom-full right-0 mb-2 w-48 bg-surface border border-slate-700 rounded-xl shadow-xl overflow-hidden animate-scale-in origin-bottom-right">
                  <button 
                    onClick={() => openExternalLink('https://gemini.google.com/')}
                    className="w-full text-left px-4 py-3 hover:bg-slate-800 flex items-center gap-2 text-slate-200 transition-colors"
                  >
                    <ExternalLink size={14} /> Gemini
                  </button>
                  <button 
                    onClick={() => openExternalLink('https://chat.openai.com/')}
                    className="w-full text-left px-4 py-3 hover:bg-slate-800 flex items-center gap-2 text-slate-200 border-t border-slate-700 transition-colors"
                  >
                    <ExternalLink size={14} /> ChatGPT
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};