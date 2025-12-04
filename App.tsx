
import React, { useState, useEffect, useMemo } from 'react';
import { Prompt, Category } from './types';
import { SEED_PROMPTS } from './constants';
import { PromptCard } from './components/PromptCard';
import { CreatePrompt } from './components/CreatePrompt';
import { Playground } from './components/Playground';
import { InfoModal } from './components/InfoModal';
import { PromptDetailModal } from './components/PromptDetailModal';
import { Search, Home, Zap, Heart, Info, Shield, FileText } from './components/Icons';

function App() {
  // State
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [infoModalType, setInfoModalType] = useState<'about' | 'privacy' | 'terms' | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  
  // View State
  const [activeView, setActiveView] = useState<'home' | 'playground'>('home');
  const [playgroundPrompt, setPlaygroundPrompt] = useState<Prompt | null>(null);

  // Initialize Data
  useEffect(() => {
    const stored = localStorage.getItem('promptverse_prompts');
    if (stored) {
      setPrompts(JSON.parse(stored));
    } else {
      setPrompts(SEED_PROMPTS);
      localStorage.setItem('promptverse_prompts', JSON.stringify(SEED_PROMPTS));
    }
  }, []);

  // Save on change
  useEffect(() => {
    if (prompts.length > 0) {
      localStorage.setItem('promptverse_prompts', JSON.stringify(prompts));
    }
  }, [prompts]);

  // Actions
  const handleSavePrompt = (newPromptData: Omit<Prompt, 'id' | 'createdAt' | 'likes'>) => {
    const newPrompt: Prompt = {
      ...newPromptData,
      id: Date.now().toString(),
      createdAt: Date.now(),
      likes: 0,
      isFavorite: false,
    };
    setPrompts([newPrompt, ...prompts]);
  };

  const handleDeletePrompt = (id: string) => {
    if (confirm('Are you sure you want to delete this prompt?')) {
      setPrompts(prompts.filter(p => p.id !== id));
      if (selectedPrompt?.id === id) setSelectedPrompt(null);
    }
  };

  const handleToggleFavorite = (id: string) => {
    setPrompts(prompts.map(p => 
      p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
    ));
    // Update selected prompt if it's currently open
    if (selectedPrompt && selectedPrompt.id === id) {
      setSelectedPrompt(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
    }
  };

  const handleLike = (id: string) => {
    setPrompts(prompts.map(p => 
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    ));
     if (selectedPrompt && selectedPrompt.id === id) {
      setSelectedPrompt(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
  };

  const openPlayground = (prompt?: Prompt) => {
    setPlaygroundPrompt(prompt || null);
    setActiveView('playground');
  };

  const closePlayground = () => {
    setActiveView('home');
    setPlaygroundPrompt(null);
  };

  // Admin Access Handler
  const handleAdminAccess = () => {
    const password = window.prompt("Enter Admin Password to Upload:");
    if (password === "bromirza22") {
      setIsCreateModalOpen(true);
    } else if (password !== null) {
      alert("Incorrect Password!");
    }
  };

  // Filter Logic
  const filteredPrompts = useMemo(() => {
    return prompts.filter(p => {
      const matchesSearch = 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      if (activeCategory === 'Favorites') {
        return p.isFavorite && matchesSearch;
      }
      
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      return matchesCategory && matchesSearch;
    });
  }, [prompts, activeCategory, searchQuery]);

  const categories = ['All', 'Favorites', ...Object.values(Category)];

  if (activeView === 'playground') {
    return <Playground initialPrompt={playgroundPrompt} onClose={closePlayground} />;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-slate-100">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-slate-700/50 bg-surface/30 sticky top-0 h-screen">
        <div 
          className="p-6 cursor-pointer select-none" 
          onDoubleClick={handleAdminAccess}
          title="Prompts Hub Pro"
        >
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent flex items-center gap-2">
            <Zap className="text-primary fill-primary" /> Prompts Hub Pro
          </h1>
          <p className="text-xs text-slate-500 ml-9 font-medium mt-1">by Mirza Aoun</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          <button 
            onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeCategory === 'All' ? 'bg-primary text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Home size={20} /> Home
          </button>
          
          <button 
            onClick={() => setActiveCategory('Favorites')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeCategory === 'Favorites' ? 'bg-primary text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Heart size={20} fill={activeCategory === 'Favorites' ? "currentColor" : "none"} /> Favorites
          </button>

          <div className="pt-6 pb-2 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Categories</div>
          {Object.values(Category).map(cat => (
             <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-colors ${activeCategory === cat ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
             >
               {cat}
               {activeCategory === cat && <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>}
             </button>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-700/50 bg-slate-900/50">
           <div className="grid grid-cols-1 gap-1">
             <button onClick={() => setInfoModalType('about')} className="text-xs text-slate-400 hover:text-white flex items-center gap-2 py-1 px-2 rounded hover:bg-slate-800"><Info size={12}/> About Us</button>
             <button onClick={() => setInfoModalType('privacy')} className="text-xs text-slate-400 hover:text-white flex items-center gap-2 py-1 px-2 rounded hover:bg-slate-800"><Shield size={12}/> Privacy Policy</button>
             <button onClick={() => setInfoModalType('terms')} className="text-xs text-slate-400 hover:text-white flex items-center gap-2 py-1 px-2 rounded hover:bg-slate-800"><FileText size={12}/> Terms of Service</button>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
        
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-surface/80 backdrop-blur-md sticky top-0 z-30 border-b border-slate-700/50">
           <div 
             onDoubleClick={handleAdminAccess}
             className="cursor-pointer select-none"
           >
             <h1 className="text-xl font-bold flex items-center gap-2 text-white">
               <Zap className="text-primary fill-primary" size={20} /> Prompts Hub Pro
             </h1>
             <p className="text-[10px] text-slate-500 ml-7">by Mirza Aoun</p>
           </div>
           <button onClick={() => openPlayground()} className="text-primary font-medium text-sm">Playground</button>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8 pb-24 md:pb-8">
          
          {/* Header & Search */}
          <div className="max-w-7xl mx-auto mb-8 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-white mb-1">
                  {activeCategory === 'All' ? 'Discover Prompts' : activeCategory === 'Favorites' ? 'Your Favorites' : `${activeCategory} Prompts`}
                </h2>
                <p className="text-slate-400">Manage and test your AI interactions efficiently.</p>
              </div>
              <div className="relative w-full md:w-96 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="text"
                  placeholder="Search prompts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-surface border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
            
            {/* Mobile Category Chips */}
            <div className="flex md:hidden gap-2 overflow-x-auto pb-2 no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    activeCategory === cat 
                    ? 'bg-primary text-white border-primary' 
                    : 'bg-surface border-slate-700 text-slate-400'
                  }`}
                >
                  {cat === 'Favorites' ? <span className="flex items-center gap-1"><Heart size={12} fill="currentColor"/> Favorites</span> : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="max-w-7xl mx-auto">
            {filteredPrompts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPrompts.map(prompt => (
                  <PromptCard 
                    key={prompt.id} 
                    prompt={prompt} 
                    onDelete={handleDeletePrompt}
                    onToggleFavorite={handleToggleFavorite}
                    onLike={handleLike}
                    onView={setSelectedPrompt}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-surface/50 rounded-full flex items-center justify-center mb-4 text-slate-600">
                  <Search size={40} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No prompts found</h3>
                <p className="text-slate-400 max-w-sm mb-6">
                  {activeCategory === 'Favorites' 
                    ? "You haven't added any favorites yet. Click the heart icon on a prompt to save it here."
                    : "Try adjusting your search or category filter, or create a new prompt to get started."}
                </p>
                <button 
                  onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                  className="text-primary hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Footer Links (Simple version) */}
        <div className="md:hidden p-4 border-t border-slate-700/50 flex justify-center gap-6 text-xs text-slate-500">
           <button onClick={() => setInfoModalType('about')}>About</button>
           <button onClick={() => setInfoModalType('privacy')}>Privacy</button>
           <button onClick={() => setInfoModalType('terms')}>Terms</button>
        </div>

      </main>

      {/* Modals */}
      {isCreateModalOpen && (
        <CreatePrompt 
          onClose={() => setIsCreateModalOpen(false)} 
          onSave={handleSavePrompt} 
        />
      )}

      {infoModalType && (
        <InfoModal 
          type={infoModalType} 
          onClose={() => setInfoModalType(null)} 
        />
      )}

      {selectedPrompt && (
        <PromptDetailModal
          prompt={selectedPrompt}
          onClose={() => setSelectedPrompt(null)}
          onToggleFavorite={handleToggleFavorite}
          onLike={handleLike}
        />
      )}
    </div>
  );
}

export default App;
    