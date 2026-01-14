---
paths:
  - "components/**/*.tsx"
---

# Scrollytelling Pattern Rules

## Scroll Progress Calculation
```tsx
const [progress, setProgress] = useState(0);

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
  handleScroll(); // Initial sync
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

## Sticky Container Pattern
```tsx
<section ref={containerRef} className="relative h-[500vh]">
  <div className="sticky top-0 h-screen w-full overflow-hidden">
    {/* Content that stays visible while scrolling */}
  </div>
</section>
```

## Height Guidelines
- Timeline: `h-[650vh]` (long horizontal journey)
- Economic chart: `h-[500vh]` (medium scroll)
- Map section: standard height (no scrollytelling)

## Progress-Based Animations
- Opacity: `style={{ opacity: 0.15 + (progress * 0.85) }}`
- Translation: `style={{ transform: \`translateX(\${progress * -totalWidth}px)\` }}`
- Scale: `style={{ transform: \`scale(\${0.85 + progress * 0.15})\` }}`
- D3 interpolation: `d3.interpolate(startValue, endValue)(progress)`

## Performance
- Always use `{ passive: true }` for scroll listeners
- Cleanup listeners in useEffect return function
- Avoid heavy computations inside scroll handlers
