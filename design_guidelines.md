# Smart Camper Dashboard - Design Guidelines

## Design Approach: Hybrid System-Based

**Selected Framework:** Material Design 3 foundation with Automotive UI patterns for optimal information density and touch interaction in varied lighting conditions.

**Justification:** This dashboard requires exceptional clarity across multiple lighting scenarios (bright sunlight to night mode), efficient touch targets for mobile use, and robust information hierarchy for safety-critical data (navigation, energy levels). Material Design 3's adaptive color system and emphasis on large touch targets aligns perfectly with camper van requirements.

## Core Design Principles

1. **Glanceable Information** - Critical data readable within 2 seconds
2. **Touch-Optimized Ergonomics** - All controls 48px minimum, primary actions 56-64px
3. **Adaptive Illumination** - Seamless auto-switching between day/night/twilight modes
4. **Contextual Density** - Information scales based on module importance and screen size

## Color System

### Light Mode
- **Primary:** 210 85% 45% (Ocean Blue - trust and stability)
- **Primary Container:** 210 90% 90%
- **On Primary:** 0 0% 100%
- **Surface:** 210 20% 98%
- **Surface Variant:** 210 15% 92%
- **Outline:** 210 10% 70%

### Dark Mode  
- **Primary:** 210 75% 65%
- **Primary Container:** 210 60% 25%
- **On Primary:** 210 100% 10%
- **Surface:** 210 15% 10%
- **Surface Variant:** 210 15% 16%
- **Outline:** 210 10% 35%

### Automotive Night Mode (Deep Red-shift for eye comfort)
- **Primary:** 15 35% 45% (Warm amber for reduced glare)
- **Surface:** 0 5% 8%
- **Critical Alerts:** 0 80% 50%

### Semantic Colors
- **Energy Positive:** 140 60% 45% / 140 50% 55% (dark)
- **Energy Warning:** 38 90% 55% / 38 85% 65% (dark)
- **Energy Critical:** 0 75% 50% / 0 70% 60% (dark)
- **Active Route:** 210 85% 55%
- **Success:** 140 55% 45%

## Typography

### Font Stack
- **Primary:** 'Inter' (Google Fonts) - Exceptional readability at small sizes, technical aesthetic
- **Monospace Data:** 'JetBrains Mono' (Google Fonts) - For numeric displays, coordinates, technical values
- **Display (optional):** 'Space Grotesk' (Google Fonts) - For module headers only

### Type Scale
- **Display (Module Headers):** 2.5rem / 3rem line-height, font-weight 700
- **Headline (Card Titles):** 1.5rem / 2rem, font-weight 600  
- **Body Large (Primary Data):** 1.125rem / 1.75rem, font-weight 500
- **Body (Standard Text):** 1rem / 1.5rem, font-weight 400
- **Label (Secondary Info):** 0.875rem / 1.25rem, font-weight 500
- **Caption (Metadata):** 0.75rem / 1rem, font-weight 400

### Data Display Typography
- Numeric values: Use monospace, increase font-weight to 600 for emphasis
- Units: 0.75em size relative to numeric value, reduced opacity 0.7

## Layout System

### Spacing Primitives
**Consistent 8px base grid:** Use tailwind units 1, 2, 3, 4, 6, 8, 12, 16, 20, 24
- **Micro spacing:** gap-2, p-2 (8px) - Between related elements
- **Standard spacing:** gap-4, p-4 (16px) - Default card padding, list items
- **Section spacing:** gap-6, p-6 (24px) - Module internal sections
- **Major spacing:** gap-8, p-8 (32px) - Between major modules
- **Layout margins:** p-6 mobile, p-8 tablet, p-12 desktop

### Grid Structure
- **Rail Mode:** 72px sidebar + remaining space for content (max-w-7xl)
- **Bottom Bar:** Full width content, 80px bottom navigation zone
- **Horizontal Slider:** 5 cards at 85vw each with 4vw gap, snap-scroll

### Module Tile Specifications
- **Small Tile:** min-h-32 (128px), single metric display
- **Medium Tile:** min-h-48 (192px), 2-3 data points with context
- **Large Tile:** min-h-64 (256px), detailed information + chart/map
- **Full Module:** min-h-screen, dedicated view for complex interactions

## Component Library

### Navigation
- **Rail Sidebar:** 
  - Width: 72px collapsed, 280px expanded
  - Icon buttons: 56x56px with 8px internal padding
  - Label: hidden when collapsed, fade-in on expansion
  - Active indicator: 4px left border + filled background

