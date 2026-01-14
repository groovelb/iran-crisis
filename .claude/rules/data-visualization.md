---
paths:
  - "components/**/*.tsx"
  - "data/**/*.ts"
---

# Data Visualization Rules

## D3.js Integration
- D3는 scales, generators, axes 계산에만 사용
- DOM 조작은 React의 useEffect 내에서 수행
- SVG elements는 D3로 생성하되 React state가 업데이트 트리거

## Chart Pattern
```tsx
useEffect(() => {
  if (!svgRef.current) return;
  const svg = d3.select(svgRef.current);
  svg.selectAll("*").remove(); // Clear before redraw
  // ... D3 drawing logic
}, [progress]); // Redraw on progress change
```

## Color Scale (Collapse Theme)
- Low values: `#444` (neutral gray)
- Mid values: `#ef4444` (warning red)
- High values: `#7f1d1d` (dark red)
- Gradient: `#ef4444` → `#450a0a`

## Annotations
- Label font: `.nyt-serif italic text-xs fill-gray-200`
- Connection lines: white, stroke-width 0.5
- Circles: `#ef4444`, radius 4px

## Responsive Charts
- Use `svgRef.current.clientWidth/Height` for dimensions
- Generous margins: `{ top: 120, right: 150, bottom: 200, left: 150 }`
- Font sizes: `text-[10px]` for axis labels, `text-xs` for annotations
