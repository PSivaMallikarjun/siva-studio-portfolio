# Siva’s Studio

An interactive AI engineering portfolio with a scroll-controlled particle experience and a separate explorable 3D room.

## Run locally

Requires Node.js 20.19+ or 22.12+ and a WebGL-capable browser.

```sh
npm ci
npm run dev
```

## Experience

Scroll through the ring, starfield, galaxy, line and neural form. Drag the particle cloud to rotate it, or select a scene using the controls. The portfolio section contains project details and links. The 3D studio includes clickable objects for the journey, biography, work and process.

The forms are generated locally using Three.js shaders. The experience respects reduced-motion preferences and provides navigation buttons for the portfolio content.

## Build and deploy

```sh
npm run build
npm run preview
```

Vercel settings are Vite, build command `npm run build` and output directory `dist`.

## Files

- `src/brain.js` contains the particle forms, shaders, pointer interaction and scroll tracking.
- `src/main.js` contains the portfolio panels and interactive studio.
- `src/content.js` contains editable portfolio content.
- `src/style.css` contains responsive styling.