- **Bottom Bar:**
  - Height: 80px with safe-area padding
  - 5 primary actions max, icon + label vertical stack
  - Active: filled tonal background, 3px top indicator

- **Horizontal Slider:**
  - Cards: 85vw width, 75vh max-height
  - Center card: scale(1.05) with subtle glow shadow
  - Pagination dots: 12px diameter, 8px gap

### Cards & Containers
- **Surface Cards:** rounded-2xl (16px), border 1px outline color
- **Elevated Cards:** rounded-2xl, shadow-md for interactive elements
- **Module Headers:** 
  - px-6 py-4
  - Icon (24px) + Title + Optional badge/status
  - Right-aligned quick actions (icon buttons 40x40)

### Data Display
- **Metric Card:**
  ```
  Large Value (2.5rem monospace)
  Unit/Label (0.875rem, opacity-70)
  Trend indicator (arrow + percentage)
  Sparkline (optional, h-8)
  ```

- **Status Indicators:**
  - Size: 12px circle for small, 16px for prominent
  - Pulsing animation for active states (1.5s ease-in-out)
  - Always pair with text label for accessibility

### Form Controls
- **Sliders (Dimming, Volume):**
  - Track height: 8px
  - Thumb: 24px circle with 4px ring on focus
  - Step indicators for preset values

- **Switches:**
  - 52x32 track, 24px thumb
  - Smooth 200ms transition
  - Icons inside track for on/off states

- **Buttons:**
  - Primary: 48px min-height, filled with primary color
  - Secondary: 48px, outlined 2px
  - Icon-only: 56x56 for toolbar, 48x48 for inline
  - Floating Action: 64x64, bottom-right 24px offset

### Data Visualization
- **Charts (Weather, Energy):**
  - Use Chart.js with Material color palette
  - Grid lines: opacity-20 of text color
  - Line thickness: 3px for primary data, 2px for secondary
  - Area fill: gradient from color (opacity 0.3) to transparent

- **Maps:**
  - Mapbox GL with custom dark/light themes matching overall palette
  - Route line: 6px width, primary color
  - Markers: 40x40 min for touch targets

### Multimedia Player
- **Mini Player (Docked):**
  - Height: 96px, full width
  - Album art: 80x80 rounded-lg
  - Controls: 48x48 icon buttons
  - Progress bar: 4px height, full width below content
  
- **Full Player:**
  - Dominant color extraction from album art for background
  - Frosted glass effect (backdrop-blur-xl) over background
  - Large controls: 72x72 play/pause, 56x56 secondary actions

## Interaction Patterns

### Touch Gestures
- **Swipe:** Navigate between modules in slider mode
- **Long-press:** Open context menu or edit mode (600ms trigger)
- **Pinch:** Zoom maps/images
- **Pull-down:** Refresh module data

### Transitions
- **Duration:** 200ms for micro-interactions, 300ms for page transitions
- **Easing:** ease-out for entrances, ease-in for exits
- **Page transitions:** Slide from right (forward), left (back) with 0.95 scale on exit

### Loading States
- **Skeleton screens:** Use matching card structure with animated gradient shimmer
- **Progressive loading:** Show cached data immediately, update when fresh data arrives
- **Error states:** Toast notification + inline retry button, never block entire UI

## Accessibility

### Color Contrast
- Minimum 4.5:1 for body text
- 7:1 for data-critical information (energy levels, navigation)
- Test both dark and automotive night modes

### Focus States
- 3px solid ring at 4px offset
- High contrast color (primary on light, white on dark)
- Never remove focus indicators

### Touch Targets
- Minimum 48x48px for all interactive elements  
- 16px minimum spacing between adjacent touch targets
- Increase to 56x56 for primary/frequent actions

## Responsive Breakpoints

- **Mobile:** < 640px (single column, bottom bar nav)
- **Tablet:** 640px - 1024px (2-column grid, rail sidebar option)
- **Desktop:** > 1024px (3-4 column grid, expanded rail)
- **In-Dash:** Fixed landscape 1280x720 or 1920x720 (horizontal slider optimized)

## Images

**Hero/Featured Images:** Not applicable for this dashboard - focus on data visualization and functional interfaces rather than decorative imagery.

**Functional Images:**
- **Weather Module:** Dynamic weather condition icons (animated SVG)
- **Maps Module:** Live map tiles with route overlay
- **Camera Module:** Real-time camera feeds, 16:9 aspect ratio cards
- **Multimedia:** Album artwork 1:1 square, minimum 300x300
- **User Avatar:** 40x40 in header, 96x96 in settings

All images use lazy loading and provide appropriate fallbacks for offline mode.