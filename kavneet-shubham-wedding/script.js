/* ==========================================================================
   Kavneet Kaur & Shubham Chaudhary — wedding invitation
   Renders the invitation from wedding.json, wires the motion layer (GSAP
   ScrollTrigger), the floating lanterns, the gallery, the countdown and the
   looping background music.
   ========================================================================== */

"use strict";

const DECOR = {
  backdrop: "./assets/decor/palace-backdrop.avif",
  lantern: "./assets/decor/lantern.avif",
  eventCard: "./assets/decor/event-card.svg",
  floralTop: "./assets/decor/event-floral-top.avif",
  floralBottom: "./assets/decor/event-floral-bottom.avif",
  motif: "./assets/decor/motif-divider.svg",
};

/* The decorative artwork is AVIF, which Safari only supports from 16.4. Each
   piece keeps a drawn SVG fallback that swaps in if the AVIF fails to decode,
   so guests on older phones still get a complete-looking invitation. */
const DECOR_FALLBACK = {
  [DECOR.backdrop]: "./assets/decor/hero-backdrop.svg",
  [DECOR.lantern]: "./assets/decor/lantern.svg",
  [DECOR.floralTop]: "./assets/decor/floral-corner.svg",
  [DECOR.floralBottom]: "./assets/decor/floral-corner.svg",
};

const state = {
  data: null,
  lang: "en",
  motionHooksBound: false,
  galleryTimer: null,
  countdownTimer: null,
  sparkleTimer: null,
  audioUnlocked: false,
};

const siteRoot = document.getElementById("site-root");
const languageSwitch = document.getElementById("language-switch");
const musicToggle = document.getElementById("music-toggle");
const musicEl = document.getElementById("bg-music");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");

document.addEventListener("DOMContentLoaded", init);

async function init() {
  try {
    const response = await fetch("./wedding.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error("Could not load wedding.json (" + response.status + ")");
    }

    state.data = await response.json();
    state.lang = state.data.site?.defaultLanguage || "en";

    if (state.data.site?.musicUrl) {
      musicEl.src = state.data.site.musicUrl;
      /* Background music, not a performance — start it well under full volume
         so it never startles someone opening the invitation. iOS ignores this
         (volume is hardware-controlled there), which is harmless. */
      musicEl.volume = 0.55;
    }

    renderLanguageSwitch();
    renderSite();
    bindMusicToggle();
    setupAutoplayUnlock();
  } catch (error) {
    console.error(error);
    siteRoot.innerHTML =
      '<div class="error-state">We could not load the invitation. Please refresh.</div>';
  }
}

/* --------------------------------------------------------------------------
   Text helpers
   -------------------------------------------------------------------------- */

function resolveText(value, lang) {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "string") {
    return value;
  }

  return value[lang] || value.en || "";
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(value) {
  return escapeHtml(value === null || value === undefined ? "" : value);
}

/* Escapes, then turns newlines in the content file into real line breaks. */
function lineBreakText(value) {
  return escapeHtml(value).replace(/\n/g, "<br>");
}

/* --------------------------------------------------------------------------
   Language switch
   -------------------------------------------------------------------------- */

function renderLanguageSwitch() {
  const options = state.data.ui?.languageOptions || { en: "English" };

  languageSwitch.innerHTML = "";

  Object.keys(options).forEach((code) => {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = options[code];
    button.className = code === state.lang ? "is-active" : "";
    button.setAttribute("lang", code);

    button.addEventListener("click", () => {
      if (state.lang === code) {
        return;
      }

      state.lang = code;
      renderLanguageSwitch();
      renderSite();
    });

    languageSwitch.appendChild(button);
  });
}

/* --------------------------------------------------------------------------
   Main render
   -------------------------------------------------------------------------- */

