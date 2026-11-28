# The Vault

> *"I don't save them because they're pretty. I save them because I felt something in the first second."*

**The Vault** is a personal visual archive — a single-page space for a handful of frames I never got tired of returning to. Not a gallery of things I shot, and not a moodboard built for a client brief. Just quiet skies, old machines, rooms where someone is building something, empty roads, planes waiting for the sun to go down, and light that looks like it's about to say something.

Live: [vault-tp.vercel.app](https://vault-tp.vercel.app)

---

## Why it exists

Most bookmark folders and saved-image feeds bury what you actually care about under noise. **The Vault** slows that down to one intentional page:

- **No infinite feed** — just a curated set of frames that hold a specific feeling.
- **Tactile motion** — instead of static grids, each section responds to how you move through it on both desktop and mobile.
- **Honest attribution** — *"Images are not mine. Taste is."* If any frame belongs to you, reach out and it will be credited or removed right away.

---

## Inside the page

### 1. The Ring — *"Places I'd rather be."*
An interactive 3D card stage with inertia, depth blur, and smooth entry choreography.
- **Desktop:** A tilted 3D halo ring that responds to pointer lean and horizontal drag.
- **Mobile:** A sweeping horizontal 3D arc sized for one-handed swiping, paired with a live frame label and counter (`01 / 08`).

![Hero section — Places I'd rather be](./public/demo/screen-1.png)

---

### 2. The Statement
Scroll-linked typography that illuminates character-by-character as you move down the page, revealing inline image pills between phrases.
- **Desktop:** Hover any pill to dim the surrounding text and float a cursor-following preview.
- **Mobile:** Tap any pill to focus its phrase and open a centered frame preview.

![Statement section — scroll-revealed typography and inline frames](./public/demo/screen-2.png)

---

### 3. The Footer — *"Made slowly, in Ahmedabad."*
Live Ahmedabad time (`Asia/Kolkata`), links, credits, and an oversized `"THE VAULT"` wordmark.
- **Desktop:** Move your cursor across the lower wordmark canvas to leave a trail of fading frames.
- **Mobile:** Tap any letter of `"THE VAULT"` to trigger an automatic directional reel of frames gliding across the wordmark.

![Footer section — links, credits, and interactive wordmark](./public/demo/screen-3.png)

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router) & React 19
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Motion & Scroll:** [Motion](https://motion.dev) (`motion/react`) & [Lenis](https://lenis.darkroom.engineering)
- **Typography:** Geist Sans, Geist Mono & Instrument Serif via `next/font/google`
- **Analytics:** Vercel Analytics

---

## Project Structure

```text
app/
  page.tsx              # Single-page composition (Hero → Statement → Footer)
  layout.tsx            # Fonts, metadata, Lenis smooth scroll, Analytics
  globals.css           # Design tokens, theme bridge, keyframe animations
components/
  VaultHero.tsx         # Hero layout, headline, mobile caption & cues
  HaloCardCarousel.tsx  # 3D halo ring (desktop) & curved 3D arc (mobile)
  VaultStatement.tsx    # Scroll-scrubbed statement & interactive image pills
  VaultFooter.tsx       # Credits, live IST clock & interactive wordmark
lib/
  images.ts             # Centralized image config for Hero, Statement & Footer
public/
  images/               # Curated archive frames
  demo/                 # README preview screenshots
```

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To swap or update frames across any section, edit [`lib/images.ts`](./lib/images.ts).

---

## Credits & Contact

Images are not mine. Taste is.  
If an image is yours and you'd like it credited or removed, email **[takshpatel022@gmail.com](mailto:takshpatel022@gmail.com)**.

Made slowly, in Ahmedabad by **Taksh Patel** — [Portfolio](https://takshpatel.vercel.app) · [GitHub](https://github.com/TakshPatel02) · [LinkedIn](https://www.linkedin.com/in/takshpatel02)
