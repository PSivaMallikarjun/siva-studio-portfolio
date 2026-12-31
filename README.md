# Siva’s Studio

An interactive personal portfolio built with Vite and Three.js. The studio is rendered in real time using procedural 3D geometry, lighting and shadows.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and a WebGL-capable browser.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Drag the room to rotate it, select objects or use the navigation buttons. The rotation and home buttons provide alternative camera controls.

## Production build

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to any static host. For Vercel, import the repository, select the Vite preset, use `npm run build` as the build command and `dist` as the output directory.

## Structure

- `src/main.js` creates the room, lighting, camera controls, hotspots and accessible dialogs.
- `src/content.js` contains editable project, journey, biography and process content.
- `src/style.css` defines responsive layout and visual styling.
- `index.html` is the application entry point.

## Notes

The room uses original procedural geometry. No external 3D assets or API keys are required. Browsers without WebGL can navigate through the section buttons. Project links open the original project destinations in a new tab. The timeline and biography are editable summaries of the public portfolio and should be reviewed before publishing.
