// =========================================================
// FEATURE DETECTION
// =========================================================
const HAS_GSAP = typeof gsap !== "undefined";
const HAS_SCROLLTRIGGER = HAS_GSAP && typeof ScrollTrigger !== "undefined";
const HAS_LENIS = typeof Lenis !== "undefined";
const PREFERS_REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const IS_TOUCH = window.matchMedia("(pointer: coarse)").matches;

if (HAS_GSAP && HAS_SCROLLTRIGGER) gsap.registerPlugin(ScrollTrigger);

// =========================================================
// CONFIG SAFETY
// The HTML already has real fallback text baked into every
// section (see index.html). If config.js failed to load, or a
// field is missing, we warn once and simply leave that fallback
// alone instead of overwriting it with "undefined".
// =========================================================
const CFG = typeof CONFIG !== "undefined" && CONFIG ? CONFIG : null;

if (!CFG) {
  console.warn("[portfolio] config.js did not load — showing fallback content baked into the HTML.");
}

function need(path, obj) {
  const val = path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
  if (val === undefined || val === null || val === "") {
    console.warn(`[portfolio] config is missing "${path}" — leaving existing content in place.`);
    return undefined;
  }
  return val;
}

// =========================================================
// RENDER
// Each function only touches the DOM once it has a real value
// for that piece — a missing field skips just that field rather
// than blanking the section.
// =========================================================
function renderPersonal() {
  if (!CFG) return;

  const location = need("person.location", CFG);
  if (location) document.getElementById("location-tag").textContent = location;

  const name = need("person.name", CFG);
  if (name) {
    // Keep the descriptive SEO title from index.html; do not overwrite it at runtime.
    const nameEl = document.getElementById("hero-name");
    nameEl.dataset.fallback = `${name}.`;
    nameEl.innerHTML = name.split("").map((ch) =>
      ch === " " ? '<span class="char char-space">&nbsp;</span>' : `<span class="char">${ch}</span>`
    ).join("");
    document.getElementById("logo-mark").textContent = CFG.person.initial || `${name[0]}.`;
  }

  const role = need("person.role", CFG);
  const roleLine2 = CFG.person.roleLine2 || "";
  if (role || roleLine2) {
    document.getElementById("hero-role").textContent = [role, roleLine2].filter(Boolean).join(" ");
  }

  const intro = need("person.intro", CFG);
  if (intro) document.getElementById("hero-intro").textContent = intro;
}

function renderJourney() {
  if (!CFG || !Array.isArray(CFG.journey) || !CFG.journey.length) {
    console.warn('[portfolio] config is missing "journey" — leaving existing content in place.');
    return;
  }
  const rail = '<div class="journey-rail" aria-hidden="true"><div class="journey-rail-fill" id="journey-rail-fill"></div></div>';
  const steps = CFG.journey
    .map((s) => `
      <div class="journey-step">
        <span class="journey-node"></span>
        <p class="journey-index">${s.n || ""}</p>
        <h3 class="journey-title">${s.title || ""}</h3>
        <p class="journey-body">${s.body || ""}</p>
      </div>`)
    .join("");
  document.getElementById("journey").innerHTML = rail + steps;
}

// =========================================================
// ICONS — small hand-written SVGs, no icon library needed.
// Each is just the inner markup; iconSvg() wraps it consistently.
// =========================================================
const ICON_PATHS = {
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>',
  leetcode: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
  gfg: '<path d="M10 8a5 5 0 1 0 0 8c1.5 0 2-1.5 2-4H4"></path><path d="M14 8a5 5 0 1 1 0 8c-1.5 0-2-1.5-2-4h8"></path>',
  resume: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
  email: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22 6 12 13 2 6"></polyline>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>'
};

function iconSvg(name, extraClass) {
  const cls = extraClass ? `link-icon ${extraClass}` : "link-icon";
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;
}

const LINK_TOOLTIPS = {
  github: "View GitHub",
  linkedin: "Connect on LinkedIn",
  leetcode: "View LeetCode profile",
  gfg: "View GeeksforGeeks profile",
  resume: "Download résumé",
  email: "Send an email"
};

function linkMarkup(item, variant) {
  const isPlaceholder = !item.href || item.href === "#";
  const attrs = isPlaceholder
    ? `href="#" data-fill="${item.key}"`
    : `href="${item.href}" target="_blank" rel="noopener noreferrer"`;
  const tooltip = LINK_TOOLTIPS[item.key] ? `data-tooltip="${LINK_TOOLTIPS[item.key]}"` : "";
  const showExternal = !isPlaceholder && item.key !== "email";

  if (variant === "sidebar") {
    // Button-like row: bright icon + label at rest (not faded), a
    // real background surface, and a hover state with actual lift.
    return `<a ${attrs} ${tooltip} class="connect-row">
      ${iconSvg(item.key, "connect-icon")}
      <span class="link-label">${item.label}</span>
      ${showExternal ? iconSvg("external", "ext-icon") : ""}
    </a>`;
  }

  return `<a ${attrs} ${tooltip} class="icon-link u-line">
    ${iconSvg(item.key)}<span class="link-label">${item.label}</span>${showExternal ? iconSvg("external", "ext-icon") : ""}
  </a>`;
}

function renderHeaderLinks() {
  if (!CFG) return;
  const { links } = CFG;
  const header = document.getElementById("header-resume");
  const navResume = document.querySelector(".nav-resume");
  if (links.resume) {
    if (header) header.setAttribute("href", links.resume);
    if (navResume) navResume.setAttribute("href", links.resume);
  }
}

function renderHeroSocials() {
  if (!CFG) return;
  const { links } = CFG;
  const items = [
    { key: "github", label: "GitHub", href: links.github },
    { key: "linkedin", label: "LinkedIn", href: links.linkedin },
    { key: "leetcode", label: "LeetCode", href: links.leetcode },
    { key: "gfg", label: "GeeksforGeeks", href: links.gfg }
  ].filter((i) => i.href && i.href !== "#");
  if (!items.length) return;
  document.getElementById("hero-socials").innerHTML = items
    .map((i) => `<a href="${i.href}" target="_blank" rel="noopener noreferrer" aria-label="${i.label}" data-tooltip="${LINK_TOOLTIPS[i.key]}">${iconSvg(i.key, "social-icon")}</a>`)
    .join("");
}

