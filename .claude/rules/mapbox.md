---
paths:
  - "components/ResistanceMap.tsx"
---

# Mapbox GL Rules

## Initialization
```tsx
const map = useRef<mapboxgl.Map | null>(null);

useEffect(() => {
  mapboxgl.accessToken = MAPBOX_TOKEN;

  const m = new mapboxgl.Map({
    container: mapContainer.current,
    style: 'mapbox://styles/mapbox/dark-v11',
    center: [53.688, 32.427], // Iran
    zoom: 4.5,
    pitch: 60,
    bearing: -15,
    antialias: true
  });

  map.current = m;

  return () => {
    if (map.current) {
      map.current.remove();
      map.current = null;
    }
  };
}, []);
```

## 3D Terrain Setup
```tsx
map.current.addSource('mapbox-dem', {
  'type': 'raster-dem',
  'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
  'tileSize': 512,
  'maxzoom': 14
});
map.current.setTerrain({ 'source': 'mapbox-dem', 'exaggeration': 1.5 });
```

## Fill Extrusion for Data Points
- Use `fill-extrusion` layer type for 3D bars
- Height based on data value: `['get', 'height']`
- Color interpolation for intensity visualization

## Error Handling
- Catch map initialization errors
- Handle token validation (401/403)
- Provide fallback UI when map unavailable

## Custom Markers
- Use DOM elements with custom styling
- Apply pulse animation for active points
- Popup styling overrides in global CSS
