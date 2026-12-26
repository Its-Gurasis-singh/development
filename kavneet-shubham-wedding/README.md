# Kavneet Kaur &amp; Shubham Chaudhary — Wedding Invitation

`#KavneetSHUBHhogyi`

A static, single-page wedding invitation. No build step, no framework — plain
HTML/CSS/JS with GSAP loaded from a CDN for the scroll motion. Every piece of
text lives in `wedding.json`, so you can update the invitation without touching
code.

---

## Run it locally

```bash
npm run dev
```

Then open <http://localhost:5173>. Any static file server works; it must be
served over HTTP rather than opened as a `file://` path, because the page
fetches `wedding.json`.

## Deploy to Vercel

```bash
vercel deploy --prod
```

There is no build step — Vercel serves the folder as-is.

---

## Editing the content

Everything is in **`wedding.json`**. Each text value is an object keyed by
language:

```json
"title": { "en": "Anand Karaj", "pa": "ਅਨੰਦ ਕਾਰਜ" }
```

Use `\n` inside a value to force a line break.

### Still to fill in

Search the file for `TODO` — these are the fields I had no information for and
deliberately left blank rather than invent:

| Where | What is needed |
| --- | --- |
| `events[].venue` | Venue name for each of the five events |
| `events[].mapUrl` | Google Maps link per event (the card's "View Map" link only appears once this is set) |
| `routeSection` | Venue address + map link |
| `storySection.body` | Your story |
| `rsvpSection.url` | RSVP form link |
| `socialSection.url` | Social profile link |
| `detailsSection.items` | Weather, Staff and Parking notes (the Hashtag card is already done) |

While a URL is empty, its pulsing ring renders as a decorative ornament instead
of a dead link — so the page looks finished even before you fill these in.

### Photos

Three placeholders sit in `assets/photos/`, all **3:4 portrait**:

- `couple-photo-placeholder-1.svg`
- `bride-photo-placeholder.svg`
- `groom-photo-placeholder.svg`

Drop your real photos into that folder and point `gallery.photos[].src` at
them. Crop to 3:4 for the best fit — the frame uses `object-fit: cover`, so
other ratios will be trimmed rather than distorted.

### Music

`assets/audio/ambient-loop.wav` is a 32-second tanpura-style drone I
synthesised for this project — it is original and royalty-free, but it is a
**placeholder**, not a produced track. To use your own music, drop the file into
`assets/audio/` and update `site.musicUrl`.

A compressed `.mp3` or `.m4a` is strongly preferred over `.wav`: the placeholder
is 1.35 MB for 32 seconds, where an mp3 of the same length would be roughly a
tenth of that. Guests on mobile data will thank you.

The player loops, starts on the visitor's first scroll/tap/click (browsers block
true autoplay), and can be toggled with the gold button at the bottom right.
The button pulses until audio is actually playing.

### Languages

The switch at the top left toggles English / Punjabi (Gurmukhi).

> **Please have the Gurmukhi proofread by family before you send this out.**
> I transliterated the names and event titles into Gurmukhi so the toggle works
> end to end, but names are personal and spellings vary. Every Punjabi string is
> the `"pa"` key in `wedding.json`.

To ship English only, delete the `"pa"` entry from `ui.languageOptions` — the
switch then renders a single button. The other `"pa"` values can stay; they are
simply unused.

---

## Project layout

```
index.html            page shell, fonts, floating controls, audio element
styles.css            all styling
script.js             renderer, motion, gallery, countdown, audio
wedding.json          ← all content lives here
assets/
  decor/              hero sky, lantern, event card, floral, motif (SVG)
  photos/             3:4 photo placeholders
  icons/              info-card icons
  audio/              background loop
vercel.json           caching headers
```

## Notes on the design

- The whole layout is driven by **container query units** (`cqw`) against a
  1280px-max shell, so it scales as a single composition rather than jumping
  between breakpoints. Extra breakpoints at 640px and 767px handle the
  one-column mobile layout.
- Motion: parallax on the hero and the three call-to-action blocks, a fade-and-
  rise reveal on each block as it enters the viewport, and a scale-in for the
  section-foot ornaments. All of it is disabled under
  `prefers-reduced-motion: reduce`, along with the lanterns and sparkles.
- The invitation opens with **ੴ (Ik Onkar)**, set as text in Noto Sans Gurmukhi
  so it stays sharp at any size and is always rendered correctly.
