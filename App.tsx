
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HistoryTimeline from './components/HistoryTimeline';
import EconomicStrangulation from './components/EconomicStrangulation';
import SecurityCollapse from './components/SecurityCollapse';
import ResistanceMap from './components/ResistanceMap';
import ValueShift from './components/ValueShift';
import { HISTORY_DATA } from './data/iranHistory';

const App: React.FC = () => {
  useEffect(() => {
    // Smooth scroll behavior for interactive elements
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="bg-black text-[#f1f1f1] min-h-screen selection:bg-[#ff0000] selection:text-white">
      <Header />
      
      <main className="w-full">
        {/* Intro Context Container */}
        <div className="max-w-screen-xl mx-auto px-4 md:px-12">
          <Hero />

          <section className="py-32 flex flex-col items-center">
            <div className="max-w-2xl text-xl leading-relaxed space-y-8 italic text-gray-400 border-l border-red-900 pl-8">
              <p>
                By January 2026, the question in Tehran is no longer if the Islamic Republic will fall, 
                but what will rise from the debris. 
              </p>
              <p>
                Following the "12-Day War" of 2025 and the subsequent hyperinflation of the Rial, 
                the social contract that sustained the theocracy for nearly half a century has finally dissolved.
              </p>
            </div>
          </section>
        </div>

        {/* Chapter 1: History - Full Bleed Horizontal Timeline */}
        <section className="w-full">
          <HistoryTimeline events={HISTORY_DATA} />
        </section>

        {/* Chapter 2: Economics - Full Bleed Scrollytelling */}
        <section className="w-full">
          <EconomicStrangulation />
        </section>

        <div className="max-w-screen-xl mx-auto px-4 md:px-12">
          {/* Chapter 3: Security */}
          <div className="mb-24">
            <SecurityCollapse />
          </div>

          {/* Chapter 4: Resistance */}
          <div className="mb-24">
            <ResistanceMap />
          </div>

          {/* Chapter 5: Psychological Shift */}
          <div className="mb-24">
            <ValueShift />
          </div>

          {/* Final Conclusion */}
          <section className="py-32 text-center max-w-3xl mx-auto border-t border-gray-900">
            <h2 className="text-5xl font-black italic mb-12 nyt-serif">The Post-Theocracy Horizon</h2>
            <p className="text-xl text-gray-400 leading-relaxed mb-12">
              The unraveling of the Iranian theocracy is not a single event, but a convergence of failed systems. 
              As the center fails to hold, the Iranian people are already building the foundations of a 
              secular, pluralistic future amidst the ruins of the past.
            </p>
            <div className="h-px w-24 bg-red-600 mx-auto mb-12"></div>
          </section>

          <footer className="py-24 border-t border-gray-800 text-center opacity-50">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-10 h-10 border border-gray-600 flex items-center justify-center font-bold">T</div>
              <p className="nyt-sans uppercase text-[10px] tracking-[0.4em]">
                The Upshot &copy; 2026 Interactive Data Journalism
              </p>
              <p className="text-[10px] max-w-xs text-gray-500">
                Simulated data based on historical trends (IMF, GAMAAN, NetBlocks) 
                projected to January 2026 for investigative reporting purposes.
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
