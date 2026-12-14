# 3D Developer Portfolio — Sahil Rajput

A personal 3D portfolio web application built with **React**, **Vite**, **Three.js** (`@react-three/fiber` & `@react-three/drei`), **Framer Motion**, and **Tailwind CSS** for **Sahil Rajput** (Java Backend Developer).

**Live Site:** [https://sahilrajput-codes.github.io](https://sahilrajput-codes.github.io)

## Features

- **Interactive 3D Hero (`/`)**:
  - Rotatable, gently auto-rotating 3D Gaming Desktop PC (`ComputersCanvas`) with mobile-responsive framing, retina DPR scaling, and soft ambient glow.
  - Dynamically calculated years of experience (from July 2020, in IST), animated cycling role pill, CTA buttons (**View Experience**, **Contact Me**), and quick links to GitHub, LinkedIn, and `/blogs`.
- **About & Overview (`/about`)**:
  - 100% data-driven bio, 3-stat highlights strip, **"Beyond Coding"** interest cards (Hashnode blogging, Photoshop, Gaming), quick navigation links, and a 2×2 grid of parallax-tilt service cards.
- **Work Experience Timeline (`/work`)**:
  - Responsive vertical timeline (`react-vertical-timeline-component`) showcasing Java backend developer roles at OTU, Xangars Infratech, and Xangars Solutions.
- **Filterable Tech Stack (`/tech`)**:
  - Industry-ordered grid of 22 interactive parallax-tilt skill cards with official brand SVGs across **Backend**, **Databases**, **Cloud & DevOps**, **Tools & Design**, and **Frontend & Mobile**.
  - Live category item counts, customizable status filter (**Core**, **Working Knowledge**, **Learning**), and automatic `0`-count button disabling & reset.
- **Live Hashnode Blogs (`/blogs`)**:
  - Reads all articles from `https://sahilrajput.hashnode.dev/rss.xml` (proxied cleanly via Vite in dev and synced into `public/rss-feed.xml` at build time in CI/CD, with `rss2json` fallback).
  - Featured latest article card, live search + dynamic `#tag` filters with auto-updating counts, **Newest / Oldest** sort toggle, automatic reading time (`X min read`), IST-formatted dates, **Load More** pagination, `sessionStorage` caching, and skeleton loaders.
- **Contact Page with 3D Planet & Starfield (`/contact`)**:
  - Direct contact & social cards (**Email**, **LinkedIn**, **GitHub**, **Hashnode**, **Phone**) with one-click **Copy to Clipboard** on Email & Phone, paired with an auto-rotating 3D stylized planet (`EarthCanvas`) and animated 3D starfield (`StarsCanvas`).
- **Navigation, Routing & Polish**:
  - Frosted-glass sticky Navbar with custom **`SR`** monogram logo/favicon, active violet route underline, polished dark-glass mobile drawer, auto scroll-to-top, and dynamic per-route browser tab titles.
  - Catch-all `*` route redirecting unknown URLs to `/`, Open Graph & Twitter link preview metadata, and a minimal footer on inner pages.

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework & Build** | React 18, Vite 4, React Router DOM v6 |
| **3D Graphics** | Three.js, `@react-three/fiber`, `@react-three/drei`, `maath` |
| **Styling & UI** | Tailwind CSS 3, PostCSS, Autoprefixer |
| **Animations & UI Effects** | Framer Motion, `react-parallax-tilt`, `react-vertical-timeline-component` |
| **CI/CD & Hosting** | GitHub Actions, GitHub Pages (`sahilrajput-codes.github.io`) |

## Project Structure

```text
3d-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml           # Automated build, RSS sync & deploy to github.io
├── public/
│   ├── desktop_pc/              # 3D Gaming Desktop PC GLTF model, textures & license
│   ├── planet/                  # 3D Stylized Planet GLTF model, textures & license
│   └── logo.svg                 # Custom transparent SR monogram favicon & navbar mark
├── src/
│   ├── assets/                  # Icons, company logos, 22+ tech SVGs/PNGs, hero background
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── Computers.jsx    # 3D desktop PC canvas (responsive + auto-rotate)
│   │   │   ├── Earth.jsx        # 3D rotating planet canvas
│   │   │   ├── Stars.jsx        # 3D animated starfield background
│   │   │   └── index.js
│   │   ├── About.jsx            # Data-driven bio, highlights, interests & service cards
│   │   ├── Blogs.jsx            # Live Hashnode RSS blog feed with search, tags & pagination
│   │   ├── Contact.jsx          # Contact & social links (with copy buttons) + 3D Earth
│   │   ├── Experience.jsx       # Work experience vertical timeline
│   │   ├── Footer.jsx           # Minimal footer (shown on inner routes)
│   │   ├── Hero.jsx             # Landing hero section + 3D PC + cycling role badge
│   │   ├── Loader.jsx           # 3D Canvas loading progress indicator
│   │   ├── Navbar.jsx           # Frosted-glass navbar, mobile drawer & route title sync
│   │   ├── Tech.jsx             # Filterable interactive tech stack cards
│   │   └── index.js
│   ├── constants/
│   │   └── constants.js         # Single source of truth for all portfolio content & config
│   ├── hoc/
│   │   ├── SectionWrapper.jsx   # Full-height section layout & Framer Motion mount wrapper
│   │   └── index.js
│   ├── utils/
│   │   └── motion.js            # Reusable Framer Motion animation variants
│   ├── App.jsx                  # Root component, routes & catch-all redirect
│   ├── index.css                # Global styles and Tailwind directives
│   ├── main.jsx                 # Application entry point
│   └── style.js                 # Shared Tailwind typography & padding presets
├── index.html                   # HTML template, SEO & Open Graph metadata
├── package.json                 # Dependencies and scripts
├── tailwind.config.cjs          # Tailwind CSS theme configuration
├── postcss.config.cjs           # PostCSS configuration
└── vite.config.js               # Vite config (./build output + /rss-feed.xml dev proxy)
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or v20 recommended)
- npm (included with Node.js)

### Local Development

1. Clone the repository:

   ```bash
   git clone https://github.com/sahilrajput-codes/3d-portfolio.git
   cd 3d-portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   > In local dev, `vite.config.js` proxies `/rss-feed.xml` directly to `https://sahilrajput.hashnode.dev/rss.xml` so all Hashnode blog posts load with zero CORS issues.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with HMR and the `/rss-feed.xml` RSS proxy. |
| `npm run build` | Builds the production bundle into the `./build` directory. |
| `npm run preview` | Locally previews the production build. |

## Automated Deployment (GitHub Actions)

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) automates building and deploying to `sahilrajput-codes/sahilrajput-codes.github.io`:

- **Triggers:**
  - Every push to `master`
  - Daily schedule at **6:00 AM IST** (`cron: '30 0 * * *'`) to pull newly published Hashnode articles
  - Manual trigger via **Actions → Run workflow** (`workflow_dispatch`)
- **Pipeline Steps:**
  1. Installs dependencies (`npm ci`)
  2. Downloads `https://sahilrajput.hashnode.dev/rss.xml` to `public/rss-feed.xml`
  3. Builds the app to `./build` (`npm run build`)
  4. Copies `build/index.html` → `build/404.html` so direct SPA routes & refreshes work on GitHub Pages
  5. Publishes `./build` to `sahilrajput-codes/sahilrajput-codes.github.io` (`main` branch) using the `DEPLOY_TOKEN` repository secret

## Customization

All portfolio content is centralized in `src/constants/constants.js`:

- **`pageTitles` & `navLinks`**: Browser tab titles and navigation items.
- **`aboutContent` & `services`**: Bio paragraphs, highlights, interests, CTA links, and service cards.
- **`techStatuses` & `technologies`**: Skill categories, custom status badges (`Core`, `Working Knowledge`, `Learning`), and icons.
- **`experiences`**: Work history timeline entries.
- **`blogConfig`**: Hashnode RSS URL, headings, and blog link.
- **`contactLinks`**: Email, LinkedIn, GitHub, Hashnode, and Phone links.

## 3D Model Credits

This project uses the following 3D models under the [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/) license:

- **Gaming Desktop PC** — based on ["Gaming Desktop PC"](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by [Yolala1232](https://sketchfab.com/Yolala1232).
- **Stylized Planet** — based on ["Stylized planet"](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by [cmzw](https://sketchfab.com/cmzw).

## Author

**Sahil Rajput**
- Portfolio: [sahilrajput-codes.github.io](https://sahilrajput-codes.github.io)
- Blog: [Hashnode (Sahil's Terminal)](https://sahilrajput.hashnode.dev)
- GitHub: [@sahilrajput-codes](https://github.com/sahilrajput-codes)
- LinkedIn: [linkedin.com/in/rajputsahil](https://www.linkedin.com/in/rajputsahil)
