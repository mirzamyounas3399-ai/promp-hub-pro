import React, { useState } from 'react';
import { Prompt, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { Copy, LayoutGrid, User, Users, Heart, Smile, ThumbsUp, ExternalLink, ChevronDown, Maximize2, Share2 } from './Icons';

interface PromptCardProps {
  prompt: Prompt;
  onDelete?: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onLike: (id: string) => void;
  onView: (prompt: Prompt) => void;
  onShare: (prompt: Prompt) => void;
}

const CategoryIcon = ({ category }: { category: Category }) => {
  switch (category) {
    case Category.BOYS: return <User size={14} />;
    case Category.GIRLS: return <User size={14} />; 
    case Category.COUPLE: return <Heart size={14} />;
    case Category.KIDS: return <Smile size={14} />;
    default: return <LayoutGrid size={14} />;
  }
};

export const PromptCard: React.FC<PromptCardProps> = ({ prompt, onDelete, onToggleFavorite, onLike, onView, onShare }) => {
  const [copied, setCopied] = useState(false);
  const [showCreateMenu, setShowCreateMenu] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(prompt.id);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onLike(prompt.id);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShare(prompt);
  };

  const openExternal = (url: string) => {
    window.open(url, '_blank');
    setShowCreateMenu(false);
  };

  return (
    <div 
      onClick={() => onView(prompt)}
      className="group relative bg-surface border border-slate-700/50 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 flex flex-col h-full animate-fade-in cursor-pointer"
    >
      
      {/* Demo Image Section */}
      {prompt.demoImage ? (
        <div className="h-48 w-full overflow-hidden bg-background border-b border-slate-700/50 relative group-image">
          <img 
            src={prompt.demoImage} 
            alt={prompt.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
             <div className="bg-white/10 p-2 rounded-full backdrop-blur-md text-white flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 border border-white/20">
               <Maximize2 size={16} /> <span className="text-xs font-medium">View Details</span>
             </div>
          </div>
          {/* Favorite Button Overlay */}
          <button
             onClick={toggleFavorite}
             className="absolute top-2 right-2 p-2 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-red-500/80 transition-all z-10 hover:scale-110 active:scale-95"
          >
            <Heart size={16} fill={prompt.isFavorite ? "currentColor" : "none"} className={prompt.isFavorite ? "text-red-500" : "text-white"} />
          </button>
        </div>
      ) : (
        <div className="h-24 bg-gradient-to-br from-slate-800 to-slate-900 border-b border-slate-700/50 relative overflow-hidden">
           <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-r from-transparent via-white to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%]"></div>
           <button
             onClick={toggleFavorite}
             className="absolute top-2 right-2 p-2 rounded-full bg-black/20 text-white hover:text-red-400 transition-all z-10 hover:scale-110"
          >
            <Heart size={16} fill={prompt.isFavorite ? "currentColor" : "none"} className={prompt.isFavorite ? "text-red-500" : ""} />
          </button>
        </div>
      )}

      <div className="p-4 flex flex-col flex-grow relative">
        <div className="flex justify-between items-start mb-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium border ${CATEGORY_COLORS[prompt.category]} transition-colors group-hover:bg-opacity-20`}>
            <CategoryIcon category={prompt.category} />
            {prompt.category}
          </span>
          {onDelete && (
             <button 
               onClick={(e) => { e.stopPropagation(); onDelete(prompt.id); }}
               className="text-slate-500 hover:text-red-400 transition-colors p-1 hover:bg-red-400/10 rounded-full"
             >
               <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
             </button>
          )}
        </div>

        <h3 className="text-base font-semibold text-white mb-1 line-clamp-1 group-hover:text-primary transition-colors">{prompt.title}</h3>
        <p className="text-slate-400 text-xs mb-3 line-clamp-2 flex-grow">{prompt.description}</p>

        <div className="mt-auto pt-3 border-t border-slate-700/50 grid grid-cols-4 gap-2">
           {/* Copy */}
           <button
            onClick={handleCopy}
            className="col-span-1 flex items-center justify-center py-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-white transition-all active:scale-95"
            title="Copy Prompt"
          >
            {copied ? <span className="text-green-400 text-xs font-bold animate-pulse">✔</span> : <Copy size={16} />}
          </button>

          {/* Share */}
           <button
            onClick={handleShare}
            className="col-span-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-blue-400 transition-all active:scale-95"
            title="Share"
          >
             <Share2 size={16} />
          </button>

          {/* Like */}
           <button
            onClick={handleLike}
            className="col-span-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-blue-400 transition-all group/like active:scale-95"
            title="Like"
          >
             <ThumbsUp size={16} className="group-active/like:scale-125 transition-transform" />
             <span className="text-xs">{prompt.likes}</span>
          </button>

          {/* Create Dropdown */}
          <div className="col-span-1 relative">
             <button
               onClick={(e) => { e.stopPropagation(); setShowCreateMenu(!showCreateMenu); }}
               className={`w-full flex items-center justify-center gap-1 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary hover:text-blue-300 font-medium transition-all text-xs border border-primary/20 active:scale-95 ${showCreateMenu ? 'ring-2 ring-primary/50' : ''}`}
               title="Create with AI"
             >
               <ExternalLink size={16} />
             </button>
             
             {showCreateMenu && (
               <div className="absolute bottom-full right-0 mb-2 w-32 bg-slate-800 border border-slate-600 rounded-lg shadow-xl overflow-hidden z-20 animate-scale-in origin-bottom-right" onClick={e => e.stopPropagation()}>
                  <button 
                    onClick={() => openExternal('https://gemini.google.com/')}
                    className="w-full text-left px-3 py-2 hover:bg-slate-700 flex items-center gap-2 text-xs text-white transition-colors"
                  >
                    <ExternalLink size={10} /> Gemini
                  </button>
                  <button 
                    onClick={() => openExternal('https://chat.openai.com/')}
                    className="w-full text-left px-3 py-2 hover:bg-slate-700 flex items-center gap-2 text-xs text-white border-t border-slate-700 transition-colors"
                  >
                    <ExternalLink size={10} /> ChatGPT
                  </button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};