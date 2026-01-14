
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  VALUE_SHIFT_CONTENT,
  GENERATION_LABELS,
  GENERATIONAL_VALUES_KO,
  GENERATION_QUOTES_KO
} from '../constants/valueShift';

const ValueShift: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);

  const content = VALUE_SHIFT_CONTENT;

  // Intersection observer for scroll-triggered animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Animate progress when visible
  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const start = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimationProgress(eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible]);

  // D3 Radar Chart
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 80;

    const g = svg.append("g")
      .attr("transform", `translate(${centerX}, ${centerY})`);

    const axes = GENERATIONAL_VALUES_KO.length;
    const angleSlice = (Math.PI * 2) / axes;

    // Radial scale
    const rScale = d3.scaleLinear()
      .domain([0, 100])
      .range([0, radius]);

    // Grid circles
    const gridLevels = [20, 40, 60, 80, 100];

    gridLevels.forEach((level) => {
      g.append("circle")
        .attr("r", rScale(level))
        .attr("fill", "none")
        .attr("stroke", "#1a1a1a")
        .attr("stroke-width", level === 100 ? 1.5 : 0.5)
        .attr("stroke-dasharray", level === 100 ? "none" : "2,4");
    });

    // Grid level labels
    gridLevels.forEach((level) => {
      g.append("text")
        .attr("x", 8)
        .attr("y", -rScale(level) - 4)
        .attr("class", "text-[9px] fill-gray-600")
        .text(`${level}%`);
    });

    // Axis lines and labels
    GENERATIONAL_VALUES_KO.forEach((d, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      // Axis line
      g.append("line")
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", x)
        .attr("y2", y)
        .attr("stroke", "#333")
        .attr("stroke-width", 0.5);

      // Axis label (Korean)
      const labelRadius = radius + 35;
      const labelX = Math.cos(angle) * labelRadius;
      const labelY = Math.sin(angle) * labelRadius;

      g.append("text")
        .attr("x", labelX)
        .attr("y", labelY)
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "middle")
        .attr("class", "text-[11px] fill-gray-400 font-medium")
        .text(d.label);
    });

    // Create radar area path generator
    const radarLine = d3.lineRadial<number>()
      .angle((_, i) => angleSlice * i)
      .radius((d) => rScale(d))
      .curve(d3.curveLinearClosed);

    // Animated data points
    const data1979 = GENERATIONAL_VALUES_KO.map(d => d.generation1979 * animationProgress);
    const data2026 = GENERATIONAL_VALUES_KO.map(d => d.generation2026 * animationProgress);

    // THE ABYSS - Fill between the two generations
    const defs = svg.append("defs");

    const abyssGradient = defs.append("radialGradient")
      .attr("id", "abyss-gradient")
      .attr("cx", "50%")
      .attr("cy", "50%")
      .attr("r", "50%");

    abyssGradient.append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "rgba(127, 29, 29, 0.1)");

    abyssGradient.append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "rgba(239, 68, 68, 0.25)");

    // Draw abyss area (difference between generations)
    for (let i = 0; i < axes; i++) {
      const nextI = (i + 1) % axes;
      const angle1 = angleSlice * i - Math.PI / 2;
      const angle2 = angleSlice * nextI - Math.PI / 2;

      const inner1 = rScale(data1979[i]);
      const outer1 = rScale(data2026[i]);
      const inner2 = rScale(data1979[nextI]);
      const outer2 = rScale(data2026[nextI]);

      const pathData = `
        M ${Math.cos(angle1) * inner1} ${Math.sin(angle1) * inner1}
        L ${Math.cos(angle1) * outer1} ${Math.sin(angle1) * outer1}
        L ${Math.cos(angle2) * outer2} ${Math.sin(angle2) * outer2}
        L ${Math.cos(angle2) * inner2} ${Math.sin(angle2) * inner2}
        Z
      `;

      g.append("path")
        .attr("d", pathData)
        .attr("fill", "url(#abyss-gradient)")
        .attr("opacity", 0.8);
    }

    // 1979 Generation Area (inner, darker)
    g.append("path")
      .datum(data1979)
      .attr("d", radarLine)
      .attr("fill", "rgba(75, 75, 75, 0.3)")
      .attr("stroke", "#666")
      .attr("stroke-width", 1.5)
      .attr("stroke-dasharray", "4,3");

    // 2026 Generation Area (outer, brighter)
    g.append("path")
      .datum(data2026)
      .attr("d", radarLine)
      .attr("fill", "rgba(255, 255, 255, 0.08)")
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 2);

    // Data points for 1979
    GENERATIONAL_VALUES_KO.forEach((d, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      const r = rScale(d.generation1979 * animationProgress);

      g.append("circle")
        .attr("cx", Math.cos(angle) * r)
        .attr("cy", Math.sin(angle) * r)
        .attr("r", 4)
        .attr("fill", "#666")
        .attr("stroke", "#333")
        .attr("stroke-width", 1);
    });

    // Data points for 2026
    GENERATIONAL_VALUES_KO.forEach((d, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      const r = rScale(d.generation2026 * animationProgress);

      g.append("circle")
        .attr("cx", Math.cos(angle) * r)
        .attr("cy", Math.sin(angle) * r)
        .attr("r", 5)
        .attr("fill", "#ffffff")
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 2);
    });

    // Center label (Symbolic - English)
    g.append("text")
      .attr("x", 0)
      .attr("y", 0)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle")
      .attr("class", "text-[10px] fill-gray-600 tracking-widest uppercase")
      .text(content.radarChart.centerLabel);

  }, [animationProgress, content.radarChart.centerLabel]);

  // Calculate average gap
  const averageGap = Math.round(
    GENERATIONAL_VALUES_KO.reduce((acc, d) =>
      acc + Math.abs(d.generation2026 - d.generation1979), 0
    ) / GENERATIONAL_VALUES_KO.length * animationProgress
  );

  return (
    <section ref={containerRef} className="relative py-32 md:py-40 border-t border-gray-800/50 bg-black overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 transition-opacity duration-1000"
        style={{
          backgroundImage: 'url(/data/image/value-shift.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.12) saturate(0.5)',
          opacity: isVisible ? 0.5 : 0.2,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-black/70 to-black" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">

        {/* Section Header */}
        <div className="mb-20 max-w-2xl">
          <span className="text-[11px] tracking-[0.15em] text-gray-500 uppercase font-medium block mb-4">
            {content.chapter.label}
          </span>
          <h3 className="font-serif text-4xl md:text-5xl font-semibold text-white tracking-[-0.02em] leading-[1.1] mb-2" style={{ wordSpacing: '0.08em' }}>
            {content.chapter.title}
          </h3>
          <p className="text-2xl text-white font-medium mb-6">
            {content.chapter.subtitle}
          </p>
          <p className="text-[17px] text-gray-300 font-medium leading-relaxed">
            {content.chapter.description}
          </p>
        </div>

        {/* Main Visualization Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Radar Chart */}
          <div className="lg:col-span-7">
            <div className="bg-black border border-gray-800/50 p-6 md:p-8">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-[10px] tracking-[0.15em] uppercase text-gray-500">
                  {content.radarChart.title}
                </h4>
                <span className="text-[10px] text-gray-600">
                  {content.radarChart.source}
                </span>
              </div>

              {/* D3 Radar Chart SVG */}
              <div className="aspect-square max-w-[500px] mx-auto">
                <svg ref={svgRef} className="w-full h-full" />
              </div>

              {/* Legend */}
              <div className="mt-8 pt-6 border-t border-gray-800/50 flex flex-wrap items-center justify-center gap-8">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-0.5 bg-gray-500" style={{ borderTop: '2px dashed #666' }} />
                  <div className="flex flex-col">
                    <span className="text-[11px] text-gray-400 font-medium">
                      {content.legend.generation1979.title}
                    </span>
                    <span className="text-[9px] text-gray-600">
                      {content.legend.generation1979.subtitle}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-0.5 bg-white" />
                  <div className="flex flex-col">
                    <span className="text-[11px] text-gray-400 font-medium">
                      {content.legend.generation2026.title}
                    </span>
                    <span className="text-[9px] text-gray-600">
                      {content.legend.generation2026.subtitle}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-red-900/30 to-red-600/30 rounded-sm" />
                  <div className="flex flex-col">
                    <span className="text-[11px] text-gray-400 font-medium">
                      {content.legend.abyss.title}
                    </span>
                    <span className="text-[9px] text-gray-600">
                      {content.legend.abyss.subtitle}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Column */}
          <div className="lg:col-span-5 space-y-8">

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-black border border-gray-800/50 p-6">
                <span className="text-[9px] tracking-wide text-gray-500 uppercase block mb-3">
                  {content.stats.secularIdentity.label}
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="font-serif text-5xl font-light text-white">
                    {content.stats.secularIdentity.value}
                  </span>
                  <span className="text-lg text-gray-500">%</span>
                </div>
                <div className="mt-3 h-1 bg-gray-900 w-full">
                  <div
                    className="h-full bg-white/60 transition-all duration-1000"
                    style={{ width: `${content.stats.secularIdentity.value * animationProgress}%` }}
                  />
                </div>
              </div>
              <div className="bg-black border border-gray-800/50 p-6">
                <span className="text-[9px] tracking-wide text-gray-500 uppercase block mb-3">
                  {content.stats.clericalTrust.label}
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="font-serif text-5xl font-light text-red-500">
                    {content.stats.clericalTrust.value}
                  </span>
                  <span className="text-lg text-gray-500">%</span>
                </div>
                <div className="mt-3 h-1 bg-gray-900 w-full">
                  <div
                    className="h-full bg-red-600/60 transition-all duration-1000"
                    style={{ width: `${content.stats.clericalTrust.value * animationProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Abyss Metric */}
            <div className="bg-gradient-to-br from-red-950/20 to-black border border-red-900/30 p-6">
              <span className="text-[9px] tracking-wide text-red-400/70 uppercase block mb-3">
                {content.stats.averageGap.label}
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="font-serif text-6xl font-light text-white">
                  {averageGap}
                </span>
                <span className="text-xl text-gray-500">{content.stats.averageGap.unit}</span>
              </div>
              <p className="mt-4 text-[13px] text-gray-400 font-medium leading-relaxed">
                {content.stats.averageGap.description}
              </p>
            </div>

            {/* Data Source */}
            <p className="text-[12px] text-gray-600 leading-relaxed">
              {content.dataSource}
            </p>
          </div>
        </div>

        {/* Interview Quotes Section */}
        <div className="mt-24 pt-16 border-t border-gray-800/50">
          <div className="mb-12">
            <h4 className="text-[10px] tracking-[0.12em] uppercase text-gray-500 mb-2">
              {content.quotesSection.title}
            </h4>
            <p className="text-[15px] text-gray-400 font-medium">
              {content.quotesSection.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {GENERATION_QUOTES_KO.map((quote, index) => (
              <div
                key={index}
                className={`p-6 md:p-8 border transition-all duration-500 ${
                  quote.generation === '1979'
                    ? 'bg-gray-950/50 border-gray-800/50'
                    : 'bg-black border-gray-700/50'
                }`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: `translateY(${isVisible ? 0 : 20}px)`,
                  transitionDelay: `${index * 150 + 500}ms`
                }}
              >
                {/* Quote Header */}
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-[9px] tracking-widest uppercase font-medium ${
                    quote.generation === '1979' ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {GENERATION_LABELS[quote.generation]}
                  </span>
                  <span className="text-[10px] text-gray-600">
                    {quote.location} · {quote.age}세
                  </span>
                </div>

                {/* Quote Text */}
                <blockquote className={`font-serif text-[18px] md:text-[20px] leading-relaxed mb-5 ${
                  quote.generation === '1979' ? 'text-gray-400' : 'text-white'
                }`}>
                  "{quote.quote}"
                </blockquote>

                {/* Context */}
                <p className="text-[12px] text-gray-600">
                  — {quote.context}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mt-20 max-w-xl">
          <p className="text-[15px] text-gray-400 font-medium leading-relaxed">
            {content.closing}
          </p>
        </div>

      </div>
    </section>
  );
};

export default ValueShift;
