# Deepanshu Verma — Personal Portfolio

A responsive personal portfolio website showcasing my skills, projects, experience, and contact details, featuring an interactive 3D portrait hero built with Three.js.

**Live Site:** [deepanshu1531.github.io/portfolio](https://deepanshu1531.github.io/portfolio)

---

## Features

- **Interactive 3D Hero** — A real `.glb` model rendered with Three.js, draggable, auto-rotating, with a CSS-based fallback portrait for unsupported devices.
- **About Section** — Brief introduction and system profile.
- **Skills Section** — Technical expertise organized by backend, frontend, distributed systems, and data/cloud/tools.
- **Experience Timeline** — Career history across Virtusa, Wipro, Clinet IT Solution, and TCS.
- **Projects Archive** — All 11 projects with filterable categories (Full Stack / Backend / Frontend / Personal) and detailed case study modals.
- **Architecture Flow** — Visual representation of the end-to-end stack used across projects.
- **Education & Credentials** — Degrees, certifications, and training.
- **More About Me** — Languages, interests, awards, and online links.
- **Contact Section** — Links to email, phone, GitHub, and LinkedIn.
- **Dark / Light Theme** — Persistent theme toggle stored in `localStorage`.
- **Fully Responsive** — Optimized for desktop, tablet, and mobile.
- **Scroll Reveal Animations** — Smooth section transitions using `IntersectionObserver`.
- **Accessible Modals** — Keyboard support (`Esc` to close) and focus management for project case studies.

---

## Technologies Used

**Frontend**
- HTML5
- CSS3 (custom properties, grid, flexbox, 3D transforms)
- JavaScript (ES6+)
- Three.js (r128) — WebGL rendering
- GLTFLoader + DRACOLoader — compressed 3D model loading
- IntersectionObserver API — scroll reveals
- Google Fonts — Space Grotesk, Inter, DM Mono

**Assets**
- Compressed `.glb` 3D portrait model
- PNG cutout fallback portrait
- PDF resume

---

## How to Use

1. **Clone the repository**
   ```bash
   git clone https://github.com/deepanshu1531/personal-portfolio.git
   cd personal-portfolio
   ```

2. **Serve locally (required — the .glb model will not load from file://)**
   ```bash
   python -m http.server 8000
   ```
   Then open http://localhost:8000 in your browser.

   **Alternatively, use any static server:**
   ```bash
   npx serve .
   # or
   npx http-server -p 8000
   ```