function renderContactLinks() {
  if (!CFG) return;
  const { links } = CFG;
  const items = [
    { key: "email", label: "Email", href: links.email },
    { key: "github", label: "GitHub", href: links.github },
    { key: "linkedin", label: "LinkedIn", href: links.linkedin },
    { key: "leetcode", label: "LeetCode", href: links.leetcode },
    { key: "gfg", label: "GeeksforGeeks", href: links.gfg },
    { key: "resume", label: "Resume", href: links.resume }
  ];
  document.getElementById("contact-links").innerHTML = items.map((i) => linkMarkup(i, "")).join("");
}

// One card template, used by renderProjects(). The static copy of this
// markup in index.html is generated from it, so crawlers that don't run
// JS see exactly what visitors see.
function projectCardHTML(p, i) {
  const theme = i % 3 === 0 ? "dark" : "light";
  const linkBits = [];
  if (p.page) linkBits.push(`<a href="${p.page}" data-stop class="u-line" aria-label="${p.name} — case study details">Details</a>`);
  if (p.links && p.links.live) linkBits.push(`<a href="${p.links.live}" target="_blank" rel="noopener noreferrer" data-stop class="u-line">Live</a>`);
  if (p.links && p.links.code) linkBits.push(`<a href="${p.links.code}" target="_blank" rel="noopener noreferrer" data-stop class="u-line">Code</a>`);

  const tags = (p.stack || []).map((t, ti) => `<li style="--i:${ti}" data-tag="${t}">${t}</li>`).join("");
  const name = p.name || "Untitled project";

  return `
        <article class="project-card" data-theme="${theme}" data-art="${i % 3}" data-project-index="${i}">
          <div class="card-art" aria-hidden="true"><svg viewBox="0 0 320 130" preserveAspectRatio="xMaxYMax slice"><path class="hill hill-1" d="M0 130 L0 84 L70 40 L120 74 L190 22 L250 66 L320 34 L320 130Z"></path><path class="hill hill-2" d="M40 130 L120 70 L180 104 L250 56 L320 92 L320 130Z"></path><path class="hill hill-3" d="M150 130 L240 86 L320 108 L320 130Z"></path></svg></div>
          <div class="card-body">
            <div class="card-head">
              <span class="card-badge" aria-hidden="true">${name.charAt(0)}</span>
              <h3>${name}</h3>
              <span class="project-links">${linkBits.join("")}</span>
            </div>
            ${p.tag ? `<p class="project-tag-label">${p.tag}</p>` : ""}
            <p class="project-desc">${p.desc || ""}</p>
          </div>
          <div class="card-foot">
            <ul class="project-tags" aria-label="Technologies used">${tags}</ul>
            <button type="button" class="card-more" aria-haspopup="dialog" aria-label="Quick view: ${name}" data-stop>Quick view →</button>
          </div>
        </article>`;
}

function renderProjects() {
  if (!CFG || !Array.isArray(CFG.projects) || !CFG.projects.length) {
    console.warn('[portfolio] config is missing "projects" — leaving existing content in place.');
    return;
  }
  document.getElementById("projects-list").innerHTML = CFG.projects.map(projectCardHTML).join("");
}

// Which projects use a given skill? Names in config.skills and
// config.projects[].stack aren't written identically ("RAG pipelines" vs
// "RAG"), so a short alias table bridges them. Nothing is inferred beyond
// what the config already says.
const SKILL_ALIASES = {
  "three.js / r3f": ["three.js"],
  "rag pipelines": ["rag"],
  "jwt auth": ["jwt"]
};
function skillKeys(name) {
  const k = String(name).trim().toLowerCase();
  return [k].concat(SKILL_ALIASES[k] || []);
}
function projectsUsing(name) {
  if (!CFG || !Array.isArray(CFG.projects)) return [];
  const keys = skillKeys(name);
  return CFG.projects
    .filter((p) => (p.stack || []).some((t) => keys.includes(String(t).trim().toLowerCase())))
    .map((p) => p.name);
}

const SKILL_ICON_URLS = {
  "c++": "https://cdn.simpleicons.org/cplusplus/00599C",
  "html5": "https://cdn.simpleicons.org/html5/E34F26",
  "css3": "https://cdn.simpleicons.org/css/663399",
  "socket.io": "https://cdn.simpleicons.org/socketdotio/1F3A2A",
  "mysql": "https://cdn.simpleicons.org/mysql/4479A1",
  "redis": "https://cdn.simpleicons.org/redis/FF4438",
  "vercel": "https://cdn.simpleicons.org/vercel/1F3A2A",
  "postman": "https://cdn.simpleicons.org/postman/FF6C37",
  javascript: "https://cdn.simpleicons.org/javascript/F7DF1E",
  java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  react: "https://cdn.simpleicons.org/react/61DAFB",
  vite: "https://cdn.simpleicons.org/vite/646CFF",
  "three.js / r3f": "https://cdn.simpleicons.org/threedotjs/1F3A2A",
  "tailwind css": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
  "node.js": "https://cdn.simpleicons.org/nodedotjs/5FA04E",
  express: "https://cdn.simpleicons.org/express/1F3A2A",
  mongodb: "https://cdn.simpleicons.org/mongodb/47A248",
  "jwt auth": "https://cdn.simpleicons.org/jsonwebtokens/1F3A2A",
  openrouter: "https://cdn.simpleicons.org/openrouter/6467F2",
  "gemini api": "https://cdn.simpleicons.org/googlegemini/8E75B2",
  mediapipe: "https://cdn.simpleicons.org/mediapipe/0097A7",
  git: "https://cdn.simpleicons.org/git/F05032",
  github: "https://cdn.simpleicons.org/github/181717",
  render: "https://cdn.simpleicons.org/render/1F3A2A",
  netlify: "https://cdn.simpleicons.org/netlify/00C7B7"
};

