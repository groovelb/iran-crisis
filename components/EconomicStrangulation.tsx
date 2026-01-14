
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { DETAILED_ECON_DATA, DetailedEcon } from '../data/iranHistory';
import { ECONOMIC_CONTENT, ECON_LABELS_KO } from '../constants/economic';

const EconomicStrangulation: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [progress, setProgress] = useState(0);

  const content = ECONOMIC_CONTENT;

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const rect = scrollContainerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const totalScrollable = rect.height - windowHeight;
      const currentScroll = -rect.top;

      const p = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;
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
      .range([0, innerHeight + 400]);

    // Grid lines
    const yTicks = [250000, 500000, 750000, 1000000, 1250000, 1500000];
    g.selectAll(".grid-line")
      .data(yTicks)
      .enter()
      .append("line")
      .attr("x1", 0)
      .attr("x2", innerWidth)
      .attr("y1", d => y(d))
      .attr("y2", d => y(d))
      .attr("stroke", "#1a1a1a")
      .attr("stroke-dasharray", "2,4");

    g.selectAll(".tick-label")
      .data(yTicks)
      .enter()
      .append("text")
      .attr("x", -20)
      .attr("y", d => y(d))
      .attr("dy", "0.35em")
      .attr("text-anchor", "end")
      .attr("class", "text-[11px] fill-gray-600 font-medium")
      .text(d => `${(d / 1000).toLocaleString()}k`);

    // Line Generator
    const lineGenerator = d3.line<DetailedEcon>()
      .x(d => x(new Date(d.date)))
      .y(d => y(d.rialValue))
      .curve(d3.curveMonotoneX);

    // Drawing Path
    const fullPath = g.append("path")
      .datum(DETAILED_ECON_DATA)
      .attr("fill", "none")
      .attr("stroke-width", 2.5)
      .attr("d", lineGenerator);

    const totalLength = fullPath.node()?.getTotalLength() || 0;

    fullPath
      .attr("stroke-dasharray", `${totalLength} ${totalLength}`)
      .attr("stroke-dashoffset", totalLength * (1 - progress))
      .attr("stroke", "url(#collapse-gradient)");

    // Gradient
    const defs = svg.append("defs");
    const gradient = defs.append("linearGradient")
      .attr("id", "collapse-gradient")
      .attr("x1", "0%").attr("y1", "0%")
      .attr("x2", "0%").attr("y2", "100%");

    gradient.append("stop").attr("offset", "0%").attr("stop-color", "#ffffff");
    gradient.append("stop").attr("offset", "60%").attr("stop-color", "#ef4444");
    gradient.append("stop").attr("offset", "100%").attr("stop-color", "#450a0a");

    // Annotations
    DETAILED_ECON_DATA.forEach((d) => {
      if (d.label) {
        const pointX = x(new Date(d.date));
        const pointY = y(d.rialValue);

        const startDate = new Date("2021-01").getTime();
        const endDate = new Date("2026-02").getTime();
        const pointDate = new Date(d.date).getTime();
        const pointProgress = (pointDate - startDate) / (endDate - startDate);

        if (progress > pointProgress) {
          const anno = g.append("g")
            .attr("transform", `translate(${pointX}, ${pointY})`);

          anno.append("circle")
            .attr("r", 4)
            .attr("fill", "#ffffff");

          // Use Korean label if available
          const labelText = ECON_LABELS_KO[d.label] || d.label;
          anno.append("text")
            .attr("x", 12)
            .attr("y", -12)
            .attr("class", "font-serif text-[13px] fill-gray-300 font-medium")
            .text(labelText);

          anno.append("line")
            .attr("x1", 0).attr("y1", 0)
            .attr("x2", 8).attr("y2", -8)
            .attr("stroke", "rgba(255,255,255,0.3)")
            .attr("stroke-width", 1);
        }
      }
    });

    // Time Axis
    const xAxis = d3.axisBottom(x)
      .ticks(d3.timeYear.every(1))
      .tickFormat(d => d3.timeFormat("%Y")(d as Date));

    g.append("g")
      .attr("transform", `translate(0, ${innerHeight + 60})`)
      .attr("class", "text-gray-600 text-[10px] tracking-wide")
      .call(xAxis)
      .call(g => g.select(".domain").remove());

  }, [progress]);

  return (
    <div ref={scrollContainerRef} className="relative h-[500vh] bg-black z-20">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 transition-opacity duration-1000"
          style={{
            backgroundImage: 'url(/data/image/economic-strangulation.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.15) saturate(0.7)',
            opacity: 0.4 + progress * 0.3,
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/80 to-black/60" />

        {/* Subtle Noise Overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-1000"
          style={{
            opacity: progress > 0.5 ? (progress - 0.5) * 0.15 : 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
          }}
        />

        {/* Header */}
        <div className="relative z-10 px-8 md:px-16 lg:px-32 flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div className="max-w-xl" style={{ transform: `translateX(${(1 - progress) * -10}px)` }}>
            <span className="text-[11px] tracking-[0.15em] text-gray-500 uppercase font-medium block mb-4">
              {content.chapter.label}
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold text-white tracking-[-0.02em] mb-2 leading-[1.1]" style={{ wordSpacing: '0.08em' }}>
              {content.chapter.title}
            </h2>
            <p className="text-2xl text-white font-medium mb-5">{content.chapter.titleKo}</p>
            <p className="text-[16px] text-gray-300 font-medium leading-relaxed max-w-md">
              {content.description}
            </p>
          </div>

          {/* Live Value Display */}
          <div className="mt-8 md:mt-0 text-right">
            <div className="flex flex-col items-end">
              <span className="text-[10px] tracking-[0.15em] text-gray-500 uppercase mb-2">
                {content.currency.label}
              </span>
              <span className="font-serif text-5xl md:text-7xl font-light text-white tabular-nums tracking-tight">
                {Math.floor(d3.interpolate(250000, 1450000)(progress)).toLocaleString()}
              </span>
              <div className="h-px w-48 bg-gray-800 mt-4 overflow-hidden">
                <div
                  className="h-full bg-white/40 transition-all duration-300"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* D3 Canvas */}
        <div className="absolute inset-0 z-5 pointer-events-none">
          <svg ref={svgRef} className="w-full h-full overflow-visible" />
        </div>

        {/* Scroll Hint */}
        <div className="absolute bottom-10 left-8 md:left-16 lg:left-32 flex items-center space-x-3 text-gray-600">
          <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <span className="text-[10px] tracking-wide uppercase">{content.scrollHint}</span>
        </div>
      </div>
    </div>
  );
};

export default EconomicStrangulation;
