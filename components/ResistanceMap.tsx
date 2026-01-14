
import React, { useEffect, useRef, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';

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
  "زن، زندگی، آزادی — Woman, Life, Freedom",
  "مرگ بر دیکتاتور — Death to the Dictator",
  "ما برنمی‌گردیم — We will not go back",
  "نان، کار، آزادی — Bread, Jobs, Liberty",
  "ایران خون می‌ریزد — Iran is bleeding",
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
// SCROLLYTELLING STEPS
// ============================================
interface MapStep {
  id: string;
  progressRange: [number, number];
  camera: {
    center: [number, number];
    zoom: number;
    pitch: number;
    bearing: number;
  };
  narrative: {
    label: string;
    title: string;
    body: string;
    stat?: { label: string; value: string; unit?: string };
  };
  blackoutLevel: number;
  highlightType?: 'strike' | 'blackout' | 'defection';
}

const MAP_STEPS: MapStep[] = [
  {
    id: 'overview',
    progressRange: [0, 0.14],
    camera: { center: [53.7, 32.4], zoom: 4.5, pitch: 45, bearing: 0 },
    narrative: {
      label: "NATIONAL OVERVIEW",
      title: "The Map of Resistance",
      body: "By February 2026, 180 points of friction have emerged across Iran. Each pillar represents a site where citizens have risen — and fallen. The regime's control, once absolute, now exists only in pockets.",
      stat: { label: "Active Protest Sites", value: "180", unit: "cities" }
    },
    blackoutLevel: 0
  },
  {
    id: 'tehran',
    progressRange: [0.14, 0.28],
    camera: { center: [51.42, 35.72], zoom: 9, pitch: 60, bearing: -25 },
    narrative: {
      label: "THE CAPITAL",
      title: "Tehran Under Siege",
      body: "The heart of the regime beats its last. After the July strikes destroyed IRGC headquarters, the capital became ungovernable. Protests now stretch from Azadi Square to the gates of the Supreme Leader's compound.",
      stat: { label: "Verified Casualties", value: "2,847", unit: "Tehran Metro" }
    },
    blackoutLevel: 1,
    highlightType: 'strike'
  },
  {
    id: 'kurdistan',
    progressRange: [0.28, 0.42],
    camera: { center: [46.8, 36.2], zoom: 7, pitch: 55, bearing: 15 },
    narrative: {
      label: "ETHNIC PERIPHERY",
      title: "Kurdistan Rising",
      body: "The Kurdish regions, long marginalized, have become the vanguard of resistance. In Sanandaj and Mahabad, armed militias now control entire districts. The regime's response: total internet blackout.",
      stat: { label: "Internet Blackout", value: "85%", unit: "packet loss" }
    },
    blackoutLevel: 3,
    highlightType: 'blackout'
  },
  {
    id: 'sistan',
    progressRange: [0.42, 0.56],
    camera: { center: [60.5, 28.8], zoom: 6.5, pitch: 50, bearing: -10 },
    narrative: {
      label: "THE FORGOTTEN PROVINCE",
      title: "Sistan-Baluchestan: Darkness",
      body: "Iran's poorest province has been plunged into total darkness. 95% of internet traffic is blocked. Yet even without connectivity, the Baluchi people resist. Their protests are documented only when smuggled footage reaches the outside world.",
      stat: { label: "Network Status", value: "95%", unit: "blocked" }
    },
    blackoutLevel: 5,
    highlightType: 'blackout'
  },
  {
    id: 'strikes',
    progressRange: [0.56, 0.70],
    camera: { center: [52.5, 30.5], zoom: 5.5, pitch: 55, bearing: 20 },
    narrative: {
      label: "12-DAY WAR",
      title: "The Strikes That Shattered Myth",
      body: "July 2025. Precision strikes obliterate Fordow, Bushehr, and IRGC command centers. The myth of regime invincibility dies in 12 days. The military, demoralized and decapitated, begins to fracture.",
      stat: { label: "Strategic Targets", value: "4", unit: "destroyed" }
    },
    blackoutLevel: 2,
    highlightType: 'strike'
  },
  {
    id: 'defection',
    progressRange: [0.70, 0.85],
    camera: { center: [55.5, 33.0], zoom: 5.2, pitch: 50, bearing: -15 },
    narrative: {
      label: "THE GRAND DEFECTION",
      title: "When Soldiers Stopped Shooting",
      body: "Mashhad. Shiraz. Tabriz. One by one, garrison commanders declare neutrality. In the holy city of Qom, Revolutionary Guards refuse to fire on pilgrims. The regime's muscle has atrophied.",
      stat: { label: "Defected Units", value: "65%", unit: "of regional forces" }
    },
    blackoutLevel: 1,
    highlightType: 'defection'
  },
  {
    id: 'collapse',
    progressRange: [0.85, 1.0],
    camera: { center: [53.7, 32.4], zoom: 4.2, pitch: 60, bearing: 0 },
    narrative: {
      label: "SYSTEM FAILURE",
      title: "The Unraveling Complete",
      body: "By January 2026, the Islamic Republic exists in name only. Central authority has evaporated. What remains is a nation in transition — its future unwritten, its people finally free to imagine what comes next.",
      stat: { label: "Regime Control", value: "<15%", unit: "of territory" }
    },
    blackoutLevel: 4
  }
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
  const [activeStep, setActiveStep] = useState<MapStep>(MAP_STEPS[0]);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);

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
          name: `Sector ${String(i + 100).padStart(3, '0')}`,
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

    const currentStep = MAP_STEPS.find(
      step => progress >= step.progressRange[0] && progress < step.progressRange[1]
    ) || MAP_STEPS[MAP_STEPS.length - 1];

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
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .narrative-card {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>

      {/* Sticky Map Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Map */}
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{ filter: mapBrightness }}
        >
          {mapError ? (
            <div className="flex items-center justify-center h-full bg-gray-950 text-gray-400">
              <div className="text-center">
                <p className="nyt-serif italic text-xl text-red-500 mb-2">Map Unavailable</p>
                <p className="nyt-sans text-xs">{mapError}</p>
              </div>
            </div>
          ) : (
            <div ref={mapContainerRef} className="w-full h-full" />
          )}
        </div>

        {/* Blackout Overlay */}
        {activeStep.blackoutLevel > 4 && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20 pointer-events-none">
            <div className="text-center">
              <h4 className="text-5xl font-black italic nyt-serif text-red-600 animate-pulse">
                CONNECTIVITY LOST
              </h4>
              <p className="nyt-sans text-sm tracking-widest text-red-400 mt-4 uppercase">
                Internet Shutdown Active
              </p>
            </div>
          </div>
        )}

        {/* Narrative Card */}
        <div className="absolute bottom-8 left-8 w-full max-w-md z-10 pointer-events-none">
          <div
            key={activeStep.id}
            className="narrative-card bg-black/90 backdrop-blur-md border-l-4 border-red-600 p-8 shadow-2xl"
          >
            <span className="nyt-sans text-[10px] uppercase tracking-[0.3em] text-red-600 font-bold mb-3 block">
              {activeStep.narrative.label}
            </span>
            <h3 className="nyt-serif text-3xl md:text-4xl font-black italic text-white mb-4 leading-tight">
              {activeStep.narrative.title}
            </h3>
            <p className="text-gray-400 text-base leading-relaxed mb-6">
              {activeStep.narrative.body}
            </p>

            {activeStep.narrative.stat && (
              <div className="pt-6 border-t border-gray-800">
                <span className="nyt-sans text-[9px] uppercase tracking-widest text-gray-600 block mb-1">
                  {activeStep.narrative.stat.label}
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl font-black text-red-500 tabular-nums">
                    {activeStep.narrative.stat.value}
                  </span>
                  {activeStep.narrative.stat.unit && (
                    <span className="text-sm text-gray-500">{activeStep.narrative.stat.unit}</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Step Indicators */}
        <div className="absolute bottom-8 right-8 z-10 flex flex-col space-y-2">
          {MAP_STEPS.map((step, i) => (
            <div
              key={step.id}
              className={`flex items-center space-x-3 transition-all duration-300 ${
                activeStep.id === step.id ? 'opacity-100' : 'opacity-40'
              }`}
            >
              <span className={`nyt-sans text-[9px] uppercase tracking-wider ${
                activeStep.id === step.id ? 'text-red-500' : 'text-gray-600'
              }`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div
                className={`h-1 transition-all duration-500 ${
                  activeStep.id === step.id ? 'w-8 bg-red-600' : 'w-4 bg-gray-700'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="absolute top-8 right-8 z-10">
          <div className="bg-black/80 backdrop-blur-md p-4 border border-gray-800 w-48">
            <span className="nyt-sans text-[9px] uppercase tracking-widest text-gray-500 block mb-3">
              Legend
            </span>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-6 bg-gradient-to-t from-red-900 to-red-500 rounded-sm"></div>
                <span className="text-[10px] text-gray-400">Casualties</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-600 shadow-[0_0_8px_#ef4444]"></div>
                <span className="text-[10px] text-gray-400">Strike Target</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-800 border border-gray-600"></div>
                <span className="text-[10px] text-gray-400">Blackout Zone</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900 z-10">
          <div
            className="h-full bg-red-600 transition-all duration-100"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        {/* Chapter Header */}
        <div className="absolute top-8 left-8 z-10">
          <span className="nyt-sans text-[10px] uppercase tracking-[0.4em] text-red-600 font-bold block mb-2">
            Chapter 4
          </span>
          <h2 className="nyt-serif text-xl font-bold text-white/80">
            The Physical Resistance
          </h2>
        </div>

        {/* Data Source */}
        <div className="absolute bottom-16 left-8 z-10">
          <span className="nyt-sans text-[8px] uppercase tracking-widest text-gray-600">
            Data: HRANA / NetBlocks / Simulation Jan 2026
          </span>
        </div>
      </div>
    </section>
  );
};

export default ResistanceMap;