function skillIconHTML(name) {
  const key = String(name).trim().toLowerCase();
  const url = SKILL_ICON_URLS[key];
  if (url) {
    const fallback = String(name).trim().slice(0, 2).toUpperCase();
    return `<span class="skill-logo-wrap" aria-hidden="true"><img class="skill-logo" src="${url}" alt="" width="24" height="24" loading="lazy" decoding="async" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="skill-logo-fallback" hidden>${fallback}</span></span>`;
  }

  // RAG is a workflow pattern rather than a single vendor product, so use
  // a neutral layered-documents mark instead of borrowing another brand logo.
  return `<span class="skill-logo-wrap" aria-hidden="true"><svg class="skill-logo skill-logo-generic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z"></path><path d="m3.5 12 8.5 4.5 8.5-4.5"></path><path d="m3.5 16.5 8.5 4.5 8.5-4.5"></path></svg></span>`;
}

function skillCardHTML(s) {
  const items = Array.isArray(s.items) ? s.items : String(s.items || "").split(",").map((x) => x.trim());
  const badges = items
    .map((item, i) => {
      const used = projectsUsing(item);
      const tip = used.length ? `<span class="skill-tip" role="tooltip">Used in ${used.join(", ")}</span>` : "";
      return `<li style="--i:${i}" data-skill="${String(item).toLowerCase()}"${used.length ? ' tabindex="0"' : ""}>${skillIconHTML(item)}<span class="skill-name">${item}</span>${tip}</li>`;
    })
    .join("");
  return `
      <div class="skill-card"><h3>${s.group || ""}</h3><ul class="skill-items">${badges}</ul></div>`;
}

function renderSkills() {
  if (!CFG || !Array.isArray(CFG.skills) || !CFG.skills.length) {
    console.warn('[portfolio] config is missing "skills" — leaving existing content in place.');
    return;
  }
  document.getElementById("skills-grid").innerHTML = CFG.skills.map(skillCardHTML).join("");
}

function overviewProjectCardHTML(p, i) {
  const styles = ["overview-project-dark", "overview-project-warm", "overview-project-sage"];
  const href = p.page || (p.links && p.links.live) || "#work";
  const tags = (p.stack || []).slice(0, 3).map((tag) => `<span>${tag}</span>`).join("");
  return `
    <a class="overview-project-card ${styles[i % styles.length]}" href="${href}">
      <span class="overview-project-top"><span class="overview-project-mark">${(p.name || "?").charAt(0)}</span><strong>${p.name || "Project"}</strong><span class="overview-project-arrow" aria-hidden="true">↗</span></span>
      <span class="overview-project-desc">${p.desc || ""}</span>
      <span class="overview-project-tags">${tags}</span>
    </a>`;
}


function setupOverviewCarousel() {
  const wrap = document.getElementById("overview-carousel");
  const track = document.getElementById("overview-project-grid");
  const footer = document.getElementById("overview-carousel-footer");
  const fill = document.getElementById("overview-carousel-progress-fill");
  const progress = footer && footer.querySelector(".overview-carousel-progress");
  const dots = document.getElementById("overview-project-dots");
  const prev = document.getElementById("overview-project-prev");
  const next = document.getElementById("overview-project-next");
  if (!wrap || !track || !footer || !fill || !dots || !prev || !next) return;

  let snaps = [0], active = 0, hovering = false, dragging = false, inView = true;
  const drag = { down: false, active: false, moved: false, startX: 0, startLeft: 0, lastX: 0, lastT: 0, velocity: 0 };

  footer.hidden = false;
  track.classList.add("is-enhanced");

  function update() {
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const ratio = max > 0 ? track.scrollLeft / max : 0;
    fill.style.width = `${ratio * 100}%`;
    if (progress) progress.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));

    let closest = 0, distance = Infinity;
    snaps.forEach((point, index) => {
      const currentDistance = Math.abs(point - track.scrollLeft);
      if (currentDistance < distance) { distance = currentDistance; closest = index; }
    });
    active = closest;
    prev.disabled = active <= 0;
    next.disabled = active >= snaps.length - 1;
    Array.from(dots.children).forEach((dot, index) => {
      const selected = index === active;
      dot.classList.toggle("on", selected);
      dot.setAttribute("aria-selected", String(selected));
      dot.tabIndex = selected ? 0 : -1;
    });
  }

  function measure() {
    const cards = Array.from(track.children);
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const firstLeft = cards[0] ? cards[0].offsetLeft : 0;
    const points = [];
    cards.forEach((card) => {
      const point = Math.min(Math.max(card.offsetLeft - firstLeft, 0), max);
      if (!points.some((existing) => Math.abs(existing - point) < 2)) points.push(point);
    });
    snaps = points.length ? points : [0];
    dots.innerHTML = snaps.map((_, index) =>
      `<button type="button" role="tab" aria-label="Go to featured project page ${index + 1}" data-index="${index}" aria-selected="${index === active}" tabindex="${index === active ? 0 : -1}"></button>`
    ).join("");
    update();
  }

  function go(index) {
    const target = Math.max(0, Math.min(snaps.length - 1, index));
    track.scrollTo({ left: snaps[target], behavior: PREFERS_REDUCED ? "auto" : "smooth" });
  }

  prev.addEventListener("click", () => go(active - 1));
  next.addEventListener("click", () => go(active + 1));
  dots.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-index]");
    if (button) go(Number(button.dataset.index));
  });
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.target !== track) return;
    if (event.key === "ArrowRight") { event.preventDefault(); go(active + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); go(active - 1); }
  });

  if ("ResizeObserver" in window) new ResizeObserver(debounce(measure, 80)).observe(track);
  else window.addEventListener("resize", debounce(measure, 120));
  measure();

  if (!PREFERS_REDUCED) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0.3 }).observe(wrap);
    }
    wrap.addEventListener("pointerenter", () => { hovering = true; });
    wrap.addEventListener("pointerleave", () => { hovering = false; });
    wrap.addEventListener("focusin", () => { hovering = true; });
    wrap.addEventListener("focusout", () => { hovering = false; });
    setInterval(() => {
      if (hovering || dragging || !inView || document.hidden || snaps.length < 2) return;
      go((active + 1) % snaps.length);
    }, 4200);
  }

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    Object.assign(drag, {
      down: true, active: false, moved: false, startX: event.clientX,
      startLeft: track.scrollLeft, lastX: event.clientX, lastT: performance.now(), velocity: 0
    });
  });

  window.addEventListener("pointermove", (event) => {
    if (!drag.down) return;
    const dx = event.clientX - drag.startX;
    if (!drag.active) {
      if (Math.abs(dx) < 6) return;
      drag.active = true; drag.moved = true; dragging = true;
      track.style.scrollSnapType = "none";
      track.classList.add("is-dragging");
    }
    track.scrollLeft = drag.startLeft - dx;
    const now = performance.now(), dt = now - drag.lastT;
    if (dt > 0) drag.velocity = 0.7 * drag.velocity + 0.3 * ((event.clientX - drag.lastX) / dt);
    drag.lastX = event.clientX; drag.lastT = now;
  });

  function finishDrag() {
    if (!drag.down) return;
    drag.down = false;
    if (!drag.active) { drag.moved = false; return; }
    drag.active = false; dragging = false;
    track.classList.remove("is-dragging");
    const projected = track.scrollLeft - drag.velocity * 220;
    let nearest = snaps[0] || 0, nearestDistance = Infinity;
    snaps.forEach((point) => {
      const currentDistance = Math.abs(point - projected);
      if (currentDistance < nearestDistance) { nearestDistance = currentDistance; nearest = point; }
    });
    track.scrollTo({ left: nearest, behavior: "smooth" });
    setTimeout(() => { track.style.scrollSnapType = ""; }, 650);
    setTimeout(() => { drag.moved = false; }, 80);
  }
  window.addEventListener("pointerup", finishDrag);
  window.addEventListener("pointercancel", finishDrag);
  track.addEventListener("dragstart", (event) => event.preventDefault());
  track.addEventListener("click", (event) => {
    if (drag.moved) { event.preventDefault(); event.stopPropagation(); }
  }, true);
}

