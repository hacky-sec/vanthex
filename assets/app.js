/* Vanthex Security – shared page behaviour (language switch, menus, forms, hero animation).
   Each page defines `var TR = {...}` (Turkish text) and `var PAGE_META` before loading this file.
   English text lives in the HTML itself and is captured on load. */
(function () {
  const TR = window.TR || {};
  const EN = {
    "f.ok": "Thank you! Your request has been received and we'll be in touch shortly.",
    "f.err": "Please enter your name, a valid email and tick the consent box.",
    "nl.ok": "Thanks, you're subscribed.",
    "nl.err": "Please enter a valid email address."
  };
  document.querySelectorAll("[data-i18n]").forEach(el => { if (!(el.dataset.i18n in EN)) EN[el.dataset.i18n] = el.innerHTML; });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { EN[el.dataset.i18nPh] = el.placeholder; });
  const DICT = { en: EN, tr: TR };
  const META = window.PAGE_META || {};
  let current = "en";

  function setLang(lang) {
    if (!DICT[lang]) lang = "en";
    current = lang;
    const d = DICT[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => { const v = d[el.dataset.i18n]; if (v !== undefined) el.innerHTML = v; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { const v = d[el.dataset.i18nPh]; if (v !== undefined) el.placeholder = v; });
    // Language-specific links (e.g. the catalogue PDF): data-href-en / data-href-tr
    document.querySelectorAll("[data-href-" + lang + "]").forEach(el => el.setAttribute("href", el.getAttribute("data-href-" + lang)));
    document.documentElement.lang = lang;
    if (META[lang]) {
      document.title = META[lang].title;
      const md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", META[lang].desc);
    }
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    ["formNote", "newsNote"].forEach(id => { const n = document.getElementById(id); if (n) n.textContent = ""; });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  window.setLang = setLang;
  window.I18N = DICT;
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  let saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
  setLang(saved || "en");

  /* Mobile menu */
  const menuBtn = document.querySelector(".menu-btn"), menu = document.getElementById("mobileMenu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => { const o = menu.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(o)); });
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }));
  }
  /* Close the mega menu after picking a link */
  document.querySelectorAll(".mega a").forEach(a => a.addEventListener("click", () => document.activeElement && document.activeElement.blur()));

  /* Forms: no backend yet; connect to your form endpoint (e.g. Formspree) before going live */
  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  function say(id, ok, okKey, errKey) {
    const n = document.getElementById(id);
    n.style.color = ok ? "var(--accent)" : "var(--danger)";
    n.textContent = DICT[current][ok ? okKey : errKey] || EN[ok ? okKey : errKey];
  }
  const cf = document.getElementById("contactForm");
  if (cf) cf.addEventListener("submit", e => {
    e.preventDefault();
    const el = cf.elements;
    const ok = el.namedItem("name").value.trim() && isEmail(el.namedItem("email").value) && cf.querySelector(".consent input").checked;
    say("formNote", ok, "f.ok", "f.err"); if (ok) cf.reset();
  });
  const nf = document.getElementById("newsForm");
  if (nf) nf.addEventListener("submit", e => {
    e.preventDefault();
    const ok = isEmail(nf.elements.namedItem("email").value);
    say("newsNote", ok, "nl.ok", "nl.err"); if (ok) nf.reset();
  });
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  /* Hero network animation (pauses off-screen, static when reduced motion is preferred) */
  const c = document.getElementById("net");
  if (c) {
    const ctx = c.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, pts = [], running = true, raf;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, w * h / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const max = 130;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < max) { ctx.strokeStyle = "rgba(96,165,250," + (0.35 * (1 - d / max)) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
      }
      ctx.fillStyle = "rgba(147,197,253,.85)";
      for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill(); }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };
    size(); draw();
    addEventListener("resize", () => { cancelAnimationFrame(raf); size(); draw(); });
    new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running && !reduce) { cancelAnimationFrame(raf); draw(); } }).observe(c);
  }
})();
