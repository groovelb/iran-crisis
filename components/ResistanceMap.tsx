
import React, { useEffect, useRef, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import { MAP_CONTENT, MAP_STEPS_KO } from '../constants/resistanceMap';

const MAPBOX_TOKEN = 'pk.eyJ1IjoiZ3Jvb3ZlbGIiLCJhIjoiY21mbnhpZmZwMGtheDJqc2ptcW01eXh3eiJ9.pdtvTa48RFz_QMlEbLeoig';

// ============================================
// DATA: Iran Cities & Regions
// ============================================
const IRAN_CITIES = [
  { name: "Tehran", coords: [51.389, 35.6892], province: "Tehran" },
  { name: "Mashhad", coords: [59.6062, 36.2605], province: "Razavi Khorasan" },
  { name: "Isfahan", coords: [51.6548, 32.6539], province: "Isfahan" },
  { name: "Karaj", coords: [50.9915, 35.8355], province: "Alborz" },
  { name: "Shiraz", coords: [52.5311, 29.5918], province: "Fars" },
  { name: "Tabriz", coords: [46.2919, 38.08], province: "East Azerbaijan" },
  { name: "Qom", coords: [50.8764, 34.6401], province: "Qom" },
  { name: "Ahvaz", coords: [48.6692, 31.3183], province: "Khuzestan" },
  { name: "Kermanshah", coords: [47.065, 34.3142], province: "Kermanshah" },
  { name: "Urmia", coords: [45.0761, 37.5527], province: "West Azerbaijan" },
  { name: "Rasht", coords: [49.5886, 37.2682], province: "Gilan" },
  { name: "Zahedan", coords: [60.8629, 29.4963], province: "Sistan-Baluchestan" },
  { name: "Hamadan", coords: [48.5146, 34.7989], province: "Hamadan" },
  { name: "Kerman", coords: [57.0879, 30.2839], province: "Kerman" },
  { name: "Yazd", coords: [54.3675, 31.8974], province: "Yazd" },
  { name: "Ardabil", coords: [48.2933, 38.2498], province: "Ardabil" },
  { name: "Bandar Abbas", coords: [56.2808, 27.1832], province: "Hormozgan" },
  { name: "Arak", coords: [49.6891, 34.0954], province: "Markazi" },
  { name: "Sanandaj", coords: [46.9988, 35.3097], province: "Kurdistan" },
  { name: "Zanjan", coords: [48.4787, 36.6736], province: "Zanjan" },
  { name: "Khorramabad", coords: [48.3558, 33.4878], province: "Lorestan" },
  { name: "Gorgan", coords: [54.4351, 36.8427], province: "Golestan" },
  { name: "Sari", coords: [53.0601, 36.5659], province: "Mazandaran" },
  { name: "Qazvin", coords: [50.0049, 36.2688], province: "Qazvin" },
  { name: "Bojnurd", coords: [57.329, 37.4747], province: "North Khorasan" },
  { name: "Birjand", coords: [59.2211, 32.8649], province: "South Khorasan" },
  { name: "Ilam", coords: [46.4227, 33.6374], province: "Ilam" },
  { name: "Bushehr", coords: [50.8388, 28.9684], province: "Bushehr" },
  { name: "Semnan", coords: [53.397, 35.5769], province: "Semnan" },
  { name: "Yasuj", coords: [51.588, 30.6684], province: "Kohgiluyeh" },
  { name: "Shahr-e Kord", coords: [50.8572, 32.3256], province: "Chaharmahal" },
];

const SLOGANS = [
  "زن، زندگی، آزادی — 여성, 생명, 자유",
  "مرگ بر دیکتاتور — 독재자에게 죽음을",
  "ما برنمی‌گردیم — 우리는 돌아가지 않는다",
  "نان، کار، آزادی — 빵, 일자리, 자유",
  "ایران خون می‌ریزد — 이란이 피 흘린다",
];

const BLACKOUT_REGIONS = [
  { province: "Sistan-Baluchestan", severity: 0.95 },
  { province: "Kurdistan", severity: 0.85 },
  { province: "Khuzestan", severity: 0.75 },
  { province: "West Azerbaijan", severity: 0.70 },
  { province: "Kermanshah", severity: 0.65 },
];

const STRIKE_POINTS = [
  { name: "Fordow Enrichment Site", coords: [50.8, 34.8], type: "nuclear" },
  { name: "IRGC HQ Tehran", coords: [51.4, 35.7], type: "military" },
  { name: "Bandar Abbas Port", coords: [56.2, 27.1], type: "naval" },
  { name: "Bushehr Nuclear Facility", coords: [50.8, 28.8], type: "nuclear" },
];

// ============================================
// COMPONENT
// ============================================
const ResistanceMap: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const prevStepRef = useRef<string>('');

  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(MAP_STEPS_KO[0]);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);

  const content = MAP_CONTENT;

  // ============================================
  // CITY DATA GENERATION
  // ============================================
  const createHexagon = (lng: number, lat: number, size: number = 0.08): number[][] => {
    const coords = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      coords.push([
        lng + size * Math.cos(angle),
        lat + size * Math.sin(angle) * 0.7
      ]);
    }
    coords.push(coords[0]);
    return coords;
  };

  const generateCityData = useCallback(() => {
    const cities: any[] = [];

    IRAN_CITIES.forEach((city, i) => {
      const casualties = Math.floor(20 + Math.random() * 100);
      const blackoutRegion = BLACKOUT_REGIONS.find(r => r.province === city.province);

      cities.push({
        type: 'Feature',
        properties: {
          id: i,
          name: city.name,
          province: city.province,
          casualties,
          intensity: 5 + Math.random() * 5,
          slogan: SLOGANS[Math.floor(Math.random() * SLOGANS.length)],
          height: casualties * 800,
          blackoutSeverity: blackoutRegion?.severity || 0.2,
          isBlackedOut: !!blackoutRegion
        },
        geometry: {
          type: 'Polygon',
          coordinates: [createHexagon(city.coords[0], city.coords[1])]
        }
      });
    });

    const iranBounds = { minLng: 44.5, maxLng: 63.5, minLat: 25.5, maxLat: 39.5 };

    for (let i = IRAN_CITIES.length; i < 180; i++) {
      const lng = iranBounds.minLng + Math.random() * (iranBounds.maxLng - iranBounds.minLng);
      const lat = iranBounds.minLat + Math.random() * (iranBounds.maxLat - iranBounds.minLat);

      if (lat > 38 && lng < 47) continue;
      if (lat < 27 && lng > 58) continue;

      const casualties = Math.floor(5 + Math.random() * 80);
      const isBlackedOut = Math.random() > 0.7;

      cities.push({
        type: 'Feature',
        properties: {
          id: i,
          name: `섹터 ${String(i + 100).padStart(3, '0')}`,
          province: "Unknown",
          casualties,
          intensity: Math.random() * 10,
          slogan: SLOGANS[Math.floor(Math.random() * SLOGANS.length)],
          height: casualties * 800,
          blackoutSeverity: isBlackedOut ? 0.5 + Math.random() * 0.5 : 0.1,
          isBlackedOut
        },
        geometry: {
          type: 'Polygon',
          coordinates: [createHexagon(lng, lat, 0.06)]
        }
      });
    }

    return cities.slice(0, 180);
  }, []);

  // ============================================
  // SCROLL PROGRESS TRACKING
  // ============================================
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ============================================
  // STEP TRANSITIONS (flyTo)
  // ============================================
  useEffect(() => {
    if (!map.current || !isMapLoaded) return;

    const currentStep = MAP_STEPS_KO.find(
      step => progress >= step.progressRange[0] && progress < step.progressRange[1]
    ) || MAP_STEPS_KO[MAP_STEPS_KO.length - 1];

    if (currentStep.id !== prevStepRef.current) {
      map.current.flyTo({
        center: currentStep.camera.center,
        zoom: currentStep.camera.zoom,
        pitch: currentStep.camera.pitch,
        bearing: currentStep.camera.bearing,
        duration: 2000,
        essential: true
      });

      setActiveStep(currentStep);
      prevStepRef.current = currentStep.id;

      // Update layer opacity based on blackout level
      try {
        const blackoutOpacity = Math.min(0.6, (currentStep.blackoutLevel / 5) * 0.5);
        if (map.current.getLayer('blackout-overlay')) {
          map.current.setPaintProperty('blackout-overlay', 'fill-opacity', blackoutOpacity);
        }
      } catch (e) {
        // Layer may not exist yet
      }
    }
  }, [progress, isMapLoaded]);

  // ============================================
  // MAP INITIALIZATION
  // ============================================
  useEffect(() => {
    if (!mapContainerRef.current) return;

    try {
      mapboxgl.accessToken = MAPBOX_TOKEN;

      const m = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        center: [53.7, 32.4],
        zoom: 4.5,
        pitch: 45,
        bearing: 0,
        antialias: true,
        interactive: false // Disable all user interactions
      });

      map.current = m;

      m.on('error', (e: any) => {
        console.warn('Mapbox error:', e);
        if (e.error?.status === 401 || e.error?.status === 403) {
          setMapError("Invalid Mapbox token");
        }
      });

      m.on('load', () => {
        if (!map.current) return;

        try {
          // 3D Terrain
          map.current.addSource('mapbox-dem', {
            type: 'raster-dem',
            url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
            tileSize: 512,
            maxzoom: 14
          });
          map.current.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });

          // Sky
          map.current.addLayer({
            id: 'sky',
            type: 'sky',
            paint: {
              'sky-type': 'atmosphere',
              'sky-atmosphere-sun': [0.0, 90.0],
              'sky-atmosphere-sun-intensity': 5
            }
          });

          const cityData = generateCityData();

          // Protest cities source
          map.current.addSource('protest-cities', {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: cityData as any }
          });

          // Blackout zones source
          map.current.addSource('blackout-zones', {
            type: 'geojson',
            data: {
              type: 'FeatureCollection',
              features: cityData.filter((c: any) => c.properties.isBlackedOut) as any
            }
          });

          // Blackout overlay layer
          map.current.addLayer({
            id: 'blackout-overlay',
            type: 'fill',
            source: 'blackout-zones',
            paint: {
              'fill-color': '#000000',
              'fill-opacity': 0
            }
          });

          // 3D protest pillars
          map.current.addLayer({
            id: 'protest-bars',
            type: 'fill-extrusion',
            source: 'protest-cities',
            paint: {
              'fill-extrusion-color': [
                'case',
                ['get', 'isBlackedOut'],
                ['interpolate', ['linear'], ['get', 'casualties'], 0, '#1a1a2e', 50, '#4a1515', 100, '#2d0a0a'],
                ['interpolate', ['linear'], ['get', 'casualties'], 0, '#444444', 30, '#b91c1c', 60, '#ef4444', 100, '#7f1d1d']
              ],
              'fill-extrusion-height': ['get', 'height'],
              'fill-extrusion-base': 0,
              'fill-extrusion-opacity': 0.9,
              'fill-extrusion-vertical-gradient': true
            }
          });

          // Glow effect
          map.current.addLayer({
            id: 'protest-glow',
            type: 'fill',
            source: 'protest-cities',
            paint: {
              'fill-color': '#ef4444',
              'fill-opacity': ['interpolate', ['linear'], ['get', 'casualties'], 0, 0, 50, 0.15, 100, 0.3]
            }
          });

          // Strike point markers
          STRIKE_POINTS.forEach(point => {
            const el = document.createElement('div');
            el.className = 'strike-marker';
            el.innerHTML = `
              <div style="width:24px;height:24px;border-radius:50%;background:radial-gradient(circle,#ef4444 0%,#7f1d1d 100%);border:2px solid #ef4444;box-shadow:0 0 30px #ef4444;position:relative;">
                <div style="position:absolute;top:-8px;left:-8px;width:40px;height:40px;border-radius:50%;border:2px solid rgba(239,68,68,0.5);animation:strike-pulse 2s ease-out infinite;"></div>
              </div>
            `;

            const marker = new mapboxgl.Marker(el)
              .setLngLat(point.coords as [number, number])
              .addTo(map.current!);

            markersRef.current.push(marker);
          });

          setIsMapLoaded(true);
        } catch (err) {
          console.error("Map layer setup failed:", err);
        }
      });
    } catch (err) {
      console.error("Mapbox init failed:", err);
      setMapError("Failed to initialize map");
    }

    return () => {
      markersRef.current.forEach(m => m.remove());
      markersRef.current = [];
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [generateCityData]);

  // ============================================
  // RENDER
  // ============================================
  const mapBrightness = activeStep.blackoutLevel > 3
    ? `brightness(${Math.max(0.4, 1 - (activeStep.blackoutLevel - 3) * 0.25)})`
    : 'brightness(1)';

  return (
    <section ref={containerRef} className="relative h-[600vh] bg-black">
      <style>{`
        @keyframes strike-pulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .narrative-enter {
          animation: fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
      `}</style>

      {/* Sticky Map Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Background Image Layer (visible during load or blackout) */}
        <div
          className="absolute inset-0 z-0 transition-opacity duration-1000"
          style={{
            backgroundImage: 'url(/data/image/resistance_map.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.25) saturate(0.6)',
            opacity: !isMapLoaded || activeStep.blackoutLevel > 3 ? 0.6 : 0.15,
          }}
        />

        {/* Map Layer */}
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{ filter: mapBrightness }}
        >
          {mapError ? (
            <div className="flex items-center justify-center h-full bg-gray-950">
              <div className="text-center">
                <p className="font-serif text-xl text-gray-400 mb-2">{content.mapError.title}</p>
                <p className="text-xs text-gray-600">{mapError}</p>
              </div>
            </div>
          ) : (
            <div ref={mapContainerRef} className="w-full h-full" />
          )}
        </div>

        {/* Blackout Overlay - Restrained */}
        {activeStep.blackoutLevel > 4 && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-20 pointer-events-none">
            <div className="text-center">
              <p className="text-xs tracking-[0.12em] text-gray-500 uppercase mb-4">
                {content.blackout.label}
              </p>
              <h4 className="font-serif text-4xl md:text-5xl font-semibold text-white tracking-[-0.02em] mb-1" style={{ wordSpacing: '0.08em' }}>
                {content.blackout.title}
              </h4>
              <p className="text-xl text-white font-medium mb-3">{content.blackout.titleKo}</p>
              <p className="text-sm text-gray-300 font-medium">
                {content.blackout.description}
              </p>
              <div className="mt-6 flex items-center justify-center space-x-2">
                <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                <span className="text-xs text-red-500 uppercase tracking-[0.12em]">{content.blackout.status}</span>
              </div>
            </div>
          </div>
        )}

        {/* Narrative Card - NYT Editorial Style */}
        <div className="absolute bottom-12 left-8 md:left-12 w-full max-w-[420px] z-10 pointer-events-none">
          <div
            key={activeStep.id}
            className="narrative-enter bg-black/85 backdrop-blur-sm border-l border-gray-700 p-8 md:p-10"
          >
            {/* Step Label - Subtle */}
            <span className="text-[11px] tracking-[0.12em] text-gray-500 font-medium uppercase block mb-5">
              {activeStep.narrative.label}
            </span>

            {/* Main Title - Roman, No Italic */}
            <h3 className="font-serif text-[32px] md:text-[38px] font-semibold text-white leading-[1.15] mb-2 tracking-[-0.02em]" style={{ wordSpacing: '0.06em' }}>
              {activeStep.narrative.title}
            </h3>
            <p className="text-xl text-white font-medium mb-5">{activeStep.narrative.titleKo}</p>

            {/* Body - Comfortable Reading */}
            <p className="text-[16px] md:text-[17px] text-gray-200 font-medium leading-[1.75] mb-8">
              {activeStep.narrative.body}
            </p>

            {/* Stat Block - Light Numbers */}
            {activeStep.narrative.stat && (
              <div className="pt-7 border-t border-gray-800/60">
                <span className="text-[11px] text-gray-500 tracking-wide block mb-2">
                  {activeStep.narrative.stat.label}
                </span>
                <div className="flex items-baseline space-x-3">
                  <span className="text-[52px] font-light text-white tabular-nums leading-none">
                    {activeStep.narrative.stat.value}
                  </span>
                  {activeStep.narrative.stat.unit && (
                    <span className="text-[14px] text-gray-500">{activeStep.narrative.stat.unit}</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Step Indicators - Minimal Dots */}
        <div className="absolute bottom-12 right-8 md:right-12 z-10 flex flex-col items-end space-y-3">
          {MAP_STEPS_KO.map((step) => (
            <div
              key={step.id}
              className="flex items-center space-x-3 transition-all duration-500"
            >
              {activeStep.id === step.id && (
                <span className="text-[10px] text-gray-400 tracking-wide hidden md:block">
                  {step.narrative.label.toLowerCase()}
                </span>
              )}
              <div
                className={`rounded-full transition-all duration-500 ${
                  activeStep.id === step.id
                    ? 'w-2.5 h-2.5 bg-white'
                    : 'w-1.5 h-1.5 bg-gray-600'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Legend - Inline, Minimal */}
        <div className="absolute top-8 right-8 md:right-12 z-10">
          <div className="flex flex-col space-y-3 text-[10px] text-gray-500">
            <div className="flex items-center space-x-2">
              <span className="w-1 h-5 bg-gradient-to-t from-red-900/80 to-red-500/80 rounded-sm" />
              <span>{content.legend.casualties}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600/80" />
              <span>{content.legend.strikeTarget}</span>
            </div>
          </div>
        </div>

        {/* Progress Bar - Subtle */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-900/50 z-10">
          <div
            className="h-full bg-white/30 transition-all duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        {/* Chapter Header - Clean */}
        <div className="absolute top-8 left-8 md:left-12 z-10">
          <span className="text-[11px] tracking-[0.12em] text-gray-500 font-medium uppercase block mb-2">
            {content.chapter.label}
          </span>
          <h2 className="font-serif text-[22px] font-medium text-white/90 tracking-[-0.01em] mb-1" style={{ wordSpacing: '0.05em' }}>
            {content.chapter.title}
          </h2>
          <p className="text-lg text-white font-medium">{content.chapter.titleKo}</p>
        </div>

        {/* Data Source - Bottom */}
        <div className="absolute bottom-5 left-8 md:left-12 z-10">
          <span className="text-[9px] text-gray-600 tracking-wide">
            {content.dataSource}
          </span>
        </div>

        {/* Scroll Hint - First step only */}
        {activeStep.id === 'overview' && (
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-pulse">
            <span className="text-[10px] text-gray-500 tracking-wider mb-2">{content.scrollHint}</span>
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        )}
      </div>
    </section>
  );
};

export default ResistanceMap;
