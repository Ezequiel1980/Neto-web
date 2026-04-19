# Neto · Android UI Kit

Recreation of the primary product surface: the Neto Android app + its signature accessibility overlay that floats above Uber / Cabify / DiDi.

## What's here

- `index.html` — interactive click-through demo. Cycles through the core screens and lets you simulate a ride request triggering the overlay.
- `components/` — reusable JSX building blocks (buttons, stat tiles, overlay card shell, bottom nav, etc.)
- `screens/` — full composed screens (dashboard, overlay verdict, trip breakdown, settings).
- `android-frame.jsx` — Material 3 Android device bezel (copied from the starter component).

## Caveats

No codebase or Figma was provided. This is a first-pass proposal grounded in the brand positioning ("net earnings before you accept") and the two-color system. Every component reads from the root `colors_and_type.css` tokens — changing a token propagates everywhere.

Platform logos (Uber, Cabify, DiDi) are represented as colored disks with initials until official brand assets are supplied.
