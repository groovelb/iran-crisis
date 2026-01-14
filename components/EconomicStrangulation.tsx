
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { DETAILED_ECON_DATA, DetailedEcon } from '../data/iranHistory';

const EconomicStrangulation: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const rect = scrollContainerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // 진행도 계산: 섹션의 top이 0이 된 순간부터, 
      // 컨테이너 전체를 다 지나칠 때(bottom이 0이 될 때)까지
      const start = 0;
      const totalScrollable = rect.height - windowHeight;
      const currentScroll = -rect.top;
      
      const p = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // 초기 실행으로 위치 동기화
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;
    // NYT 스타일: 넓은 좌우 여백 확보
    const margin = { top: 120, right: 150, bottom: 200, left: 150 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Scales
    const x = d3.scaleTime()
      .domain([new Date("2021-01"), new Date("2026-02")])
      .range([0, innerWidth]);

    const y = d3.scaleLinear()
      .domain([150000, 1550000])
      .range([0, innerHeight + 400]); // 하단을 뚫고 나가는 연출

    // Grid lines (Background)
    const yTicks = [250000, 500000, 750000, 1000000, 1250000, 1500000];
    g.selectAll(".grid-line")
      .data(yTicks)
      .enter()
      .append("line")
      .attr("x1", 0)
      .attr("x2", innerWidth)
      .attr("y1", d => y(d))
      .attr("y2", d => y(d))
      .attr("stroke", "#222")
      .attr("stroke-dasharray", "2,2");

    g.selectAll(".tick-label")
      .data(yTicks)
      .enter()
      .append("text")
      .attr("x", -20)
      .attr("y", d => y(d))
      .attr("dy", "0.35em")
      .attr("text-anchor", "end")
      .attr("class", "nyt-sans text-[11px] fill-gray-700 font-bold")
      .text(d => `${(d/1000).toLocaleString()}k`);

    // Line Generator
    const lineGenerator = d3.line<DetailedEcon>()
      .x(d => x(new Date(d.date)))
      .y(d => y(d.rialValue))
      .curve(d3.curveMonotoneX);

    // Drawing Path
    const fullPath = g.append("path")
      .datum(DETAILED_ECON_DATA)
      .attr("fill", "none")
      .attr("stroke-width", 3)
      .attr("d", lineGenerator);

    const totalLength = fullPath.node()?.getTotalLength() || 0;

    // 연속적 드로잉: stroke-dashoffset 활용
    fullPath
      .attr("stroke-dasharray", `${totalLength} ${totalLength}`)
      .attr("stroke-dashoffset", totalLength * (1 - progress))
      .attr("stroke", "url(#collapse-gradient)");

    // Gradient definition
    const defs = svg.append("defs");
    const gradient = defs.append("linearGradient")
      .attr("id", "collapse-gradient")
      .attr("x1", "0%").attr("y1", "0%")
      .attr("x2", "0%").attr("y2", "100%");

    gradient.append("stop").attr("offset", "0%").attr("stop-color", "#ef4444");
    gradient.append("stop").attr("offset", "100%").attr("stop-color", "#450a0a");

    // Annotations
    DETAILED_ECON_DATA.forEach((d) => {
      if (d.label) {
        const pointX = x(new Date(d.date));
        const pointY = y(d.rialValue);
        
        // 날짜 기준 진행도 계산하여 등장 타이밍 결정
        const startDate = new Date("2021-01").getTime();
        const endDate = new Date("2026-02").getTime();
        const pointDate = new Date(d.date).getTime();
        const pointProgress = (pointDate - startDate) / (endDate - startDate);

        if (progress > pointProgress) {
          const anno = g.append("g")
            .attr("transform", `translate(${pointX}, ${pointY})`)
            .attr("class", "animate-in fade-in zoom-in duration-700");

          anno.append("circle")
            .attr("r", 4)
            .attr("fill", "#ef4444");

          anno.append("text")
            .attr("x", 12)
            .attr("y", -12)
            .attr("class", "nyt-serif italic text-xs md:text-sm fill-gray-200 font-bold")
            .text(d.label);
            
          anno.append("line")
            .attr("x1", 0).attr("y1", 0)
            .attr("x2", 8).attr("y2", -8)
            .attr("stroke", "white")
            .attr("stroke-width", 0.5);
        }
      }
    });

    // Time Axis
    const xAxis = d3.axisBottom(x)
      .ticks(d3.timeYear.every(1))
      .tickFormat(d => d3.timeFormat("%Y")(d as Date));

    g.append("g")
      .attr("transform", `translate(0, ${innerHeight + 60})`)
      .attr("class", "text-gray-600 nyt-sans text-[10px] tracking-widest")
      .call(xAxis)
      .call(g => g.select(".domain").remove());

  }, [progress]);

  return (
    <div ref={scrollContainerRef} className="relative h-[500vh] bg-black z-20">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        
        {/* Dynamic Background Noise */}
        <div 
          className="absolute inset-0 pointer-events-none z-0 opacity-0 transition-opacity duration-1000"
          style={{ 
            opacity: progress > 0.5 ? (progress - 0.5) * 0.4 : 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
          }}
        />

        <div className="relative z-10 px-8 md:px-32 flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div className="max-w-xl transition-transform duration-500" style={{ transform: `translateX(${(1-progress) * -20}px)` }}>
            <h2 className="text-5xl md:text-7xl font-black italic nyt-serif tracking-tighter mb-4 leading-none">
              Arithmetic<br/>of Despair
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-md">
              The terminal phase of a nation is written in its ledger. 
              As the Rial loses its function, the society it binds together dissolves.
            </p>
          </div>

          <div className="mt-8 md:mt-0 text-right">
             <div className="flex flex-col items-end">
                <span className="nyt-sans text-[10px] uppercase tracking-[0.4em] text-red-600 font-bold mb-2">Market Value (IRR/USD)</span>
                <span className="text-5xl md:text-7xl font-black tracking-tighter tabular-nums">
                  {Math.floor(d3.interpolate(250000, 1450000)(progress)).toLocaleString()}
                </span>
                <div className="h-1 w-full bg-red-950 mt-2">
                  <div className="h-full bg-red-600 transition-all duration-300" style={{ width: `${progress * 100}%` }}></div>
                </div>
             </div>
          </div>
        </div>

        {/* D3 Canvas */}
        <div className="absolute inset-0 z-5 pointer-events-none">
          <svg ref={svgRef} className="w-full h-full overflow-visible" />
        </div>

        {/* Floating Scrollytelling Tips */}
        <div className="absolute bottom-12 left-8 md:left-32 nyt-sans text-[10px] uppercase tracking-[0.5em] text-gray-700 flex items-center space-x-4">
           <span className="animate-bounce">↓</span>
           <span>Keep scrolling to observe the terminal fall</span>
        </div>
      </div>
    </div>
  );
};

export default EconomicStrangulation;
