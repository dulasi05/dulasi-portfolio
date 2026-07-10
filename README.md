# Premium Portfolio Website

A world-class, responsive personal portfolio website built with React, Vite, Tailwind CSS v4, GSAP, and Framer Motion. Engineered with Awwwards-level transitions, interactive particle structures, custom scrolling easing, and real-time velocity custom cursor physics.

---

## 🚀 Key Features

- **Double Cursor Follower**: Lagging outer cursor ring that stretches dynamically in the direction of mouse travel (calculating speed delta) and dampens back to a circle when stopped.
- **Dynamic Light/Dark Themes**: Integrated Sun/Moon switch toggling themes between dark (`#050505`) and light (`#F8F9FA`), saving user preferences in `localStorage`.
- **Keyboard Shortcuts**:
  - `T`: Toggle light/dark themes instantly.
  - `H`: Smooth scroll to **Home** (Hero section).
  - `C`: Smooth scroll to **Contact** form.
- **Loading Entrance**: SVG vector monogram ("DK") that draws its path segments dynamically alongside a progress load bar.
- **Scroll Progress & Percentage**: Floating indicators tracking scroll position percentage in real-time.
- **Featured Project Showcase**: Displaying the collaborative **UniServe Mini Project** with 3D coordinate tilt grids, glass reflection shines, and gradient borders.
- **Certificate Lightbox**: Responsive previews for Python and PostgreSQL certificates, expanding into clean fullscreen modal lightboxes when clicked.
- **EmailJS Contact Panel**: Contact inputs designed with CSS-only peer floating labels, spinning loading vectors during send states, and floating success dismiss toasts.

---

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) + [GSAP](https://gsap.com/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/) + [React Icons](https://react-icons.github.io/react-icons/)
- **Form Submission**: [EmailJS](https://www.emailjs.com/)

---

## 💻 Installation & Setup

### Prerequisites
- Node.js (v18+)

### 1. Restore Dependencies
In your project workspace root, install dependencies:
```bash
npm install framer-motion gsap lenis lucide-react react-icons react-type-animation @emailjs/browser --legacy-peer-deps
```

### 2. Start Development Server
Spin up the local hot-reloading dev server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for Production
To bundle the optimized assets for hosting:
```bash
npm run build
```
The compiled outputs will be output to the `dist/` directory.

---

## 🌐 Deployment Guidelines

This project is fully ready for zero-config production deployment.

### Deploying to Vercel
1. Install Vercel CLI or import the GitHub repository in the Vercel dashboard.
2. Build Settings are automatically detected:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Configure your EmailJS environment variables if necessary.

### Deploying to Netlify
1. Create a new site from your Git repository on Netlify.
2. Build Settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
