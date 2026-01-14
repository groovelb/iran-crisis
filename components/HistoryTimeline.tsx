
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { HistoricalEvent } from '../types';

interface Props {
  events: HistoricalEvent[];
}

const HistoryTimeline: React.FC<Props> = ({ events }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [viewWidth, setViewWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const totalScrollable = rect.height - windowHeight;
      const currentScroll = -rect.top;
      const p = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setProgress(p);
    };

    const handleResize = () => setViewWidth(window.innerWidth);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const timelineWidth = viewWidth * 4;
  const timeScale = d3.scaleLinear()
    .domain([1953, 2027])
    .range([300, timelineWidth - 400]);

  return (
    <section ref={containerRef} className="relative h-[650vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Narrative Context */}
        <div 
          className="absolute top-12 left-12 z-30 transition-all duration-700 pointer-events-none"
          style={{ opacity: progress < 0.05 ? 1 : 0.2 }}
        >
          <span className="nyt-sans text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-2 block">Archive Report 01</span>
          <h3 className="text-5xl md:text-7xl font-black italic nyt-serif leading-none tracking-tighter text-white">
            The Long Arc<br/>of Unrest
          </h3>
        </div>

        {/* The Backbone - Fixed Central Axis */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-900 -translate-y-1/2 z-10" />

        {/* Horizontal Moving Track */}
        <div 
          className="relative h-full transition-transform duration-150 ease-out"
          style={{ transform: `translateX(${(viewWidth / 2) - (progress * timelineWidth)}px)` }}
        >
          {/* Background Path Line */}
          <div className="absolute top-1/2 left-0 w-[500%] h-[1px] bg-gray-800 -translate-y-1/2" />
          
          {/* Event Nodes */}
          {events.map((event, index) => {
            const xPos = timeScale(event.year);
            const isTop = index % 2 === 0;
            
            const currentX = progress * timelineWidth;
            const distance = Math.abs(xPos - currentX);
            const focus = Math.max(0, 1 - distance / (viewWidth / 1.5));
            const isActive = distance < 120;

            // 정밀한 수직 오프셋
            const cardOffset = isTop ? -220 : 220;
            // 연도 텍스트 오프셋 (중앙선과 겹치지 않게)
            const yearTextOffset = isTop ? 28 : -38;

            return (
              <div 
                key={index}
                className="absolute top-0 h-full w-0 flex items-center justify-center group"
                style={{ 
                  left: xPos,
                  opacity: 0.15 + (focus * 0.85),
                  zIndex: isActive ? 40 : 20
                }}
              >
                {/* 1. Year Marker (Exactly on the Center Line) */}
                <div className="relative z-20">
                  <div className={`w-4 h-4 rounded-full border-2 transition-all duration-500 shadow-[0_0_15px_rgba(239,68,68,0)] ${isActive ? 'bg-red-600 border-white scale-125 shadow-[0_0_15px_rgba(239,68,68,0.6)]' : 'bg-black border-gray-700'}`} />
                  
                  {/* Year Text Label */}
                  <div 
                    className={`absolute left-1/2 -translate-x-1/2 nyt-sans text-[11px] font-black tracking-tighter transition-all duration-500 ${isActive ? 'text-white scale-110' : 'text-gray-600'}`}
                    style={{ top: yearTextOffset }}
                  >
                    {event.year}
                  </div>
                </div>

                {/* 2. Connection Pin (Starts from Center) */}
                <div 
                  className={`absolute left-1/2 -translate-x-1/2 w-[1px] transition-all duration-700 ease-out`}
                  style={{ 
                    height: '160px',
                    top: isTop ? 'calc(50% - 170px)' : 'calc(50% + 10px)',
                    background: isActive 
                      ? `linear-gradient(${isTop ? 'to top' : 'to bottom'}, #ef4444, transparent)` 
                      : `linear-gradient(${isTop ? 'to top' : 'to bottom'}, #333, transparent)`
                  }}
                />

                {/* 3. Event Card */}
                <div 
                  className={`absolute left-1/2 -translate-x-1/2 w-72 md:w-80 p-5 bg-[#080808]/95 border border-gray-900 backdrop-blur-md rounded-sm transition-all duration-500 shadow-2xl overflow-hidden`}
                  style={{ 
                    top: isTop ? 'auto' : 'calc(50% + 180px)',
                    bottom: isTop ? 'calc(50% + 180px)' : 'auto',
                    transform: `scale(${0.85 + focus * 0.15})`,
                    borderColor: isActive ? '#333' : '#111'
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="nyt-sans text-[9px] font-black uppercase tracking-widest text-red-600">
                      {event.category}
                    </span>
                    <span className="nyt-sans text-[9px] text-gray-600">
                      {event.date || event.year}
                    </span>
                  </div>
                  
                  <h4 className="nyt-serif text-xl font-bold mb-2 text-gray-100 leading-tight group-hover:text-red-500 transition-colors">
                    {event.title}
                  </h4>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {event.description}
                  </p>

                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-gray-900 animate-in fade-in slide-in-from-top-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] uppercase tracking-widest text-gray-500">Social Friction Index</span>
                        <div className="flex space-x-1">
                          {[...Array(10)].map((_, i) => (
                            <div key={i} className={`w-1 h-2 ${i < event.impactScale ? 'bg-red-600' : 'bg-gray-900'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Fixed Progress Indicator (Bottom) */}
        <div className="absolute bottom-12 left-12 right-12 flex items-end justify-between z-40 pointer-events-none">
          <div className="flex flex-col">
            <span className="nyt-sans text-[9px] uppercase tracking-[0.4em] text-gray-500 mb-2">Temporal Viewport</span>
            <span className="text-6xl font-black italic nyt-serif text-white transition-all duration-300">
              {Math.floor(d3.interpolate(1953, 2026)(progress))}
            </span>
          </div>
          
          <div className="w-1/3 flex flex-col items-end">
            <div className="w-full h-[1px] bg-gray-800 relative">
              <div 
                className="absolute top-0 left-0 h-full bg-red-600 shadow-[0_0_15px_#ef4444]" 
                style={{ width: `${progress * 100}%` }} 
              />
            </div>
            <span className="nyt-sans text-[8px] uppercase tracking-widest text-gray-600 mt-2">
              Chapter 1: Decades of Erosion
            </span>
          </div>
        </div>

        {/* CRT Scanline Effect Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      </div>
    </section>
  );
};

export default HistoryTimeline;
