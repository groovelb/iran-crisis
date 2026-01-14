
import React from 'react';
import { HERO_CONTENT } from '../constants/hero';

const Hero: React.FC = () => {
  const content = HERO_CONTENT;

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/data/image/hero.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3) saturate(0.8)',
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />

      {/* Scanline Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_2px]" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Meta Label */}
        <span className="text-[11px] tracking-[0.15em] text-gray-400 uppercase font-medium border-b border-gray-700 pb-3 mb-12">
          {content.meta}
        </span>

        {/* Main Title - Clean, Authoritative */}
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-[-0.03em] leading-[0.9] text-white mb-4 drop-shadow-2xl" style={{ wordSpacing: '0.12em' }}>
          {content.title}
        </h1>

        {/* Subtitle - Restrained Red */}
        <h2 className="font-serif text-2xl md:text-4xl text-gray-300 font-normal tracking-[-0.02em] mb-2" style={{ wordSpacing: '0.08em' }}>
          <span className="text-red-500">{content.subtitle}</span>
        </h2>
        <p className="text-2xl md:text-3xl text-white font-medium mb-8">{content.subtitleKo}</p>

        {/* Divider */}
        <div className="w-px h-20 bg-gradient-to-b from-gray-500 to-transparent my-8" />

        {/* Lead Text */}
        <div className="max-w-lg text-[17px] md:text-lg text-gray-200 leading-relaxed font-medium">
          {content.lead}
        </div>

        {/* Byline */}
        <div className="mt-12 text-[11px] text-gray-500 tracking-wide">
          <span className="uppercase">{content.byline.publication}</span>
          <span className="mx-2 text-gray-600">·</span>
          <span>{content.byline.date}</span>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-24 flex flex-col items-center">
          <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400 mb-4">{content.scrollHint}</p>
          <div className="animate-bounce">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
