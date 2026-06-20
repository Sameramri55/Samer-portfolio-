# Samer Amri — Portfolio

A bold, 3D, motion-driven developer portfolio.
Built with **React + Vite**, **React Three Fiber** (Three.js), **GSAP** (ScrollTrigger), and **Framer Motion**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. Import it on vercel.com → it auto-detects Vite.
3. Build command: `npm run build` · Output dir: `dist`

## Customize

All your content lives in **`src/data.js`** — name, projects, stack, timeline.
Edit there and everything updates. Colors/tokens are in `src/index.css` (`:root`).

## The 3D model

The hero uses a procedural crystalline core + particle field (`src/Scene.jsx`).
No external model file needed. If you later want a custom **Spline** scene:
1. Build it at spline.design and export the `.splinecode` URL.
2. `npm i @splinetool/react-spline` and drop `<Spline scene="URL" />` into `Scene.jsx`.

## Notes
- Respects `prefers-reduced-motion`.
- 3D scene is lazy-loaded so first paint stays fast.
- Fully responsive with a mobile menu.
