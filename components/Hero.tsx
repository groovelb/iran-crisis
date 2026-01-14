
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center items-center text-center space-y-6 pt-20">
      <span className="nyt-sans text-xs tracking-[0.5em] text-gray-500 uppercase border-b border-gray-800 pb-2 mb-4">
        Special Investigative Report
      </span>
      <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none italic uppercase">
        Project Iran
      </h1>
      <h2 className="text-3xl md:text-5xl nyt-serif text-red-600 font-bold italic -mt-4 opacity-90">
        The Unraveling
      </h2>
      
      <div className="w-px h-32 bg-gradient-to-b from-red-600 to-transparent my-12"></div>
      
      <div className="max-w-xl text-lg text-gray-400 font-light">
        Mapping the terminal phase of the world's most enduring theocratic experiment. 
        From the 1953 betrayal to the 2026 collapse.
      </div>

      <div className="mt-20 flex flex-col items-center opacity-60">
        <p className="nyt-sans text-[10px] tracking-widest uppercase mb-4">Scroll to Investigate</p>
        <div className="animate-bounce">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
