// Small, dependency-free. Motion uses transform/opacity only and stops when idle.

const root = document.documentElement;
root.classList.add("js");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover)").matches;

/* nav gets a hairline once you leave the hero */
function initNav() {
  const nav = document.querySelector(".nav");
  const hero = document.querySelector(".hero");
  if (!nav || !hero) return;
  new IntersectionObserver(([entry]) => {
    nav.classList.toggle("is-scrolled", entry.intersectionRatio < 0.85);
  }, { threshold: [0, 0.85] }).observe(hero);
}

/* avatar: tilts toward the cursor, spins a full turn on click/tap */
function initAvatar() {
  const btn = document.querySelector(".avatar-spin");
  const card = btn?.querySelector(".avatar-card");
  if (!card) return;
  let turns = 0;
  btn.addEventListener("click", () => {
    turns += 1;
    card.style.setProperty("--spin", `${turns * 360}deg`);
  });
  if (reduceMotion || !canHover) return;
  const MAX_DEG = 10;
  let raf = 0;
  let next = { x: 0, y: 0 };
  const paint = () => {
    raf = 0;
    card.style.setProperty("--ry", `${(next.x * MAX_DEG).toFixed(2)}deg`);
    card.style.setProperty("--rx", `${(-next.y * MAX_DEG).toFixed(2)}deg`);
  };
  const hero = document.querySelector(".hero");
  hero.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    next = {
      x: Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / r.width)),
      y: Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height)),
    };
    if (!raf) raf = requestAnimationFrame(paint);
  }, { passive: true });
  hero.addEventListener("pointerleave", () => {
    next = { x: 0, y: 0 };
    if (!raf) raf = requestAnimationFrame(paint);
  });
}

/* sections fade up once as they enter */
function initReveal() {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(
    ".proof > div, .fall-head, .fall-steps li, .block-head, .award, .award-list, .lead article, .proj, .exp li, .skills div, .gallery figure, .contact > *"
  );
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(i % 3) * 70}ms`;
    io.observe(el);
  });
}

/* click the address to copy it; falls back to mailto */
function initEmail() {
  const btn = document.querySelector(".email");
  const hint = btn?.querySelector(".email-hint");
  if (!btn || !hint) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.email);
    } catch {
      location.href = `mailto:${btn.dataset.email}`;
      return;
    }
    hint.textContent = "copied ✓";
    btn.classList.add("copied");
    setTimeout(() => { hint.textContent = "click to copy"; btn.classList.remove("copied"); }, 1800);
  });
}

/* resume: any Resume link opens a closable viewer instead of leaving the page */
function initResume() {
  const dlg = document.getElementById("resume");
  if (!dlg || typeof dlg.showModal !== "function") return; // old browsers just follow the link
  const frame = dlg.querySelector(".cv-frame");
  const img = dlg.querySelector(".cv-image");
  const canEmbed = navigator.pdfViewerEnabled && matchMedia("(min-width: 900px)").matches;
  let loaded = false;
  const open = (e) => {
    e.preventDefault();
    if (!loaded) {
      if (canEmbed) { frame.src = frame.dataset.src; dlg.classList.add("has-frame"); }
      else img.src = img.dataset.src;
      loaded = true;
    }
    dlg.showModal();
    document.body.style.overflow = "hidden";
  };
  document.querySelectorAll("[data-resume]").forEach((a) => a.addEventListener("click", open));
  dlg.querySelector(".cv-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // backdrop
  dlg.addEventListener("close", () => { document.body.style.overflow = ""; });
}

initNav();
initResume();
initAvatar();
initReveal();
initEmail();