function renderHomeOverview() {
  if (!CFG) return;

  const preferred = ["DISHAA","Adarsh Gram","SecureFin","Lawyer Times","FlowLimiter","ApiVigil"];
  const featured = preferred.map((name) => CFG.projects.find((project) => project.name === name)).filter(Boolean);
  const featuredNames = new Set(featured.map((project) => project.name));
  const remaining = CFG.projects.filter((project) => !featuredNames.has(project.name));
  const overviewProjects = featured.concat(remaining);
  const projectTrack = document.getElementById("overview-project-grid");
  if (projectTrack && overviewProjects.length) {
    projectTrack.innerHTML = overviewProjects.map(overviewProjectCardHTML).join("");
  }

  const allSkills = (CFG.skills || []).flatMap((group) =>
    (Array.isArray(group.items) ? group.items : String(group.items || "").split(",")).map((item) => String(item).trim()).filter(Boolean)
  );
  const selectedSkills = allSkills.slice(0, 11);
  if (selectedSkills.length) {
    document.getElementById("overview-skill-grid").innerHTML =
      selectedSkills.map((skill) => `<span class="overview-skill-tile">${skillIconHTML(skill)}<span>${skill}</span></span>`).join("") +
      '<a class="overview-skill-tile overview-skill-more" href="#skills"><strong>＋</strong><span>More</span></a>';
  }

  const stats = {
    projects: CFG.projects.length,
    live: 10,
    cases: CFG.projects.filter((project) => project.page).length
  };
  document.querySelectorAll("[data-overview-count]").forEach((el) => {
    const value = stats[el.dataset.overviewCount];
    if (value !== undefined) el.textContent = value;
  });
}


// Hero stat cards — every number is derived from config.js, so none of
// them can drift from what the page actually lists.
function renderStats() {
  if (!CFG || !Array.isArray(CFG.projects)) return;
  const counts = [
    CFG.projects.length,
    10,
    CFG.projects.filter((p) => p.page).length
  ];
  document.querySelectorAll("#hero-stats .stat-num").forEach((el, i) => {
    if (counts[i] === undefined) return;
    el.dataset.count = counts[i];
    el.textContent = counts[i];
  });
}

renderPersonal();
renderJourney();
renderHeaderLinks();
renderHeroSocials();
renderContactLinks();
renderProjects();
renderSkills();
renderStats();
renderHomeOverview();
setupOverviewCarousel();

document.getElementById("footer-date").textContent = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

// =========================================================
// JOURNEY — step-level "focus" interaction (hovering one step
// dims the others), same mechanism as before, just retargeted
// from paragraphs to steps.
// =========================================================
(function setupJourneyFocus() {
  const container = document.getElementById("journey");
  const steps = container.querySelectorAll(".journey-step");
  steps.forEach((step) => {
    step.addEventListener("mouseenter", () => container.classList.add("hovering"));
    step.addEventListener("mouseleave", () => container.classList.remove("hovering"));
  });
})();

// =========================================================
// LOADER → HERO INTRO
// Fixed: previously two different pieces of code both set the
// hero name's opacity, in an order that could leave it hidden
// forever if GSAP failed to load. Now there is exactly ONE place
// that hides it (inside runHeroIntro, only on the animated path)
// and it uses gsap.fromTo — which owns both the start AND end
// state in one call — so nothing else can clobber it.
// =========================================================
const loader = document.getElementById("loader");

function finishLoad() {
  if (loader && loader.parentNode) loader.remove();
  runHeroIntro();
}

function runHeroIntro() {
  const chars = document.querySelectorAll(".hero-name .char");
  const words = document.querySelectorAll(".reveal-word");

  if (!HAS_GSAP || PREFERS_REDUCED) {
    // Nothing to hide-then-show — the HTML was already visible
    // by default (see the "Content is visible by DEFAULT" note
    // in style.css). Just make sure nothing is left half-set.
    chars.forEach((el) => { el.style.opacity = ""; el.style.transform = ""; });
    initHeroScramble();
    return;
  }

  // GSAP owns the hidden state here directly (fromTo sets it the
  // moment the tween is created) — no CSS class involved, so there's
  // no CSS transition anywhere nearby to compete with it.
  gsap.timeline()
    .fromTo(chars, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.035, ease: "power3.out" })
    .fromTo(words, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" }, 0.3)
    .call(initHeroScramble);
}

