# Custom Doomsday Background Assets

Drop either of the following optional files into this folder (`public/assets/`) to automatically blend custom visuals beneath the emerald particle canvas and dark vignette:

- `doomsday-bg.jpg` (or `.webp` renamed as `doomsday-bg.jpg`) — Static Doctor Doom / Avengers: Doomsday artwork
- `doomsday-bg.mp4` — Looping cinematic Doomsday background video (takes priority over `.jpg` if both exist)

The site automatically detects these files via `/doomsday-manifest.json` with zero console 404 errors when absent.
