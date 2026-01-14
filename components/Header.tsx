
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-900 py-3">
      <div className="max-w-screen-xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 border-2 border-white flex items-center justify-center font-bold text-2xl">
            T
          </div>
          <div className="hidden md:block">
            <h1 className="nyt-serif text-lg font-bold leading-tight">The Upshot</h1>
            <p className="nyt-sans text-[10px] uppercase tracking-tighter text-gray-500">
              Analysis and data from the New York Times
            </p>
          </div>
        </div>
        
        <div className="nyt-sans text-[10px] uppercase tracking-[0.2em] font-bold text-red-600 animate-pulse">
          Live Update: The Unraveling
        </div>
        
        <nav className="flex items-center space-x-6">
          <button className="nyt-sans text-xs font-bold hover:text-red-500 transition-colors">CHAPTERS</button>
          <button className="nyt-sans text-xs font-bold border border-gray-700 px-3 py-1 hover:bg-white hover:text-black transition-all">
            SUBSCRIBE
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
