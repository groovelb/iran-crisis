
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HistoryTimeline from './components/HistoryTimeline';
import EconomicStrangulation from './components/EconomicStrangulation';
import SecurityCollapse from './components/SecurityCollapse';
import ResistanceMap from './components/ResistanceMap';
import ValueShift from './components/ValueShift';
import { APP_CONTENT } from './constants/app';

const App: React.FC = () => {
  const content = APP_CONTENT;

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
        {/* Hero - Full Bleed */}
        <section className="w-full">
          <Hero />
        </section>

        {/* Intro Context Container */}
        <div className="max-w-screen-xl mx-auto px-4 md:px-12">
          <section className="py-32 flex flex-col items-center">
            <div className="max-w-2xl text-xl leading-relaxed space-y-8 text-gray-300 font-medium border-l border-red-900 pl-8">
              <p>
                {content.intro.paragraph1}
              </p>
              <p>
                {content.intro.paragraph2}
              </p>
            </div>
          </section>
        </div>

        {/* Chapter 1: History - Full Bleed Horizontal Timeline */}
        <section className="w-full">
          <HistoryTimeline />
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
            <h2 className="font-serif text-5xl font-semibold text-white tracking-[-0.02em] mb-4" style={{ wordSpacing: '0.1em' }}>
              {content.conclusion.title}
            </h2>
            <p className="text-2xl text-white font-medium mb-12">{content.conclusion.titleKo}</p>
            <p className="text-xl text-gray-300 font-medium leading-relaxed mb-12">
              {content.conclusion.body}
            </p>
            <div className="h-px w-24 bg-red-600 mx-auto mb-12"></div>
          </section>

          <footer className="py-24 border-t border-gray-800 text-center opacity-50">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-10 h-10 border border-gray-600 flex items-center justify-center font-bold">T</div>
              <p className="uppercase text-[10px] tracking-[0.2em]">
                {content.footer.publication} {content.footer.copyright}
              </p>
              <p className="text-[10px] max-w-xs text-gray-500">
                {content.footer.disclaimer}
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
