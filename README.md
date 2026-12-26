# LEVEL 22 — THE ART OF BEING YOU

A cinematic, interactive 22nd birthday website built for **27 December 2026** (Birth Date: **27 December 2004**).

> *"22 Years. Countless Dreams. An Infinite Future."*

## Highlights

- **Opening Experience — A Story Begins**: Full-screen dark film intro with burgundy lighting, floating rose petals, golden dust, film grain, sequential serif statements, `27 · 12 · 2004`, and `ENTER THE EXPERIENCE`.
- **Hero — Level 22 Unlocked**: Editorial portrait reveal preserving the original photograph untouched, glass info panel, parallax depth, and live local photo preview / drop-in support.
- **Journey Timeline**: Scroll-linked golden spine across 6 visual milestones (2004–2026) with optional photo slots per milestone.
- **Gaming Universe**: PlayStation 5–inspired dark atmosphere featuring 4 interactive realms (GTA, God of War, Spider-Man, Marvel) with original artwork and full-screen modal previews.
- **Iron Man Experience**: Futuristic multi-ring SVG energy reactor core powering up with metallic red & gold HUD panels, scanning line, and tribute message.
- **Technology Showcase**: Performance & AI cards inspired by iQOO, Xiaomi, and NVIDIA (with Jensen Huang tribute) using subtle `#76B900` accents.
- **Life Through His Lens**: Darkroom photography portfolio with 4 categories, filter pills, lightbox viewer, and interactive `CAPTURE THE MOMENT` camera shutter animation.
- **Dream Garage**: Cinematic showcase for Mahindra Thar and Lamborghini with interactive showroom lighting toggle.
- **Message From The Heart**: Quiet burgundy sanctuary featuring the full heartfelt letter with gentle progressive reveals.
- **Final Cinematic Reveal**: Staged finale sequence culminating in `LEVEL 22 UNLOCKED`, golden dust & rose petals, portrait spotlight, and `RELIVE THE EXPERIENCE` replay button.
- **Original Ambient Audio**: Built-in Web Audio API ambient soundtrack + subtle UI sound effects (camera shutter, reactor power-up, glass tap) that starts **only after explicit user interaction**.

## Adding His Real Photograph

Because no personal photograph was included yet, **no synthetic face was invented**.

You have two effortless ways to add his real portrait (which is preserved cleanly without distortion across the Hero, Heart Letter, and Final Reveal):

1. **Permanent (for deployment)**: Save his portrait as:
   ```text
   public/photos/brother-hero.jpg
   ```
   (Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`.)
2. **Instant Browser Preview**: Click **Add His Photo** inside the Hero frame to preview any photo immediately in the browser.

You can also replace the 4 category images in `public/images/` (`photo-portrait.jpg`, `photo-street.jpg`, `photo-nature.svg`, `photo-creative.svg`) with his own photographs anytime.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy Free on Cloudflare Pages

1. Push this project to a GitHub repository.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and configure:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**. Every future push to `main` redeploys automatically at zero cost.

## Stack

React 19 · Vite 6 · Tailwind CSS 4 · Framer Motion · GSAP · Lucide React · Web Audio API · SVG & Canvas 2D

## Note on Inspiration & Rights

All artwork, environments, HUD graphics, and ambient audio are original creations crafted exclusively for a private birthday celebration. No copyrighted footage, audio, logos, or official brand affiliations are used or implied.
