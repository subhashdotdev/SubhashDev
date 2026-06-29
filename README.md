# **Lead AI/ML Developer Portfolio**

A production‑grade, showcase‑ready React application built with Vite, demonstrating cutting‑edge AI/ML projects, interactive visualisations, and a polished UI.

---

##  Overview

This portfolio highlights the following:
- **AI/ML Demo Gallery** – Interactive demos of models (e.g., image classification, NLP chat) embedded directly in the SPA.
- **Professional UI/UX** – Glass‑morphism, dark mode, micro‑animations, and responsive design.
- **Contact Integration** – EmailJS powered contact form for direct outreach.
- **Seamless Deployment** – Configured for one‑click Netlify deployment with CI/CD.

---

##  Tech Stack

| Layer | Technologies |
|-------|--------------|
| Front‑end | **React 18**, **Vite**, **TailwindCSS** (optional for utility styling), **Framer Motion** |
| UI/UX | Glass‑morphism, CSS Variables, Google Fonts (Inter) |
| AI/ML | TensorFlow.js / ONNX runtime via CDN, custom inference wrappers |
| Form handling | **EmailJS** (client‑side email service) |
| Deployment | **Vercel** (free tier) – static hosting with automatic builds |

---

##  Getting Started

```bash
# Clone the repo
git clone <repo-url>
cd Subhash_Official_PortFoliyo

# Install dependencies
npm ci

# Run locally
npm run dev
```

The app will be available at `http://localhost:5173`.

---

##  Build & Deploy

```bash
# Production build
npm run build
```

The `build/` folder contains static assets ready for Vercel. The repository includes a `vercel.toml` configuration for a single‑command deploy:

```bash
vercel deploy --prod   # after `vercel login`
```

---

##  Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_EMAILJS_USER_ID` | EmailJS user identifier (public) |
| `VITE_EMAILJS_SERVICE_ID` | Service ID for the email template |
| `VITE_EMAILJS_TEMPLATE_ID` | Template ID used by the contact form |

Create a `.env` file at the project root (it is ignored by git) and prefix variables with `VITE_` so Vite injects them at build time.

---

##  Documentation & Demo

- **Live Demo:** https://subhashprajapat.vercel.app/


---

## Contact

Feel free to reach out via the built‑in contact form or directly at **[subhashprajapat16599@gmail.com
]**.


