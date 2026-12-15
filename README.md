# DesignLens — Visualize Your Space Before You Design

Interactive 3D interior design and spatial AR planning web application built with React, Vite, Three.js, React Three Fiber, and WebXR.

## Features

- **Editorial Landing & Discovery:** Curated interior inspiration gallery across Living Room, Minimal Bedroom, Contemporary Kitchen, Luxury Dining Room, Scandinavian Interior, and Compact Apartment categories.
- **Interactive 3D Design Studio (`/studio`):**
  - Orbit, zoom, pan, and camera presets (Isometric, Front, Corner, Top Plan).
  - Real-time procedural 3D furniture placement, floor-plane dragging, rotation, scaling, colour swatches, and surface material customization.
  - Adjustable room dimensions (width, depth, ceiling height), wall finishes, flooring materials, daylight window, and metric scale grid.
  - Live spatial clearance and occupancy validation plus Undo / Redo / Reset / Fullscreen / Preview controls.
- **Furniture Catalogue (`/furniture`):** Searchable, filterable furniture collection with real-world meter dimensions, colour swatches, direct 3D room insertion, and AR preview.
- **WebXR & Camera AR Preview:** Runtime browser capability check supporting WebXR `immersive-ar` floor hit-testing on compatible devices, live camera passthrough calibration, and a 1:1 3D scale inspection fallback.
- **Workspace Dashboard (`/dashboard` & `/saved`):** Create, open, save, and delete room projects and bookmarked inspirations persisted via `localStorage`.

## Getting Started

```bash
npm install
npm run dev
```

### Production Build & Lint

```bash
npm run lint
npm run build
```
