// src/App.jsx

import React, { useState, useEffect, useMemo } from 'react';
import { categories, files } from './data';
import { 
  Moon, Sun, ChevronLeft, Files, 
  Search, FileText, ExternalLink, Zap
} from 'lucide-react';

export default function App() {
  // --- STĂRILE APLICAȚIEI ---
  const [isLogged, setIsLogged] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [view, setView] = useState('home'); 
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // --- DARK MODE LOGIC ---
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // --- LOGIN LOGIC (TEXTBOX) ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (pin === '1234') {
      setIsLogged(true);
    } else {
      setPinError(true);
      setTimeout(() => {
        setPin('');
        setPinError(false);
      }, 600); // Resetează după animația de eroare
    }
  };

  // --- SEARCH & FILTER LOGIC ---
  const filteredFiles = useMemo(() => {
    let result = files;
    if (view === 'category' && selectedCategory) {
      result = result.filter(file => file.categoryId === selectedCategory.id);
    }
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(file => file.nume.toLowerCase().includes(query));
    }
    return result;
  }, [view, selectedCategory, searchQuery, files]);


  // --- ECRAN LOGIN ---
  if (!isLogged) {
    return (
      <div className={`relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-500 ${darkMode ? 'bg-[#0a192f]' : 'bg-gray-100'}`}>
        
        {/* CSS pentru animația de eroare */}
        <style>
          {`
            @keyframes shake {
              0%, 100% { transform: translateX(0); }
              20%, 60% { transform: translateX(-8px); }
              40%, 80% { transform: translateX(8px); }
            }
            .animate-shake { animation: shake 0.4s ease-in-out; }
          `}
        </style>

        {/* Glow de fundal (lumină electrică) */}
        {darkMode && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00d4ff] opacity-10 blur-[120px] rounded-full pointer-events-none"></div>
        )}

        <div className={`relative z-10 w-full max-w-sm px-6 py-10 flex flex-col items-center ${pinError ? 'animate-shake' : ''}`}>
          
          {/* Logo și Titlu */}
          <div className={`p-4 rounded-full mb-6 shadow-lg ${darkMode ? 'bg-[#112240] shadow-[#00d4ff]/20' : 'bg-white shadow-blue-500/20'}`}>
             <Zap size={40} className={`${pinError ? 'text-red-500' : 'text-[#00d4ff]'} transition-colors duration-300`} />
          </div>
          <h1 className={`text-3xl font-black mb-2 tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            THUNDER <span className="text-[#00d4ff]">ELECTRIC</span>
          </h1>
          <p className={`text-sm font-medium tracking-widest uppercase mb-10 ${pinError ? 'text-red-500' : (darkMode ? 'text-gray-500' : 'text-gray-400')}`}>
            {pinError ? 'Cod Incorect' : 'Autorizare Necesară'}
          </p>

          {/* Formular Textbox */}
          <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
            <input 
              type="password" 
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Introdu codul" 
              maxLength={4}
              className={`w-full p-4 rounded-xl text-center text-2xl font-bold tracking-[0.5em] outline-none transition-all border-2 ${
                pinError 
                  ? 'border-red-500 focus:border-red-500 text-red-500' 
                  : darkMode 
                    ? 'bg-[#112240] border-[#233554] focus:border-[#00d4ff] text-white placeholder-gray-600' 
                    : 'bg-white border-gray-200 focus:border-[#00d4ff] text-gray-900'
              }`}
            />
            <button 
              type="submit" 
              className={`w-full mt-2 py-4 rounded-xl font-bold text-lg transition-all active:scale-95 ${
                darkMode 
                  ? 'bg-[#00d4ff] hover:bg-[#00b8e6] text-[#0a192f] shadow-[0_0_15px_rgba(0,212,255,0.3)] hover:shadow-[0_0_25px_rgba(0,212,255,0.5)]' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
              }`}
            >
              Accesează Planșele
            </button>
          </form>

        </div>
      </div>
    );
  }

  // --- HEADER COMPONENT ---
  const Header = () => (
    <header className={`sticky top-0 z-20 shadow-md transition-colors ${darkMode ? 'bg-[#112240] border-b border-[#233554]' : 'bg-white border-b border-gray-200'}`}>
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {view !== 'home' && (
            <button 
              onClick={() => {
                setView('home');
                setSearchQuery(''); 
              }} 
              className={`p-2 -ml-2 rounded-full transition-colors ${darkMode ? 'hover:bg-[#233554] text-gray-300' : 'hover:bg-gray-100 text-gray-700'}`}
            >
              <ChevronLeft size={28} />
            </button>
          )}
          <h1 className="text-xl font-black tracking-tight">
            THUNDER <span className="text-[#00d4ff]">ELECTRIC</span>
          </h1>
        </div>
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className={`p-2 rounded-full transition-transform hover:scale-110 ${darkMode ? 'bg-[#0a192f] text-[#00d4ff]' : 'bg-gray-100 text-yellow-500'}`}
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>
      </div>
    </header>
  );

  // --- ECRAN PRINCIPAL APLICAȚIE ---
  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#0a192f] text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-6">
        
        {view === 'home' && (
          <div className="animate-fade-in">
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search size={20} className={darkMode ? 'text-gray-400' : 'text-gray-400'} />
              </div>
              <input
                type="text"
                placeholder="Caută direct o planșă..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim() !== '') setView('all'); 
                }}
                className={`w-full pl-12 pr-4 py-4 rounded-xl outline-none border transition-colors text-lg ${darkMode ? 'bg-[#112240] border-[#233554] focus:border-[#00d4ff] text-white placeholder-gray-500' : 'bg-white border-gray-200 focus:border-[#00d4ff] text-gray-900'}`}
              />
            </div>

            <button 
              onClick={() => setView('all')}
              className={`w-full flex items-center justify-center gap-3 py-4 mb-8 rounded-xl font-bold shadow-md transition-all active:scale-95 border ${darkMode ? 'bg-[#112240] border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#233554]' : 'bg-white border-[#00d4ff] text-[#00d4ff] hover:bg-blue-50'}`}
            >
              <Files size={24} />
              VEZI TOATE PLANȘELE
            </button>

            <h2 className={`text-sm uppercase tracking-widest font-bold mb-4 pl-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Categorii Documentație
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setView('category');
                      setSearchQuery('');
                    }}
                    className={`flex items-center text-left p-4 rounded-xl shadow-sm transition-all hover:shadow-md active:scale-95 border ${darkMode ? 'bg-[#112240] border-[#233554] hover:border-[#00d4ff]/50' : 'bg-white border-gray-200 hover:border-[#00d4ff]'}`}
                  >
                    <div className={`p-3 rounded-lg mr-4 flex-shrink-0 ${darkMode ? 'bg-[#0a192f] text-[#00d4ff]' : 'bg-blue-50 text-[#00d4ff]'}`}>
                      <Icon size={24} strokeWidth={2} />
                    </div>
                    <span className="text-sm font-semibold leading-tight">{cat.titlu}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {(view === 'category' || view === 'all') && (
          <div className="animate-fade-in flex flex-col h-full">
            
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 leading-tight">
                {view === 'category' ? (
                  <>
                    <div className={`p-2 rounded-lg ${darkMode ? 'bg-[#112240] text-[#00d4ff]' : 'bg-blue-50 text-[#00d4ff]'}`}>
                      {selectedCategory && <selectedCategory.icon size={28} />}
                    </div>
                    {selectedCategory?.titlu}
                  </>
                ) : (
                  <>
                    <div className={`p-2 rounded-lg ${darkMode ? 'bg-[#112240] text-[#00d4ff]' : 'bg-blue-50 text-[#00d4ff]'}`}>
                      <Files size={28} />
                    </div>
                    Toate planșele
                  </>
                )}
              </h2>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search size={18} className={darkMode ? 'text-gray-400' : 'text-gray-400'} />
                </div>
                <input
                  type="text"
                  placeholder="Filtrează în această listă..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-11 pr-4 py-3 rounded-lg outline-none border transition-colors ${darkMode ? 'bg-[#112240] border-[#233554] focus:border-[#00d4ff] text-white' : 'bg-white border-gray-200 focus:border-[#00d4ff] text-gray-900'}`}
                />
              </div>
            </div>

            <div className="space-y-3 pb-10">
              {filteredFiles.length > 0 ? (
                filteredFiles.map((file) => (
                  <a
                    key={file.id}
                    href={file.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all active:scale-[0.98] ${darkMode ? 'bg-[#112240] border-[#233554] hover:border-[#00d4ff]' : 'bg-white border-gray-200 hover:border-[#00d4ff] hover:shadow-md'}`}
                  >
                    <div className="flex items-center gap-4 overflow-hidden">
                      <FileText size={24} className={`flex-shrink-0 ${darkMode ? 'text-[#00d4ff]' : 'text-blue-600'}`} />
                      <div className="truncate">
                        <h3 className="font-semibold text-base truncate">{file.nume}</h3>
                        {view === 'all' && (
                          <p className={`text-xs truncate mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {categories.find(c => c.id === file.categoryId)?.titlu}
                          </p>
                        )}
                      </div>
                    </div>
                    <ExternalLink size={20} className={`flex-shrink-0 ml-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                  </a>
                ))
              ) : (
                <div className={`text-center py-12 rounded-xl border ${darkMode ? 'bg-[#112240] border-[#233554]' : 'bg-white border-gray-200'}`}>
                  <FileText size={48} className={`mx-auto mb-4 ${darkMode ? 'text-[#233554]' : 'text-gray-200'}`} />
                  <p className="text-lg font-medium">Nu am găsit nicio planșă.</p>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Încearcă să cauți altceva.
                  </p>
                </div>
              )}
            </div>

          </div>
        )}
      </main>
    </div>
  );
}