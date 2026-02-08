# SystemHue - Holistic Redesign Plan

## 1. WIREFRAME REDESIGN

### Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│  SystemHue                                    [Theme Toggle] │
├──────────┬──────────────────────────────────────────────────┤
│          │                                                   │
│ Sidebar  │  Main Content Area                                │
│ (240px)  │  ┌─────────────────────────────────────────────┐ │
│          │  │  Live Preview (Primary Focus)                │ │
│ • Color  │  │  ┌───────────────────────────────────────┐ │ │
│          │  │  │  Real UI Components                    │ │ │
│          │  │  │  (Buttons, Cards, Forms, Typography)  │ │ │
│          │  │  └───────────────────────────────────────┘ │ │
│          │  └─────────────────────────────────────────────┘ │
│          │                                                   │
│          │  Controls (Collapsible Sections)                 │
│          │  ┌─────────────────────────────────────────────┐ │
│          │  │  Accent Color [Color Picker]                │ │
│          │  │  Mood: [Calm] [Energetic] [Minimal] [Bold] │ │
│          │  └─────────────────────────────────────────────┘ │
│          │                                                   │
│          │  Scale (Compact Grid)                            │
│          │  ┌─────────────────────────────────────────────┐ │
│          │  │  50  100  200  300  400  500  600  700 ... │ │
│          │  │  [Swatches with contrast badges]           │ │
│          │  └─────────────────────────────────────────────┘ │
│          │                                                   │
│          │  Export (Tab)                                     │
│          │                                                   │
└──────────┴──────────────────────────────────────────────────┘
```

### Key Principles:
- **Preview First**: Takes 60% of vertical space, always visible
- **Controls Secondary**: Collapsible, minimal when collapsed
- **Sidebar Minimal**: Navigation + quick reference only
- **Progressive Disclosure**: Details appear on demand

## 2. COMPONENT HIERARCHY

```
AppShell
├── SidebarNav (240px, sticky)
│   ├── Logo + Brand ("SystemHue")
│   ├── NavItem (Color, Typography, Components, Export)
│   └── QuickReference (collapsed by default)
│
└── MainContent
    ├── PreviewPanel (Primary, 60% height)
    │   ├── PreviewHeader ("Live Preview")
    │   └── PreviewContent
    │       ├── ButtonGroup
    │       ├── CardExample
    │       ├── FormExample
    │       └── TypographyExample
    │
    └── ControlsPanel (Secondary, collapsible)
        ├── AccentControl (always visible)
        │   ├── ColorPicker
        │   └── HexInput
        │
        ├── MoodSelector (compact pills)
        │
        ├── AdvancedControls (collapsed by default)
        │   ├── ChromaSlider
        │   └── LightnessSlider
        │
        ├── ScaleGrid (compact, 2 columns)
        │   └── SwatchCard (with contrast badge)
        │
        └── ExportTabs (CSS, JSON, Tailwind)
```

### Component Priorities:
1. **PreviewPanel** - Primary feedback loop
2. **AccentControl** - Core input
3. **MoodSelector** - Quick intent setting
4. **ScaleGrid** - Reference, not primary
5. **AdvancedControls** - Hidden by default

## 3. MICROCOPY REWRITE

### Intent / Mood
**Before:** "Adjusts chroma, lightness, and contrast to match your design's emotional tone."
**After:** "Sets the tone"

**Mood Labels:**
- Calm → "Calm"
- Energetic → "Energetic"  
- Minimal → "Minimal"
- Bold → "Bold"

**Tooltips:**
- Calm: "Softer, approachable"
- Energetic: "Vibrant, dynamic"
- Minimal: "Restrained, focused"
- Bold: "Confident, impactful"

### Accent Levels
**Before:** "accent-600 - Used for primary actions"
**After:** "600 - Primary actions"

**Scale Guide:**
- 50-200: "Backgrounds"
- 300-500: "Surfaces"
- 600: "Primary actions"
- 700-900: "Text on light"
- 950: "Deep accents"

### Contrast Feedback
**Before:** "WCAG AA requires 4.5:1 for text, 3:1 for UI elements"
**After:** "4.5:1 AA" or "3:1 UI" or "Fail"

**Messages:**
- Pass: "✓ 4.5:1"
- UI only: "3:1 UI"
- Fail: "Fail"

### Primary Button Guidance
**Before:** "Use accent-600 for primary buttons. This provides optimal contrast and visibility."
**After:** "600 for buttons"

### General Rules:
- Remove "This is..." / "You can..." / "Remember that..."
- Use imperative: "Use 600 for buttons" not "You should use 600"
- One concept per line
- Numbers over words: "4.5:1" not "four point five to one"

## 4. STRIPE / LINEAR DESIGN DIRECTION

### Visual Principles

**Color:**
- Base: `#fafafa` (warm white)
- Surface: `#ffffff` (pure white)
- Border: `#e5e5e5` (subtle gray)
- Text: `#0a0a0a` (near black)
- Muted: `#737373` (medium gray)

**Typography:**
- Scale: 12px, 13px, 14px, 16px, 20px, 24px
- Weights: 400 (body), 500 (medium), 600 (semibold)
- Line height: 1.5 (body), 1.2 (headings)
- Letter spacing: -0.01em (headings)

**Spacing:**
- Base unit: 4px
- Rhythm: 8px, 12px, 16px, 24px, 32px, 48px
- Generous whitespace between sections

**Borders:**
- Default: 1px solid `#e5e5e5`
- Focus: 2px solid accent color
- No shadows on cards (borders only)

**Layout:**
- Sidebar: 240px fixed
- Main: Flexible, max-width 1200px
- Preview: 60% height minimum
- Controls: Collapsible sections

**Interaction:**
- Subtle hover states
- Clear focus rings
- Smooth transitions (120ms)
- No animations unless functional

### When to Use Color:
- Accent color: Only for interactive states, focus, primary actions
- Status colors: Success, warning, error (sparingly)
- Never: Backgrounds, decorative elements, borders (except focus)

### Emphasis Hierarchy:
1. Live Preview (visual dominance)
2. Accent color input (primary action)
3. Mood selector (secondary action)
4. Scale grid (reference)
5. Advanced controls (tertiary)

## 5. LIVE UI PREVIEW PRIORITIZATION

### Layout Changes:
- Preview takes top 60% of main content area
- Always visible (no tabs)
- Real product UI aesthetic (not demo-y)
- Generous padding, feels like a real app

### Preview Content:
- Primary button (accent-600)
- Secondary button (ghost)
- Card with content
- Form input (focus state)
- Typography sample
- All updating in real-time

### Visual Treatment:
- White background
- Subtle border
- No "Preview" label unless needed
- Feels like a real product, not a showcase

## 6. IMPLEMENTATION PLAN

### Phase 1: Structure
- Update AppShell layout
- Create new component hierarchy
- Implement collapsible sections

### Phase 2: Preview
- Redesign PreviewPanel
- Make it visually dominant
- Remove "demo" feeling

### Phase 3: Controls
- Simplify AccentControl
- Compact MoodSelector
- Collapsible AdvancedControls

### Phase 4: Microcopy
- Rewrite all text
- Add tooltips where needed
- Remove verbose explanations

### Phase 5: Polish
- Refine spacing
- Update colors
- Ensure calm, confident feel

