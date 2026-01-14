---
paths:
  - "**/*.tsx"
  - "index.html"
---

# Typography Rules (NYT Standard)

## Font Classes
- `.nyt-serif` → Playfair Display (headlines, dramatic text)
- `.nyt-sans` → Inter (data labels, UI elements)
- Default body → Crimson Pro (paragraphs, descriptions)

## Headline Styling
```tsx
// Chapter titles
<h2 className="text-5xl md:text-7xl font-black italic nyt-serif tracking-tighter">
  Title Here
</h2>

// Section titles
<h3 className="text-5xl font-black italic nyt-serif mb-6">
  Section Title
</h3>
```

## Data Labels
```tsx
// Category/meta labels
<span className="nyt-sans text-[10px] uppercase tracking-[0.4em] text-red-600 font-bold">
  LABEL TEXT
</span>

// Axis labels
<span className="nyt-sans text-[9px] uppercase tracking-widest text-gray-500">
  Axis Label
</span>
```

## Body Text
```tsx
// Lead paragraphs
<p className="text-xl text-gray-400 leading-relaxed">
  Body text here...
</p>

// Italic quotes
<p className="italic text-gray-400 nyt-serif leading-tight">
  "Quote text"
</p>
```

## Number Display
- Large stats: `text-5xl md:text-7xl font-black tracking-tighter tabular-nums`
- Use `tabular-nums` for numeric values that change

## Sizing Scale
- Smallest: `text-[8px]`, `text-[9px]`, `text-[10px]`
- Small: `text-xs` (12px)
- Regular: `text-sm`, `text-base`
- Large headlines: `text-5xl`, `text-7xl`
