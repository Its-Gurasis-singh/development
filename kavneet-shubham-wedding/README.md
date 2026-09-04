# Kavneet & Shubham — #KavneetSHUBHhogyi

A static, frontend-only wedding invitation. One page, one shareable link, no
backend, no database, no API routes, no environment variables.

**Stack:** Next.js 15 (App Router, `output: 'export'`) · Tailwind CSS 3 ·
Framer Motion 12 (component transitions, gestures, parallax) · GSAP 3 +
ScrollTrigger (the scroll-drawn timeline thread).

---

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build the static site

```bash
npm run build
```

Everything lands in `out/` — plain HTML, CSS, JS and images. You can open
`out/index.html` through any static file server (`npx serve out`, which is what
`npm start` runs).

---

## Deploy (free)

### Vercel

```bash
npm i -g vercel
vercel deploy --prod
```

Vercel detects Next.js and the static export automatically — no settings to
change. Or push the repo to GitHub and click **Import Project** at
vercel.com/new.

### Netlify

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=out
```

Or connect the repo in the Netlify UI with **build command** `npm run build` and
**publish directory** `out`.

### GitHub Pages / any static host

`npm run build`, then upload the contents of `out/`. If the site is served from
a subpath, add `basePath: '/your-subpath'` to `next.config.mjs` first.

---

## What to edit before sharing

Everything a guest reads lives in **`lib/wedding-data.ts`**. Three values there
are placeholders:

| What | Where | Currently |
| --- | --- | --- |
| WhatsApp number | `whatsapp.number` | `919999999999` — replace with the real number, digits only, country code first, no `+` |
| Venue name and address | `mainVenue` | "Wedding Venue — To Be Announced", Amritsar. The map embed is keyless and takes any address or plus code |
| Event dates, times, dress codes | `events[]` | Dhol Night 22 Jan → Anand Karaj 26 Jan 2027. Confirm each one |

Photographs: drop eight images into `public/gallery/` and point the `gallery`
array at them (`/gallery/01.jpg`, …). The SVGs shipped there are placeholders.

Music: the toggle plays `public/audio/ambient.mp3` if you add one. Without a
file it synthesises a soft drone with the Web Audio API, so the control always
does something.

---

## How it is put together

```
app/
  layout.tsx          fonts (Google Fonts via next/font), metadata
  page.tsx            intro → reveal orchestration, section order
  globals.css         palette, scroll-snap, keyframes, reduced-motion overrides
components/
  EnvelopeIntro.tsx   tap-to-open envelope, flap fold, gate reveal
  Monogram.tsx        the KS seal — every ring is a stroked path that draws on
  Hero.tsx            per-letter name reveal, parallax florals, countdown
  FlipClock.tsx       flip-card countdown (digits fold on each tick)
  EventsTimeline.tsx  GSAP ScrollTrigger thread + per-card entrances
  EventCard.tsx       3D flip card, dress code on the back
  DressCodeStrip.tsx  swatches that expand on tap
  Gallery.tsx         masonry, scroll parallax, scale+fade lightbox
  VenueSection.tsx    map-pin drop + Google Maps embed
  WhatsAppCta.tsx     RSVP section and the sticky mobile bar
  MagneticButton.tsx  cursor-following button (fine pointers only)
  AddToCalendarButton.tsx  .ics built in the browser, checkmark morph
  MusicToggle.tsx     animated equaliser
  ScrollProgress.tsx  garland progress thread + section navigation
  AmbientParticles.tsx  petals / sparkles / dhol pulse / gold / lotus
hooks/
  useReducedMotionPref.ts  the single motion gate (+ mount and pointer checks)
  useCountdown.ts     hydration-safe ticking countdown
  useParallax.ts      pointer → device-tilt → scroll fallback
  useAmbientAudio.ts  audio file with a Web Audio fallback
lib/
  wedding-data.ts     all copy and event data
  ics.ts              RFC 5545 calendar file generation
  gsap.ts             plugin registration
```

### Accessibility and motion

`prefers-reduced-motion: reduce` is honoured in two places, and both must agree:
`globals.css` disables CSS animation, scroll-snap and smooth scrolling, and
`useReducedMotionPref()` gates every JS animation — particles render nothing,
parallax freezes, the envelope becomes a plain **Enter** button, cards
cross-fade instead of flipping in 3D, and the magnetic button stops following
the cursor.

Every interactive target is at least 44×44px (`.tap-target`), the flip cards are
keyboard-operable, and the lightbox closes on Escape and arrow-navigates.

### Layout constraints

No horizontal scroll from 320px up — verified at 320px and 375px. The countdown
is deliberately narrow on small screens so nine digit cards plus separators fit
inside 320px.
