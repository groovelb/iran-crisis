
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { TIMELINE_CONTENT, HISTORY_DATA_KO } from '../constants/historyTimeline';

const HistoryTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [viewWidth, setViewWidth] = useState(window.innerWidth);

  const content = TIMELINE_CONTENT;
  const events = HISTORY_DATA_KO;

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

        {/* Chapter Header - Clean */}
        <div
          className="absolute top-24 md:top-28 left-10 md:left-12 z-30 pointer-events-none"
        >
          <span className="text-[11px] tracking-[0.15em] text-gray-500 uppercase font-medium block mb-4">
            {content.chapter.label}
          </span>
          <h3 className="font-serif text-4xl md:text-6xl font-semibold text-white leading-[1.1] tracking-[-0.02em] mb-3" style={{ wordSpacing: '0.08em' }}>
            {content.chapter.title}
          </h3>
          <p className="text-2xl text-white font-medium">{content.chapter.titleKo}</p>
        </div>

        {/* Central Axis Line */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gray-800/60 -translate-y-1/2 z-10" />

        {/* Horizontal Moving Track */}
        <div
          className="relative h-full transition-transform duration-150 ease-out"
          style={{ transform: `translateX(${(viewWidth / 2) - (progress * timelineWidth)}px)` }}
        >
          {/* Background Path */}
          <div className="absolute top-1/2 left-0 w-[500%] h-px bg-gray-900 -translate-y-1/2" />

          {/* Event Nodes */}
          {events.map((event, index) => {
            const xPos = timeScale(event.year);
            const isTop = index % 2 === 0;

            // 카드와 마커 사이 거리 계산
            const cardOffset = 50; // 카드와 중앙선 사이 거리
            const lineHeight = 40; // 연결선 높이

            return (
              <div
                key={index}
                className="absolute top-0 h-full w-0 flex items-center justify-center"
                style={{ left: xPos }}
              >
                {/* Year Marker Node - 빨간색 */}
                <div className="relative z-20">
                  <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-red-400 shadow-lg shadow-red-500/50" />

                  {/* Year Label */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 text-[12px] font-bold tracking-tight text-white"
                    style={{ top: isTop ? 24 : -28 }}
                  >
                    {event.year}
                  </div>
                </div>

                {/* Connection Line - 단색 빨간색 */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-red-500"
                  style={{
                    height: `${lineHeight}px`,
                    top: isTop ? `calc(50% - ${lineHeight + 8}px)` : 'calc(50% + 8px)',
                  }}
                />

                {/* Event Card */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 w-72 md:w-80 bg-black/95 backdrop-blur-sm border border-gray-700/50 overflow-hidden"
                  style={{
                    top: isTop ? 'auto' : `calc(50% + ${cardOffset}px)`,
                    bottom: isTop ? `calc(50% + ${cardOffset}px)` : 'auto',
                    maxHeight: 'calc(50vh - 70px)'
                  }}
                >
                  <div className="p-4 md:p-5">
                    {/* Card Header */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-medium uppercase tracking-wide text-red-500">
                        {event.category}
                      </span>
                      <span className="text-[10px] text-gray-500">
                        {event.date || event.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="font-serif text-lg md:text-xl font-semibold text-white leading-tight tracking-[-0.01em] mb-1" style={{ wordSpacing: '0.05em' }}>
                      {event.title}
                    </h4>
                    <p className="text-sm md:text-base text-white font-medium mb-2">{event.titleKo}</p>

                    {/* Description */}
                    <p className="text-[13px] md:text-[14px] text-gray-300 font-medium leading-relaxed line-clamp-3">
                      {event.description}
                    </p>

                    {/* Impact Scale */}
                    <div className="mt-3 pt-3 border-t border-gray-800/50">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] uppercase tracking-wider text-gray-500">영향도</span>
                        <div className="flex space-x-0.5">
                          {[...Array(10)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1.5 h-2.5 ${
                                i < event.impactScale ? 'bg-white' : 'bg-gray-800'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Event Image - Bottom (원본 비율 유지) */}
                  {'image' in event && event.image && (
                    <div className="relative w-full border-t border-gray-800/50">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-auto object-contain"
                        style={{
                          filter: 'brightness(0.75) saturate(0.9)',
                          maxHeight: '120px'
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Footer */}
        <div className="absolute bottom-10 left-10 md:left-12 right-10 md:right-12 flex items-end justify-between z-40 pointer-events-none">
          <div className="flex flex-col">
            <span className="text-[10px] tracking-[0.15em] text-gray-500 uppercase mb-2">
              {content.footer.yearLabel}
            </span>
            <span className="font-serif text-5xl md:text-6xl font-light text-white tabular-nums">
              {Math.floor(d3.interpolate(1953, 2026)(progress))}
            </span>
          </div>

          <div className="w-1/3 flex flex-col items-end">
            <div className="w-full h-px bg-gray-800 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-white/50"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <span className="text-[9px] text-gray-600 tracking-wide mt-3">
              {content.footer.chapterNote}
            </span>
          </div>
        </div>

        {/* Subtle Scanline */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02] z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_2px]" />
      </div>
    </section>
  );
};

export default HistoryTimeline;
