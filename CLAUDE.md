# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server**: `npm run dev`
- **Build**: `npm run build`
- **Lint**: `npm run lint` (ESLint with react-hooks and react-refresh plugins)
- **Preview prod build**: `npm run preview`

No test framework is configured.

## Architecture

Bazi (八字) Chinese astrology calculator — React 19 + Vite, no external computation libraries. All astronomical and astrological math is self-contained.

### Three-layer module structure

**Constants** (`src/constants.js`) — Pure data lookup tables (天干, 地支, 五行, 十神, 藏干, 旺衰表). Leaf module with no imports. Shared by both calc and UI layers.

**Computation** (`src/calc/`) — Pure functions, no React. Dependency chain:
- `bazi.js` — Astronomy (Julian dates, solar longitude, binary search for solar terms) + four pillar computation (`computeBazi`)
- `analysis.js` — `getTenGod`, `analyzeStrength`, `deriveXiYong`, `countWx`. Imports constants only.
- `compat.js` — Compatibility lookup tables (六合/六冲/干合) + `analyzeCompat`. Imports from `analysis.js`.

**UI Components** (`src/components/`) — Three tab views:
- `PersonalTab.jsx` — Personal chart: PillarCol, WxBar, StrengthBar, XiYongSec, XiYongCard (all co-located)
- `CompatTab.jsx` — Compatibility: PersonInput, ScoreRing, MiniRow (all co-located)
- `MathTab.jsx` — Static mathematical principles documentation
- `shared.jsx` — DI (date input component)
- `useWidth.js` — Responsive width hook (separate file required by react-refresh)

**App shell** (`src/App.jsx`) — State management, `useMemo` computation pipeline, tab switching. ~175 lines.

### Key conventions

- Chinese variable names throughout (天干, 五行, 十神, etc.) — preserve them
- Components used only within a single tab stay co-located in one file rather than split per-component
- Vite base path is `/bazi-math` (for GitHub Pages deployment)
- ESLint `no-unused-vars` ignores variables starting with uppercase or underscore (`^[A-Z_]`)
- `react-refresh` plugin requires `.jsx` files to export only components (hooks must be in `.js` files)