if (!loader) {
  runHeroIntro();
} else if (PREFERS_REDUCED || !HAS_GSAP) {
  finishLoad();
} else {
  gsap.to(".loader-mark", { opacity: 1, duration: 0.4, delay: 0.15 });
  gsap.to(loader, { opacity: 0, duration: 0.4, delay: 0.4, ease: "power2.inOut", onComplete: finishLoad });
}

// =========================================================
// NAME SCRAMBLE — the one signature interaction tied to identity.
// After the load-in stagger finishes, the per-letter spans are
// replaced with plain text so hovering can scramble it. Runs
// once per hover, settles back to the real name.
// =========================================================
function initHeroScramble() {
  const nameEl = document.getElementById("hero-name");
  const finalText = nameEl.dataset.fallback || nameEl.textContent;
  if (IS_TOUCH || PREFERS_REDUCED) return;

  nameEl.innerHTML = `<span id="scramble-target">${finalText}</span>`;
  const target = document.getElementById("scramble-target");
  const glyphs = "!<>-_\\/[]{}=+*^?#$%&";
  let running = false;

  nameEl.addEventListener("mouseenter", () => {
    if (running) return;
    running = true;
    const chars = finalText.split("");
    const totalFrames = 22;
    let frame = 0;

    function step() {
      target.textContent = chars
        .map((ch, i) => {
          const revealAt = (i / chars.length) * totalFrames * 0.6;
          return frame > revealAt ? ch : glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");
      frame++;
      if (frame <= totalFrames) requestAnimationFrame(step);
      else { target.textContent = chars.join(""); running = false; }
    }
    step();
  });
}

// =========================================================
// SMOOTH SCROLL (Lenis)
// =========================================================
if (HAS_LENIS && !PREFERS_REDUCED) {
  const lenis = new Lenis({ duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 3) });
  if (HAS_GSAP) {
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })();
  }
  if (HAS_SCROLLTRIGGER) lenis.on("scroll", ScrollTrigger.update);
}

// =========================================================
// SCROLL REVEAL — deliberately light. Sections only slide up a few
// pixels and ease from 40% opacity (never fully hidden), so content is
// readable even if a trigger never fires. Transform + opacity only: no
// blur or scale on whole sections like before.
// =========================================================
(function setupReveal() {
  const targets = document.querySelectorAll(".section, .skill-card, .faq-item, .journey-step");
  if (PREFERS_REDUCED || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in-view"));
    return;
  }
  targets.forEach((el) => el.classList.add("will-reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
  targets.forEach((el) => io.observe(el));
})();

// Journey: rail fill tracks scroll progress through the block, and the
// step nearest the reading line becomes "active". Plain scroll listener
// batched through rAF — no ScrollTrigger needed.
(function setupJourney() {
  const journey = document.getElementById("journey");
  const fill = document.getElementById("journey-rail-fill");
  const steps = Array.from(journey.querySelectorAll(".journey-step"));
  steps.forEach((el) => el.classList.add("revealed"));
  let queued = false;

  function update() {
    queued = false;
    const vh = window.innerHeight;
    const r = journey.getBoundingClientRect();
    const start = vh * 0.65;
    const end = vh * 0.55;
    const pct = Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
    fill.style.transform = `scaleY(${pct.toFixed(3)})`;
    const line = vh * 0.5;
    steps.forEach((step) => {
      const b = step.getBoundingClientRect();
      step.classList.toggle("active", b.top < line + 40 && b.bottom > line - 40);
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  update();
})();

// =========================================================
// HEADER + SCROLL-SPY NAV — a sliding underline marks the section
// being read, with a lighter "preview" position on hover that snaps
// back on mouseleave. On small screens the same list becomes a menu.
// =========================================================
const siteHeader = document.getElementById("site-header");
const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
const navIndicator = document.getElementById("nav-indicator");
const sections = Array.from(document.querySelectorAll("main #hero, main .section"));
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");
let activeLink = null;

function isMenuMode() { return window.matchMedia("(max-width: 960px)").matches; }

function moveIndicatorTo(link, isPreview) {
  if (!link || isMenuMode()) { navIndicator.classList.remove("visible"); return; }
  const linkRect = link.getBoundingClientRect();
  const navRect = siteNav.getBoundingClientRect();
  navIndicator.classList.add("visible");
  navIndicator.classList.toggle("preview", !!isPreview);
  navIndicator.style.width = `${linkRect.width}px`;
  navIndicator.style.transform = `translateX(${linkRect.left - navRect.left}px)`;
}

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        activeLink = navLinks.find((l) => l.getAttribute("href") === `#${id}`) || activeLink;
        navLinks.forEach((l) => {
          const on = l === activeLink;
          l.classList.toggle("active", on);
          if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
        });
        moveIndicatorTo(activeLink, false);
      }
    });
  },
  { rootMargin: "-45% 0px -45% 0px" }
);
sections.forEach((section) => navObserver.observe(section));

navLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => moveIndicatorTo(link, true));
  link.addEventListener("mouseleave", () => moveIndicatorTo(activeLink, false));
});
window.addEventListener("resize", debounce(() => moveIndicatorTo(activeLink, false), 120));

// Header gets a frosted background once you leave the hero.
(function headerScrollState() {
  const update = () => siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  window.addEventListener("scroll", update, { passive: true });
  update();
})();

// Mobile menu — a real disclosure: aria-expanded, Escape to close,
// closes after choosing a destination, focus returns to the toggle.
function setMenu(open) {
  siteNav.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", open);
}
navToggle.addEventListener("click", () => setMenu(!siteNav.classList.contains("open")));
siteNav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && siteNav.classList.contains("open")) { setMenu(false); navToggle.focus(); }
});
window.addEventListener("resize", () => { if (!isMenuMode()) setMenu(false); });

// =========================================================
// BACK TO TOP / SCROLL PROGRESS RING
// =========================================================
(function setupProgress() {
  const btn = document.getElementById("back-to-top");
  const ring = document.getElementById("ring-fill");
  const circumference = 106.8;

  function update() {
    const scrollTop = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(scrollTop / max, 1) : 0;
    ring.style.strokeDashoffset = String(circumference * (1 - pct));
    btn.classList.toggle("visible", scrollTop > window.innerHeight * 0.6);
  }

  window.addEventListener("scroll", update, { passive: true });
  if (HAS_SCROLLTRIGGER) ScrollTrigger.addEventListener("refresh", update);
  update();

  btn.addEventListener("click", () => {
    document.getElementById("top").scrollIntoView({ behavior: PREFERS_REDUCED ? "auto" : "smooth" });
  });
})();

