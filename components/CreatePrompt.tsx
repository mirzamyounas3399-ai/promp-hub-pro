
import React, { useState, useRef } from 'react';
import { Prompt, Category } from '../types';
import { X, Sparkles, Image as ImageIcon } from './Icons';

interface CreatePromptProps {
  onClose: () => void;
  onSave: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'likes'>) => void;
}

export const CreatePrompt: React.FC<CreatePromptProps> = ({ onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>(Category.BOYS);
  const [tags, setTags] = useState('');
  const [demoImage, setDemoImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setDemoImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Auto-generate description from the prompt content
    const derivedDescription = content.length > 100 ? content.slice(0, 97) + '...' : content;
    
    onSave({
      title,
      content,
      description: derivedDescription,
      category,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      author: 'User', // Default author
      demoImage: demoImage || undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-surface w-full max-w-2xl rounded-2xl border border-slate-700 shadow-2xl flex flex-col max-h-[90vh] animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="text-primary" />
            Upload Prompt
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar space-y-6">
          
          {/* 1. Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Title</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Cool Street Portrait"
              className="w-full bg-background border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full bg-background border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none"
              >
                {Object.values(Category).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Tags (comma separated)</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="portrait, outdoor, summer"
                className="w-full bg-background border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          {/* Demo Image Upload */}
          <div className="space-y-2">
             <label className="text-sm font-medium text-slate-300">Demo Image</label>
             <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageSelect} 
                accept="image/*" 
                className="hidden" 
              />
             
             <div className="flex items-start gap-4">
               <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-3 bg-background border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
               >
                 <ImageIcon size={20} />
                 {demoImage ? 'Change Image' : 'Upload Image'}
               </button>
               {demoImage && (
                 <div className="relative h-20 w-20 rounded-lg overflow-hidden border border-slate-600">
                    <img src={demoImage} alt="Preview" className="h-full w-full object-cover" />
                    <button
                      type="button" 
                      onClick={() => setDemoImage(null)}
                      className="absolute top-0 right-0 bg-black/50 p-1 text-white hover:bg-red-500 transition-colors"
                    >
                      <X size={12} />
                    </button>
                 </div>
               )}
             </div>
          </div>

          {/* 3. Prompt */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Prompt</label>
            <textarea
              required
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your prompt here..."
              className="w-full bg-background border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-mono text-sm"
            />
          </div>
        </form>

        <div className="p-6 border-t border-slate-700 flex justify-end gap-3 bg-surface/50 rounded-b-2xl">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg text-slate-300 hover:text-white font-medium hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-lg bg-primary hover:bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]"
          >
            Save Prompt
          </button>
        </div>
      </div>
    </div>
  );
};