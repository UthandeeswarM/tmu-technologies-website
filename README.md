# TMU Technologies — Corporate Website

A complete, static, production-ready corporate website for **TMU Technologies** (cybersecurity, cloud, networking, IT infrastructure, Microsoft solutions, and managed services). Built with HTML5, CSS3, Bootstrap 5.3 and vanilla JavaScript — no frameworks, no backend, no build step.

## Design System

- **Palette:** Primary `#0057FF`, Secondary `#00C2FF`, Accent `#00E5FF`, Background `#0B1120`
- **Typography:** Poppins (display/body) paired with JetBrains Mono (eyebrows, stats, technical labels) for a network-telemetry feel appropriate to the security brand
- **Signature element:** an animated SVG "signal grid" in the hero — pulsing nodes and flowing connection lines representing monitored network traffic, unique to this build (no template/stock hero graphic)
- **Style:** dark, glassmorphic, gradient accents, rounded corners, restrained motion (all animations respect `prefers-reduced-motion`)

## Project Structure

```
TMU-Technologies-Website/
├── index.html          Homepage
├── about.html           Company story, mission, vision, values, timeline, leadership
├── services.html         20 services grouped into 4 categories
├── industries.html        9 industries served
├── careers.html          Life at TMU, benefits, filterable openings, graduate program, internships
├── contact.html          Contact form, info cards, map placeholder
├── privacy.html          Privacy policy, cookie policy, terms of use
├── 404.html             Custom error page
├── robots.txt
├── sitemap.xml
├── README.md
├── favicon.svg
└── assets/
    ├── css/
    │   ├── style.css        Design tokens, components, layout, animations
    │   └── responsive.css    Tablet/mobile breakpoints
    ├── js/
    │   └── script.js        Nav state, mobile menu, scroll-reveal, counters, form, job filter
    ├── images/             hero / about / services / icons / partners / team (placeholders — see note below)
    └── fonts/              (Google Fonts are loaded via CDN; folder reserved for self-hosting if desired)
```

## Image Assets

This build ships with **no binary image files** — visuals are produced with CSS, SVG, and Font Awesome icons (the hero "signal grid," gradient cards, avatar initials, map placeholder, etc.) so the site is fully functional and on-brand out of the box with zero external image dependencies. Drop real photography into the corresponding `assets/images/` subfolder and reference it directly in the HTML wherever you want to replace a placeholder (team headshots, office photos, real map embed, etc.).

## Tech Stack

- HTML5 (semantic, commented sections)
- CSS3 (custom properties / design tokens, no preprocessor required)
- Bootstrap 5.3.3 (grid, forms, navbar collapse — via CDN)
- Font Awesome 6.5 (icons — via CDN)
- Vanilla JavaScript (no dependencies)
- Google Fonts: Poppins, JetBrains Mono

## SEO

Every page includes a unique title, meta description, canonical URL, OpenGraph and Twitter Card tags. `index.html` includes Schema.org `Organization` structured data. `robots.txt` and `sitemap.xml` are included at the root and reference `https://www.tmutechnologies.com` — **update this domain** to your live domain before launch.

## Running Locally

No build step is required. Any static file server works, for example:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploying to Cloudflare Pages

1. Push this folder to a GitHub/GitLab repository (or connect it directly via Direct Upload).
2. In Cloudflare Pages, create a new project from the repo.
3. **Build command:** none / leave blank
4. **Build output directory:** `/` (project root)
5. Deploy. `robots.txt`, `sitemap.xml` and `404.html` are already in the root, which Cloudflare Pages serves automatically for unmatched routes.
6. Update the canonical URLs in each page's `<head>`, `robots.txt`, and `sitemap.xml` to match your production domain.

## Customization Notes

- All shared markup (navbar, footer) is duplicated per page (no server-side includes in a static build) — when editing global nav/footer content, update it across all HTML files.
- Brand colors and every design token live at the top of `assets/css/style.css` under `:root` — change them once, and the whole site updates.
- The contact form (`contact.html`) validates client-side and simulates a submission in `script.js`. Wire it to a real endpoint (e.g., a Cloudflare Pages Function, Formspree, or your CRM's API) before going live.
- Job listings on `careers.html` are static markup with a client-side department filter; swap in real openings or connect to an ATS as needed.

## Performance & Accessibility

- Lazy-load any real images you add (`loading="lazy"`) and compress before upload.
- Visible keyboard focus states are defined globally.
- All motion respects `prefers-reduced-motion: reduce`.
- Semantic landmarks (`header`, `main`, `footer`, heading hierarchy) are used throughout for screen readers and Lighthouse accessibility scoring.

---
&copy; TMU Technologies. Built for production deployment on Cloudflare Pages.