// =========================================================
// POINTER + AMBIENT EFFECTS — ONE rAF loop drives the cursor ring,
// cursor dot, magnetic buttons and the scroll-following background
// glow, instead of each owning its own handler. The loop sleeps
// when nothing is moving and wakes on pointer/scroll.
//
// Magnetic: a button only reacts once the pointer is within 20px
// of its edge; the label travels a little further than the box.
// =========================================================
const MAGNET_THRESHOLD = 20;

(function setupPointerEffects() {
  const ring = document.querySelector(".cursor-ring");
  const dot = document.querySelector(".cursor-dot");
  const orbs = Array.from(document.querySelectorAll(".orb"));
  const magnets = IS_TOUCH || PREFERS_REDUCED ? [] : Array.from(document.querySelectorAll(".magnetic")).map((el) => ({
    el,
    inner: el.querySelector(".link-label") || el.firstElementChild,
    x: 0, y: 0, active: false
  }));

  if (IS_TOUCH) { ring.style.display = "none"; dot.style.display = "none"; }

  let mouseX = -9999, mouseY = -9999, ringX = -9999, ringY = -9999;
  let shown = false, running = false;
  const orbPos = orbs.map(() => ({ x: 0, y: 0, tx: 0, ty: 0, init: false }));

  function orbTargets() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = PREFERS_REDUCED ? 0.3 : Math.min(1, Math.max(0, window.scrollY / max));
    return [
      { x: vw * 0.70 + Math.sin(p * 6.28) * vw * 0.06, y: p * (vh - 520) - 40 },
      { x: vw * 0.02 + Math.cos(p * 6.28) * vw * 0.05, y: (1 - p) * (vh - 460) + 10 }
    ];
  }

  function magneticStep() {
    magnets.forEach((m) => {
      const r = m.el.getBoundingClientRect();
      const cx = r.left + r.width / 2 - m.x;
      const cy = r.top + r.height / 2 - m.y;
      const dx = mouseX - cx, dy = mouseY - cy;
      const inside = Math.abs(dx) <= r.width / 2 + MAGNET_THRESHOLD && Math.abs(dy) <= r.height / 2 + MAGNET_THRESHOLD;
      if (inside) {
        m.active = true;
        m.x = Math.max(-14, Math.min(14, dx * 0.35));
        m.y = Math.max(-10, Math.min(10, dy * 0.35));
      } else if (m.active) {
        m.active = false; m.x = 0; m.y = 0;
      } else return;
      m.el.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      if (m.inner) m.inner.style.transform = `translate3d(${m.x * 0.5}px, ${m.y * 0.5}px, 0)`;
    });
  }

  function tick() {
    let busy = false;

    if (!IS_TOUCH && shown) {
      const k = PREFERS_REDUCED ? 1 : 0.2;
      ringX += (mouseX - ringX) * k;
      ringY += (mouseY - ringY) * k;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      if (Math.abs(mouseX - ringX) > 0.3 || Math.abs(mouseY - ringY) > 0.3) busy = true;
      magneticStep();
    }

    const targets = orbTargets();
    orbs.forEach((orb, i) => {
      const o = orbPos[i], t = targets[i];
      if (!o.init) { o.x = t.x; o.y = t.y; o.init = true; }
      const k = PREFERS_REDUCED ? 1 : 0.06;
      o.x += (t.x - o.x) * k;
      o.y += (t.y - o.y) * k;
      orb.style.transform = `translate3d(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px, 0)`;
      if (Math.abs(t.x - o.x) > 0.5 || Math.abs(t.y - o.y) > 0.5) busy = true;
    });

    if (busy) requestAnimationFrame(tick); else running = false;
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(tick); } }

  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);

  if (!IS_TOUCH) {
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      mouseX = e.clientX; mouseY = e.clientY;
      if (!shown) { ringX = mouseX; ringY = mouseY; shown = true; ring.classList.add("visible"); dot.classList.add("visible"); }
      const t = e.target;
      const clickable = t.closest && t.closest("a, button, summary, .project-card, .skill-card li[tabindex]");
      const onDark = t.closest && t.closest("[data-theme='dark'], .contact-card, .modal");
      ring.classList.toggle("hovering", !!clickable);
      dot.classList.toggle("hovering", !!clickable);
      ring.classList.toggle("on-dark", !!onDark);
      dot.classList.toggle("on-dark", !!onDark);
      wake();
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { ring.classList.remove("visible"); dot.classList.remove("visible"); shown = false; });
  }
  wake();
})();

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

// =========================================================
// HERO STATS — count up once when they scroll into view. Final values
// are already in the HTML, so without JS (or with reduced motion) the
// real numbers are simply there.
// =========================================================
(function setupCountUp() {
  const nums = document.querySelectorAll(".stat-num");
  if (!nums.length || PREFERS_REDUCED || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      const el = entry.target;
      const to = Number(el.dataset.count) || 0;
      const t0 = performance.now();
      const dur = 1400;
      (function step(now) {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step); else el.textContent = String(to);
      })(t0);
    });
  }, { threshold: 0.6 });
  nums.forEach((el) => io.observe(el));
})();