function renderSite() {
  cleanupMotion();

  const data = state.data;
  const lang = state.lang;
  const t = (value) => lineBreakText(resolveText(value, lang));

  document.documentElement.lang = lang;
  document.body.setAttribute("data-lang", lang);
  document.title = resolveText(data.site?.title, lang) || "Wedding Invitation";
  updateMusicButtonLabel();

  const blessings = data.blessingsSection || {};

  siteRoot.innerHTML = `
    <div class="app-container">
      <img class="background-top" src="${DECOR.backdrop}" data-fallback="${DECOR_FALLBACK[DECOR.backdrop]}" alt="" aria-hidden="true">
      <div class="lantern-layer" id="lantern-layer" aria-hidden="true"></div>

      <section class="hero gs-parallax-hero">
        <h1 class="hero-name">${t(data.hero?.partnerOne)}</h1>
        <p class="hero-connector">${t(data.hero?.middleText)}</p>
        <h1 class="hero-name">${t(data.hero?.partnerTwo)}</h1>
      </section>

      <section class="section-green">
        <div class="section-shell">
          ${renderScripture(blessings.scripture)}

          <div class="blessing-copy gs-reveal">
            <p class="eyebrow">${t(blessings.heading)}</p>
            ${renderBlessingLines(blessings.familyLines || [], lang)}
          </div>

          ${
            resolveText(blessings.inviteTitle, lang)
              ? `<h2 class="invite-title gs-reveal">${t(blessings.inviteTitle)}</h2>`
              : ""
          }

          <div class="invite-copy gs-reveal">
            <p class="eyebrow">${t(blessings.inviteLine)}</p>
            <h3 class="couple-name">${t(blessings.coupleOne)}</h3>
            <p class="support-copy is-under-name">${t(blessings.familyLabel)}</p>
            <p class="support-family">${t(blessings.familyDetail)}</p>
            <p class="couple-ampersand">${t(blessings.joiner)}</p>
            <h3 class="couple-name">${t(blessings.coupleTwo)}</h3>
            <p class="support-copy is-under-name">${t(blessings.familyLabelTwo)}</p>
            <p class="support-family is-last">${t(blessings.familyDetailTwo)}</p>
            <p class="support-copy">${t(blessings.eventsIntro)}</p>
          </div>

          <div class="events-grid">
            ${(data.events || []).map((event) => renderEventCard(event, lang)).join("")}
          </div>

          ${renderCtaBlock(data.routeSection, lang, "route", "Open map")}
        </div>

        <div class="motif-frame">
          <img class="motif-image gs-motif-reveal" src="${DECOR.motif}" alt="" aria-hidden="true">
        </div>
      </section>

      <section class="section-pink">
        <div class="section-shell">
          <div class="section-pink-copy story-copy gs-reveal">
            <p class="eyebrow">${t(data.storySection?.eyebrow)}</p>
            <h2 class="story-title">${t(data.storySection?.title)}</h2>
            <p class="story-body">${t(data.storySection?.body)}</p>
          </div>

          <div class="gallery-frame gs-reveal">
            <div class="gallery-shell">
              <div class="gallery-pin" aria-hidden="true"></div>
              <div class="gallery-stage">
                ${renderGalleryPhotos(data.gallery?.photos || [], lang)}
                <div class="gallery-dots">
                  ${(data.gallery?.photos || []).map((_, i) => renderDot(i)).join("")}
                </div>
              </div>
            </div>
          </div>

          ${renderCtaBlock(data.socialSection, lang, "follow", "Instagram")}
        </div>

        <div class="motif-frame">
          <img class="motif-image is-narrow gs-motif-reveal" src="${DECOR.motif}" alt="" aria-hidden="true">
        </div>
      </section>

      <section class="section-yellow">
        <div class="section-shell">
          <div class="details-block gs-reveal">
            <h2 class="section-title">${t(data.detailsSection?.title)}</h2>
            <p class="details-intro">${t(data.detailsSection?.intro)}</p>
            <div class="info-grid">
              ${(data.detailsSection?.items || []).map((item) => renderInfoCard(item, lang)).join("")}
            </div>
          </div>
        </div>

        <div class="motif-frame">
          <img class="motif-image gs-motif-reveal" src="${DECOR.motif}" alt="" aria-hidden="true">
        </div>
      </section>

      <section class="section-night">
        <div class="section-shell">
          <div class="countdown-block gs-reveal">
            <h2 class="countdown-title">${t(data.countdownSection?.title)}</h2>
            <div class="countdown-timer" id="countdown-timer"></div>
            <p class="countdown-copy">${t(data.countdownSection?.message)}</p>
            <div class="sparkle-area" id="sparkle-area">
              <h3 class="footer-mark">${t(data.countdownSection?.footer)}</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  bindDecorFallbacks();
  initLanterns();
  initGallery();
  initCountdown();
  initSparkles();
  initGsap();
  bindImageRefreshes();
}

/* The opening invocation and Gurbani verse, set as live text rather than
   artwork so they sit directly on the backdrop in the invitation's own cream,
   with no panel behind them. */
function renderScripture(scripture) {
  if (!scripture) {
    return "";
  }

  const khanda = scripture.khanda
    ? `<span class="sacred-khanda" aria-hidden="true">${escapeHtml(scripture.khanda)}</span>`
    : "";

  const invocation = scripture.invocation
    ? `<p class="sacred-invocation" lang="pa">
         ${khanda}<span class="sacred-invocation-text">${escapeHtml(scripture.invocation)}</span>${khanda}
       </p>`
    : "";

  const verse = scripture.verse
    ? `<p class="sacred-verse" lang="pa">${escapeHtml(scripture.verse)}</p>`
    : "";

  return `<div class="sacred-block gs-reveal">${invocation}${verse}</div>`;
}

function renderBlessingLines(lines, lang) {
  return lines
    .map((line, index) => {
      const divider = index > 0 ? '<div class="divider-line"></div>' : "";
      return `${divider}<p class="blessing-line">${lineBreakText(resolveText(line, lang))}</p>`;
    })
    .join("");
}

function renderEventCard(event, lang) {
  const time = resolveText(event.time, lang);
  const venue = resolveText(event.venue, lang);
  const mapUrl = event.mapUrl || "";
  const mapLabel = resolveText(event.mapLabel, lang);

  return `
    <article class="event-card">
      <img class="event-card-bg" src="${DECOR.eventCard}" alt="" aria-hidden="true">
      <img class="event-flower is-top" src="${DECOR.floralTop}" data-fallback="${DECOR_FALLBACK[DECOR.floralTop]}" alt="" aria-hidden="true">
      <img class="event-flower is-bottom" src="${DECOR.floralBottom}" data-fallback="${DECOR_FALLBACK[DECOR.floralBottom]}" alt="" aria-hidden="true">

      <div class="event-card-copy">
        <h3 class="event-title">${lineBreakText(resolveText(event.title, lang))}</h3>
        <p class="event-meta">${lineBreakText(resolveText(event.dateText, lang))}</p>
        ${time ? `<p class="event-meta event-time">${lineBreakText(time)}</p>` : ""}
        ${venue ? `<p class="event-meta">${lineBreakText(venue)}</p>` : ""}
        ${
          mapUrl
            ? `<a class="event-link" href="${escapeAttr(mapUrl)}" target="_blank" rel="noreferrer">${lineBreakText(mapLabel)}</a>`
            : ""
        }
      </div>
    </article>
  `;
}

function renderCtaBlock(section, lang, variant, fallbackLabel) {
  if (!section) {
    return "";
  }

  const url = section.url || section.mapUrl || "";
  const title = resolveText(section.title, lang);

  /* Without a destination yet, the ring stays as a non-interactive ornament
     rather than a link to nowhere. */
  const target = url
    ? `<a class="pulse-link" href="${escapeAttr(url)}" target="_blank" rel="noreferrer" aria-label="${escapeAttr(title || fallbackLabel)}"><span class="pulse-dot" aria-hidden="true"></span></a>`
    : `<span class="pulse-link" role="presentation"><span class="pulse-dot" aria-hidden="true"></span></span>`;

  return `
    <div class="cta-block ${variant}-block ${variant}-parallax">
      <h3 class="cta-title">${lineBreakText(title)}</h3>
      <p class="cta-subtitle">${lineBreakText(resolveText(section.subtitle, lang))}</p>
      ${target}
    </div>
  `;
}

function renderGalleryPhotos(photos, lang) {
  return photos
    .map(
      (photo, index) => `
        <img
          class="gallery-photo${index === 0 ? " is-active" : ""}"
          src="${escapeAttr(photo.src || "")}"
          alt="${escapeAttr(resolveText(photo.alt, lang))}"
          loading="lazy"
        >`
    )
    .join("");
}

function renderDot(index) {
  return `<button type="button" class="gallery-dot${index === 0 ? " is-active" : ""}" aria-label="Show photo ${index + 1}"></button>`;
}

function renderInfoCard(item, lang) {
  const highlight = resolveText(item.highlight, lang);

  return `
    <div class="info-card">
      <img class="info-icon" src="${escapeAttr(item.icon || "")}" alt="" aria-hidden="true">
      <h4 class="info-title">${lineBreakText(resolveText(item.title, lang))}</h4>
      <p class="info-body">
        ${lineBreakText(resolveText(item.body, lang))}
        ${highlight ? `<span class="info-highlight">${lineBreakText(highlight)}</span>` : ""}
      </p>
    </div>
  `;
}

/* Swaps a decoration to its drawn SVG if the AVIF cannot be decoded. */
function bindDecorFallbacks() {
  siteRoot.querySelectorAll("img[data-fallback]").forEach(applyDecorFallback);
}

function applyDecorFallback(image) {
  const fallback = image.dataset.fallback;

  if (!fallback) {
    return;
  }

  image.addEventListener(
    "error",
    () => {
      if (!image.src.endsWith(fallback.replace("./", ""))) {
        image.src = fallback;
      }
    },
    { once: true }
  );
}

/* --------------------------------------------------------------------------
   Floating lanterns
   -------------------------------------------------------------------------- */

function initLanterns() {
  const container = document.getElementById("lantern-layer");

  if (!container || prefersReducedMotion()) {
    return;
  }

  const isMobile = matchMobile();
  const count = isMobile ? 16 : 34;

  for (let index = 0; index < count; index += 1) {
    const lantern = document.createElement("img");
    const base = Math.random() * (isMobile ? 4 : 8) + (isMobile ? 5 : 6);
    const scale = Math.random() > 0.5 ? (isMobile ? 1.2 : 1.8) : isMobile ? 1 : 1.5;
    const size = base * scale;

    lantern.className = "lantern";
    lantern.dataset.fallback = DECOR_FALLBACK[DECOR.lantern];
    applyDecorFallback(lantern);
    lantern.src = DECOR.lantern;
    lantern.alt = "";
    lantern.setAttribute("aria-hidden", "true");
    /* Sized in cqw, not px, so lanterns scale with the invitation shell —
       roughly 9–25% of its width, the same visual weight at every size. */
    lantern.style.width = size + "cqw";
    lantern.style.left = Math.random() * 95 + "%";
    lantern.style.animation = `floatUp ${Math.random() * (isMobile ? 14 : 18) + (isMobile ? 14 : 10)}s linear infinite`;
    lantern.style.animationDelay = -(Math.random() * 30) + "s";

    container.appendChild(lantern);
  }
}

/* --------------------------------------------------------------------------
   Gallery
   -------------------------------------------------------------------------- */

function initGallery() {
  const photos = Array.from(document.querySelectorAll(".gallery-photo"));
  const dots = Array.from(document.querySelectorAll(".gallery-dot"));

  if (photos.length < 2) {
    return;
  }

  let current = 0;

  const showSlide = (index) => {
    current = ((index % photos.length) + photos.length) % photos.length;

    photos.forEach((photo, i) => photo.classList.toggle("is-active", i === current));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === current));
  };

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      restartGalleryTimer();
    });
  });

  const advance = () => showSlide(current + 1);

  const restartGalleryTimer = () => {
    window.clearInterval(state.galleryTimer);
    state.galleryTimer = window.setInterval(advance, 5000);
  };

  restartGalleryTimer();
}

/* --------------------------------------------------------------------------
   Countdown
   -------------------------------------------------------------------------- */

function initCountdown() {
  const timerEl = document.getElementById("countdown-timer");
  const targetDate = state.data?.countdownSection?.targetDate;

  if (!timerEl || !targetDate) {
    return;
  }

  const target = new Date(targetDate).getTime();

  if (Number.isNaN(target)) {
    console.warn("countdownSection.targetDate is not a valid date:", targetDate);
    return;
  }

  const units = state.data?.countdownSection?.units || {};
  const label = (key) => resolveText(units[key], state.lang) || key;

  const tick = () => {
    const distance = target - Date.now();

    if (distance <= 0) {
      timerEl.textContent =
        resolveText(state.data?.countdownSection?.completeText, state.lang) || "";
      window.clearInterval(state.countdownTimer);
      return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    const part = (value, key) =>
      `<span class="count-value">${value}</span> ${escapeHtml(label(key))}`;

    timerEl.innerHTML = [
      part(days, "days"),
      part(hours, "hours"),
      part(minutes, "minutes"),
      part(seconds, "seconds"),
    ].join(" &nbsp; ");
  };

  tick();
  window.clearInterval(state.countdownTimer);
  state.countdownTimer = window.setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
   Sparkles behind the closing hashtag
   -------------------------------------------------------------------------- */

function initSparkles() {
  const container = document.getElementById("sparkle-area");

  if (!container || prefersReducedMotion()) {
    return;
  }

  const isMobile = matchMobile();

  const spawn = () => {
    if (document.hidden || !container.isConnected) {
      return;
    }

    const sparkle = document.createElement("div");
    const size = Math.random() * 6 + 2;

    sparkle.className = "sparkle";
    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";

    container.appendChild(sparkle);
    window.setTimeout(() => sparkle.remove(), 1500);
  };

  window.clearInterval(state.sparkleTimer);
  state.sparkleTimer = window.setInterval(spawn, isMobile ? 420 : 260);
}

/* --------------------------------------------------------------------------
   Motion layer
   -------------------------------------------------------------------------- */

function initGsap() {
  if (!window.gsap || !window.ScrollTrigger) {
    window.setTimeout(initGsap, 120);
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  gsap.registerPlugin(ScrollTrigger);
  bindMotionRefreshHandlers();

  if (prefersReducedMotion()) {
    gsap.set(".gs-reveal, .gs-motif-reveal", { clearProps: "all", opacity: 1, y: 0 });
    return;
  }

  const isMobile = matchMobile();
  const hero = document.querySelector(".gs-parallax-hero");

  if (hero) {
    gsap.to(hero, {
      yPercent: isMobile ? 12 : 20,
      ease: "none",
      scrollTrigger: {
        trigger: ".app-container",
        start: "top top",
        end: "bottom top",
        scrub: isMobile ? 0.8 : 0.45,
        invalidateOnRefresh: true,
      },
    });
  }

  gsap.utils.toArray(".gs-reveal").forEach((element) => {
    gsap.fromTo(
      element,
      { y: 56, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  });

  [".route-parallax", ".follow-parallax"].forEach((selector) => {
    const element = document.querySelector(selector);

    if (!element) {
      return;
    }

    gsap.to(element, {
      yPercent: isMobile ? 16 : 28,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: isMobile ? "top 82%" : "top 72%",
        end: "bottom top",
        scrub: isMobile ? 0.9 : 0.55,
        invalidateOnRefresh: true,
      },
    });
  });

  gsap.utils.toArray(".motif-frame").forEach((frame) => {
    const element = frame.querySelector(".gs-motif-reveal");

    if (!element) {
      return;
    }

    gsap.fromTo(
      element,
      { yPercent: isMobile ? 16 : 24, opacity: 0, scale: 0.92 },
      {
        yPercent: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: frame,
          start: "top 92%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.to(element, {
      yPercent: isMobile ? -4 : -10,
      ease: "none",
      scrollTrigger: {
        trigger: frame,
        start: "top bottom",
        end: "bottom top",
        scrub: isMobile ? 1 : 0.6,
        invalidateOnRefresh: true,
      },
    });
  });

  scheduleScrollRefresh();
}

function bindMotionRefreshHandlers() {
  if (state.motionHooksBound || !window.ScrollTrigger) {
    return;
  }

  state.motionHooksBound = true;

  window.addEventListener("load", scheduleScrollRefresh);
  window.addEventListener("resize", scheduleScrollRefresh);
  window.addEventListener("orientationchange", scheduleScrollRefresh);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      scheduleScrollRefresh();
    }
  });
}

/* Section heights depend on images that decode after first paint, so refresh
   the trigger positions once each one lands. */
function bindImageRefreshes() {
  if (!window.ScrollTrigger) {
    return;
  }

  Array.from(siteRoot.querySelectorAll("img")).forEach((image) => {
    if (image.complete) {
      return;
    }

    image.addEventListener("load", scheduleScrollRefresh, { once: true });
    image.addEventListener("error", scheduleScrollRefresh, { once: true });
  });
}

function scheduleScrollRefresh() {
  if (!window.ScrollTrigger) {
    return;
  }

  window.requestAnimationFrame(() => window.ScrollTrigger.refresh());
}

function cleanupMotion() {
  window.clearInterval(state.galleryTimer);
  window.clearInterval(state.countdownTimer);
  window.clearInterval(state.sparkleTimer);

  /* Kill each trigger together with the tween it drives, so a re-render (a
     language switch) leaves no tweens pointing at detached nodes. Scoped on
     purpose: clearing gsap's global timeline would also kill animations this
     module never created. */
  if (window.ScrollTrigger) {
    window.ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.animation) {
        trigger.animation.kill();
      }

      trigger.kill();
    });
  }
}

/* --------------------------------------------------------------------------
   Background music
   -------------------------------------------------------------------------- */

function bindMusicToggle() {
  /* Deliberately not async: on iOS the play() call must be reached
     synchronously within the click handler or Safari refuses it. */
  musicToggle.addEventListener("click", () => {
    if (!musicEl.paused) {
      musicEl.pause();
      syncMusicIcons();
      return;
    }

    if (musicEl.readyState === 0) {
      musicEl.load();
    }

    const attempt = musicEl.play();

    if (attempt && typeof attempt.catch === "function") {
      attempt
        .then(() => {
          state.audioUnlocked = true;
          musicEl.preload = "auto";
        })
        .catch((error) => console.warn("Audio playback was blocked:", error))
        .then(syncMusicIcons);
      return;
    }

    syncMusicIcons();
  });

  musicEl.addEventListener("play", syncMusicIcons);
  musicEl.addEventListener("pause", syncMusicIcons);
  syncMusicIcons();
}

/* Browsers refuse audio until the visitor interacts, so the first scroll, tap
   or click quietly starts the track. */
function setupAutoplayUnlock() {
  /* Every current browser refuses audio until the visitor has interacted with
     the page, so playback cannot truly start on load. The next best thing is
     to try immediately, then start on the very first gesture.

     These listeners are deliberately NOT `once`: a gesture that fails to
     unlock must not consume the only chance to try again. They detach
     themselves as soon as playback actually begins. */
  const EVENTS = ["pointerdown", "touchstart", "click", "keydown", "scroll"];
  const options = { passive: true, capture: true };

  function tryPlay(event) {
    if (state.audioUnlocked) {
      return;
    }

    /* The toggle owns its own clicks. Without this, the capture-phase unlock
       would start playback first and the button's handler would then see a
       playing element and immediately pause it — inverting the control. */
    const target = event && event.target;

    if (target && typeof target.closest === "function" && target.closest("#music-toggle")) {
      return;
    }

    /* iOS Safari only honours play() when it is reached synchronously inside
       the gesture handler. Nothing may be awaited before this point, and the
       element has to be primed first when nothing has loaded yet. */
    if (musicEl.readyState === 0) {
      musicEl.load();
    }

    const attempt = musicEl.play();

    /* Older Safari returns undefined rather than a promise. */
    if (!attempt || typeof attempt.then !== "function") {
      state.audioUnlocked = !musicEl.paused;
      syncMusicIcons();
      return;
    }

    attempt
      .then(() => {
        state.audioUnlocked = true;
        musicEl.preload = "auto";
        EVENTS.forEach((name) => window.removeEventListener(name, tryPlay, options));
      })
      .catch(() => {
        /* Still blocked — listeners stay attached, and the toggle remains. */
      })
      .then(syncMusicIcons);
  }

  EVENTS.forEach((name) => window.addEventListener(name, tryPlay, options));

  /* Succeeds only where the visitor already has playback permission for the
     site; otherwise it fails silently and the first gesture takes over. */
  tryPlay();
}

function syncMusicIcons() {
  const playing = !musicEl.paused;

  iconPlay.classList.toggle("is-visible", !playing);
  iconPause.classList.toggle("is-visible", playing);
  musicToggle.classList.toggle("audio-pulse", !playing);
  updateMusicButtonLabel();
}

function updateMusicButtonLabel() {
  const ui = state.data?.ui || {};
  const playing = !musicEl.paused;
  const label = playing
    ? resolveText(ui.pauseMusic, state.lang) || "Pause music"
    : resolveText(ui.playMusic, state.lang) || "Play music";

  musicToggle.setAttribute("aria-label", label);
  musicToggle.setAttribute("title", label);
}

/* --------------------------------------------------------------------------
   Small helpers
   -------------------------------------------------------------------------- */

function matchMobile() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
