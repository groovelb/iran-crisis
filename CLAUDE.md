# Project Iran: The Unraveling

## Project Overview
NYT Upshot 스타일의 인터랙티브 데이터 저널리즘 프로젝트. 2026년 이란 신정 체제 붕괴를 가정한 **데이터 기반 사후 보고서(Post-mortem)** 형식의 스크롤리텔링 리포트.

## Tech Stack
- **Framework:** React 18 + TypeScript + Vite
- **Data Viz:** D3.js 7.9, Recharts 2.12
- **Maps:** Mapbox GL 3.1 (3D Terrain enabled)
- **Styling:** Tailwind CSS (CDN)
- **Package Manager:** pnpm

## Commands
```bash
pnpm dev      # Dev server at localhost:3000
pnpm build    # Production build
pnpm preview  # Preview production build
```

## Architecture

### Component Structure
```
App.tsx                    # Main app, 5-chapter narrative flow
components/
  Header.tsx               # Fixed header
  Hero.tsx                 # Intro section
  HistoryTimeline.tsx      # Ch1: Horizontal scroll timeline (1953-2026)
  EconomicStrangulation.tsx # Ch2: D3 scrollytelling chart (Rial collapse)
  SecurityCollapse.tsx     # Ch3: Military defection data
  ResistanceMap.tsx        # Ch4: Mapbox 3D map with 180 protest points
  ValueShift.tsx           # Ch5: Secularization trend chart
data/
  iranHistory.ts           # Historical events, economic data, survey data
types.ts                   # TypeScript interfaces
```

### Data Types
- `HistoricalEvent`: 역사적 이벤트 (year, title, description, category, impactScale)
- `EconomicData`: 경제 지표 (date, rialValue, inflationRate, unemploymentRate)
- `SecurityStatus`: 군부 상황 (region, defectedUnits, loyalistStrength, conflictIntensity)
- `DetailedEcon`: 상세 환율 데이터 (date, rialValue, cpi, label)

## Design System

### Color Palette
- **Primary (Warning/Resistance):** `#ef4444` (red-500)
- **Background:** `#000000` (pure black)
- **Text Primary:** `#f1f1f1`
- **Text Secondary:** `#9ca3af` (gray-400)
- **Border/Grid:** `#222`, `#333`, `#111`
- **Gradient:** `#ef4444` → `#450a0a` (collapse effect)

### Typography (NYT Standard)
- **Headlines:** `Playfair Display` (.nyt-serif) - 서사적 장엄함
- **Data Labels:** `Inter` (.nyt-sans) - 객관적 분석
- **Body Text:** `Crimson Pro` - 깊이 있는 통찰
- **Tracking:** uppercase labels use `tracking-[0.4em]` to `tracking-widest`

### Visual Effects
- **CRT Scanline Overlay:** 기록물/기밀 문서 질감
- **Pulse Animation:** 적색 점멸로 긴박감 조성
- **Noise Texture:** 경제 붕괴 시각화에 동적 노이즈 오버레이
- **Selection Color:** `selection:bg-[#ff0000] selection:text-white`

## Scrollytelling Pattern
모든 챕터는 **sticky container + scroll progress** 패턴 사용:
```tsx
const [progress, setProgress] = useState(0);
// progress: 0 → 1 based on scroll position
// sticky top-0 h-screen with translateX/Y based on progress
```

## Mapbox Configuration
- **Token Location:** `components/ResistanceMap.tsx` (hardcoded)
- **Style:** `mapbox://styles/mapbox/dark-v11`
- **Features:** 3D Terrain, fill-extrusion for protest intensity pillars
- **Center:** Iran coordinates [53.688, 32.427], pitch 60

## Code Conventions

### Component Pattern
- Functional components with TypeScript
- useEffect for scroll listeners (passive: true)
- useRef for D3/Mapbox DOM manipulation
- Cleanup functions for event listeners and map instances

### Styling
- Tailwind utility classes inline
- Custom classes: `.nyt-serif`, `.nyt-sans`
- Responsive: `md:` breakpoint for desktop layouts
- Animation: Tailwind `animate-` classes + custom keyframes

### D3 Integration
- D3 for scales, line generators, axes
- React state drives D3 updates (progress → redraw)
- SVG elements created/updated in useEffect

## Editorial Guidelines
- **Tone:** 냉철한 분석적 시각, 저널리즘적 객관성
- **Data Disclaimer:** 2025-2026 데이터는 시뮬레이션/시나리오 기반
- **Sources:** IMF, GAMAAN, NetBlocks, HRANA (footer에 명시)

## Performance Considerations
- Scroll listeners use `{ passive: true }`
- D3 redraws throttled by React state batching
- Mapbox layer optimization for 180+ data points
- Consider lazy loading for map component