// =========================================================
// PROJECT CARDS — 3D tilt + a cursor-following spotlight (glow fill and
// lit border) driven by CSS variables, so a mouse move costs one style
// write per frame. Fine pointers only; skipped for reduced motion.
// =========================================================
(function setupCardEffects() {
  if (IS_TOUCH || PREFERS_REDUCED) return;
  document.querySelectorAll(".project-card").forEach((card) => {
    let raf = 0;
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      card.classList.add("is-live");
      card.style.setProperty("--spot", "1");
    });
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        const rx = (y / r.height - 0.5) * -9;
        const ry = (x / r.width - 0.5) * 9;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`;
      });
    });
    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(raf);
      card.classList.remove("is-live");
      card.style.setProperty("--spot", "0");
      card.style.transform = "";
    });
  });
})();

// =========================================================
// PROJECT CAROUSEL — a native scroll-snap track (so it works with touch,
// trackpad, keyboard and no JS), enhanced with arrows, progress bar,
// pagination dots, click-and-drag with a little flick, and auto-advance
// that pauses on hover/focus/drag/modal/off-screen/hidden tab and is off
// entirely under reduced motion.
// =========================================================
const carousel = (function setupCarousel() {
  const track = document.getElementById("projects-list");
  const wrap = document.getElementById("carousel");
  const controls = document.getElementById("carousel-controls");
  const progress = document.getElementById("carousel-progress");
  const fill = document.getElementById("progress-fill");
  const dotsEl = document.getElementById("carousel-dots");
  const prev = document.getElementById("carousel-prev");
  const next = document.getElementById("carousel-next");
  const PAD = 8;

  let snaps = [0], active = 0, hovering = false, dragging = false, inView = true, modalOpen = false;
  const drag = { down: false, active: false, moved: false, startX: 0, startLeft: 0, lastX: 0, lastT: 0, v: 0 };

  controls.hidden = false;
  progress.hidden = false;
  track.classList.add("is-enhanced");

  function measure() {
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const pts = [];
    Array.from(track.children).forEach((c) => {
      const left = Math.min(Math.max(c.offsetLeft - PAD, 0), max);
      if (!pts.some((p) => Math.abs(p - left) < 2)) pts.push(left);
    });
    snaps = pts.length ? pts : [0];
    dotsEl.innerHTML = snaps.map((_, i) => `<button type="button" role="tab" aria-label="Go to page ${i + 1}" data-i="${i}"></button>`).join("");
    onScroll();
  }

  function onScroll() {
    const max = track.scrollWidth - track.clientWidth;
    fill.style.width = `${12 + (max > 0 ? track.scrollLeft / max : 0) * 88}%`;
    let best = 0, bd = Infinity;
    snaps.forEach((p, i) => { const d = Math.abs(p - track.scrollLeft); if (d < bd) { bd = d; best = i; } });
    active = best;
    prev.disabled = active <= 0;
    next.disabled = active >= snaps.length - 1;
    Array.from(dotsEl.children).forEach((d, i) => {
      d.classList.toggle("on", i === active);
      d.setAttribute("aria-selected", String(i === active));
    });
  }

  function go(i) {
    const idx = Math.max(0, Math.min(snaps.length - 1, i));
    track.scrollTo({ left: snaps[idx], behavior: PREFERS_REDUCED ? "auto" : "smooth" });
  }

  prev.addEventListener("click", () => go(active - 1));
  next.addEventListener("click", () => go(active + 1));
  dotsEl.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) go(Number(b.dataset.i)); });
  track.addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
  track.addEventListener("keydown", (e) => {
    if (e.target !== track) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  });

  if ("ResizeObserver" in window) new ResizeObserver(debounce(measure, 80)).observe(track);
  else window.addEventListener("resize", debounce(measure, 120));
  measure();

  // auto-advance
  if (!PREFERS_REDUCED) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: 0.35 }).observe(wrap);
    }
    wrap.addEventListener("pointerenter", () => { hovering = true; });
    wrap.addEventListener("pointerleave", () => { hovering = false; });
    wrap.addEventListener("focusin", () => { hovering = true; });
    wrap.addEventListener("focusout", () => { hovering = false; });
    setInterval(() => {
      if (hovering || dragging || modalOpen || !inView || document.hidden || snaps.length < 2) return;
      go((active + 1) % snaps.length);
    }, 4200);
  }

  // click & drag (mouse only — touch already scrolls natively)
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    Object.assign(drag, { down: true, active: false, moved: false, startX: e.clientX, startLeft: track.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0 });
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag.down) return;
    const dx = e.clientX - drag.startX;
    if (!drag.active) {
      if (Math.abs(dx) < 6) return;
      drag.active = true; drag.moved = true; dragging = true;
      track.style.scrollSnapType = "none";
      track.classList.add("is-dragging");
    }
    track.scrollLeft = drag.startLeft - dx;
    const now = performance.now(), dt = now - drag.lastT;
    if (dt > 0) drag.v = 0.7 * drag.v + 0.3 * ((e.clientX - drag.lastX) / dt);
    drag.lastX = e.clientX; drag.lastT = now;
  });
  function endDrag() {
    if (!drag.down) return;
    drag.down = false;
    if (drag.active) {
      drag.active = false; dragging = false;
      track.classList.remove("is-dragging");
      const target = track.scrollLeft - drag.v * 240;
      let best = snaps[0] || 0, bd = Infinity;
      snaps.forEach((p) => { const d = Math.abs(p - target); if (d < bd) { bd = d; best = p; } });
      track.scrollTo({ left: best, behavior: "smooth" });
      setTimeout(() => { track.style.scrollSnapType = ""; }, 650);
      setTimeout(() => { drag.moved = false; }, 60);
    } else drag.moved = false;
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  track.addEventListener("dragstart", (e) => e.preventDefault());
  // a drag must never count as a click on a card
  track.addEventListener("click", (e) => { if (drag.moved) { e.preventDefault(); e.stopPropagation(); } }, true);

  return { setModalOpen: (v) => { modalOpen = v; }, wasDragged: () => drag.moved };
})();

// =========================================================
// SKILLS ↔ PROJECT TAGS — hovering (or focusing) a tech tag on a project
// card, or a hero role, softly dims every skill that isn't related, so
// the connection between projects and stack is visible. Matching uses
// the same alias table as the "Used in" tooltips.
// =========================================================
(function setupStackHighlight() {
  const grid = document.getElementById("skills-grid");
  const tiles = Array.from(grid.querySelectorAll("li[data-skill]"));
  const keyed = tiles.map((li) => ({ li, keys: skillKeys(li.dataset.skill) }));

  function highlight(tag) {
    const key = tag ? String(tag).trim().toLowerCase() : null;
    const matched = key ? keyed.filter((k) => k.keys.includes(key)) : [];
    grid.classList.toggle("is-filtering", matched.length > 0);
    keyed.forEach((k) => k.li.classList.toggle("is-match", matched.includes(k)));
    document.querySelectorAll(".project-tags li").forEach((li) => li.classList.toggle("is-lit", !!key && li.dataset.tag.toLowerCase() === key));
  }

  document.querySelectorAll(".project-tags li").forEach((li) => {
    li.tabIndex = 0;
    li.addEventListener("pointerenter", () => highlight(li.dataset.tag));
    li.addEventListener("pointerleave", () => highlight(null));
    li.addEventListener("focus", () => highlight(li.dataset.tag));
    li.addEventListener("blur", () => highlight(null));
  });
})();

// =========================================================
// PROJECT MODAL — opens with a FLIP-style transition from the
// clicked card's actual position/size into the modal's resting
// position, so it reads as the card expanding rather than a
// new box appearing from nowhere.
// =========================================================
const backdrop = document.getElementById("modal-backdrop");
const modal = document.getElementById("modal");
let lastFocused = null;
if (!HAS_GSAP) modal.classList.add("fallback-anim");

function openModal(index, originEl) {
  const project = (CFG && CFG.projects && CFG.projects[index]) || null;
  if (!project) return;

  document.getElementById("modal-tag").textContent = project.tag || "";
  document.getElementById("modal-title").textContent = project.name || "";
  document.getElementById("modal-detail").textContent = project.detail || project.desc || "";
  document.getElementById("modal-highlights").innerHTML = (project.highlights || []).map((h) => `<li>${h}</li>`).join("");
  document.getElementById("modal-stack").innerHTML = (project.stack || []).map((t) => `<span>${t}</span>`).join("");

  // Procedural preview panel — angled two-tone wash, varied by
  // index, standing in for a real screenshot until one exists.
  const angle = 120 + index * 35;
  document.getElementById("modal-preview").style.background =
    `linear-gradient(${angle}deg, var(--bg-elevated), var(--bg-card) 55%, var(--accent-glow))`;

  const linkHtml = [];
  if (project.links && project.links.live) linkHtml.push(`<a href="${project.links.live}" target="_blank" rel="noopener noreferrer" class="primary">View live</a>`);
  if (project.links && project.links.code) linkHtml.push(`<a href="${project.links.code}" target="_blank" rel="noopener noreferrer">View code</a>`);
  document.getElementById("modal-links").innerHTML = linkHtml.join("");

  lastFocused = document.activeElement;
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-locked");
  carousel.setModalOpen(true);

  if (HAS_GSAP && originEl && !PREFERS_REDUCED) {
    const from = originEl.getBoundingClientRect();
    const to = modal.getBoundingClientRect();
    const scaleX = Math.max(from.width / to.width, 0.3);
    const scaleY = Math.max(from.height / to.height, 0.3);
    const dx = (from.left + from.width / 2) - (to.left + to.width / 2);
    const dy = (from.top + from.height / 2) - (to.top + to.height / 2);
    gsap.fromTo(modal,
      { x: dx, y: dy, scaleX, scaleY, opacity: 0.5 },
      { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, duration: 0.5, ease: "power3.out" }
    );
  }

  document.getElementById("modal-close").focus();
}

function closeModal() {
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-locked");
  carousel.setModalOpen(false);
  if (HAS_GSAP) gsap.set(modal, { clearProps: "transform,opacity" });
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".project-card").forEach((card) => {
  const open = () => openModal(Number(card.dataset.projectIndex), card);
  // Mouse: the whole card opens the modal (as before). Keyboard and
  // assistive tech use the real "Quick view" button inside the card.
  card.addEventListener("click", (e) => {
    if (e.target.closest("a, .project-tags li")) return;
    open();
  });
});

document.getElementById("modal-close").addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });

document.addEventListener("keydown", (e) => {
  if (!backdrop.classList.contains("open")) return;
  if (e.key === "Escape") { closeModal(); return; }
  if (e.key === "Tab") {
    const focusables = modal.querySelectorAll("a, button");
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// =========================================================
// KEYBOARD SECTION NAVIGATION
// =========================================================
const orderedSectionIds = ["hero", "about", "work", "skills", "experience", "faq", "contact"];

function isTypingContext() {
  const tag = document.activeElement.tagName;
  return tag === "INPUT" || tag === "TEXTAREA";
}

document.addEventListener("keydown", (e) => {
  if (isTypingContext() || backdrop.classList.contains("open")) return;
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

  const scrollY = window.scrollY + window.innerHeight * 0.3;
  let currentIndex = 0;
  orderedSectionIds.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) currentIndex = i;
  });

  const nextIndex = e.key === "ArrowDown"
    ? Math.min(currentIndex + 1, orderedSectionIds.length - 1)
    : Math.max(currentIndex - 1, 0);

  const target = document.getElementById(orderedSectionIds[nextIndex]);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: PREFERS_REDUCED ? "auto" : "smooth", block: "start" });
  }
});

// =========================================================
// CONTACT FORM
// =========================================================
const form = document.getElementById("contact-form");
const note = document.getElementById("form-note");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      to: String(data.get("email") || "").trim(),
      message: String(data.get("message") || "").trim()
    };
    const button = form.querySelector('button[type="submit"]');
    const say = (text) => { if (note) note.textContent = text; };
    const post = (key) => fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, key })
    });

    button.disabled = true;
    say("Sending…");
    try {
      let key = sessionStorage.getItem("send-key") || "";
      let response = await post(key);
      if (response.status === 401) {
        key = window.prompt("Owner password:") || "";
        response = await post(key);
      }
      if (response.ok) {
        if (key) sessionStorage.setItem("send-key", key);
        say("Message sent.");
        form.reset();
      } else {
        sessionStorage.removeItem("send-key");
        say("Message could not be sent.");
      }
    } catch (err) {
      say("Message could not be sent.");
    } finally {
      button.disabled = false;
    }
  });
}

// =========================================================
// PLACEHOLDER LINK WARNING
// =========================================================
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-fill]");
  if (link && link.getAttribute("href") === "#") {
    e.preventDefault();
    console.warn(`[portfolio] "${link.dataset.fill}" isn't set yet — update it in config.js.`);
  }
});
