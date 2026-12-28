// Persistent motion controls. Anchor visits and return trips skip the opening.
const doc = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const precise = matchMedia("(hover:hover) and (pointer:fine)");
function preference(key, value) {
  try {
    if (value === undefined) return sessionStorage.getItem(key);
    sessionStorage.setItem(key, value);
  } catch {}
}
const hero = $(".hero");
let still = reduce.matches || preference("motion") === "off",
  warm = preference("hue") === "amber";

let previousCard,
  frame = 0,
  opening;
const scenes = [];
function describe(el, label) {
  if (el) {
    el.title = label;
    el.setAttribute("aria-label", label);
  }
}
function labelEffects() {
  describe(
    $("#effects"),
    still ? t("Enable motion", "Bật chuyển động") : t("Pause motion", "Tạm dừng chuyển động"),
  );
  describe($("#to-top"), t("Back to top", "Về đầu trang"));
  describe($("#copy-mail"), t("Copy email address", "Sao chép địa chỉ email"));
  if (!hero) return;
  hero.classList.toggle("warm", warm);
  $("#dusk").setAttribute("aria-pressed", warm);
  $("#dusk span").textContent = warm
    ? t("Huế at dusk", "Hoàng hôn Huế")
    : t("Huế by night", "Huế về đêm");
  describe(
    $("#dusk"),
    warm
      ? t("Switch to moonlight", "Chuyển sang đêm trăng")
      : t("Switch to sunset", "Chuyển sang hoàng hôn"),
  );
}
function setMotion(disabled) {
  still = disabled;
  doc.classList.toggle("still", still);
  if (rail) {
    motion = !still;
    updateRail();
  }
  if (still) {
    finishOpening();
    resetCard();
    document.querySelectorAll(".waiting").forEach((el) => el.classList.remove("waiting"));
  }
  labelEffects();
  for (const scene of scenes) scene.draw();
}
$("#effects").onclick = () => {
  preference("motion", still ? "on" : "off");
  setMotion(!still);
};
reduce.addEventListener("change", () => setMotion(reduce.matches || preference("motion") === "off"));
function finishOpening(event) {
  if (!opening) return;
  opening.remove();
  opening = null;
  if (event) doc.classList.remove("entering");
}
function greet() {
  if (!hero || still || location.hash || preference("visited")) return;
  preference("visited", "1");
  opening = document.createElement("div");
  opening.className = "overture";
  opening.setAttribute("aria-hidden", "true");
  opening.innerHTML = `<div><img src="assets/mark.svg" width="56" height="56" alt=""><strong>Phạm Nhật Thắng<span>.</span></strong><i></i><small>Đà Nẵng · VN</small></div>`;
  document.body.append(opening);
  doc.classList.add("entering");
  opening.addEventListener("animationend", (e) => {
    if (e.target === opening) finishOpening();
  });
  setTimeout(finishOpening, 1550);
  for (const event of ["pointerdown", "keydown", "wheel", "touchstart"])
    addEventListener(event, finishOpening, { once: true, passive: true });
}
const sections = [...document.querySelectorAll("main>section[id]")];
const destinations = [...document.querySelectorAll("#nav a")];
const meter = $(".meter");
function scrollFrame() {
  frame = 0;
  const range = doc.scrollHeight - innerHeight;
  const part = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
  meter.style.transform = `scaleX(${part})`;
  $("header").classList.toggle("compact", scrollY > 48);
  $("#to-top").classList.toggle("available", scrollY > innerHeight * 0.8);
  let active = "work";
  if (hero) {
    active = sections.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.38).at(-1)?.id;
    if (part > 0.993) active = "contact";
  }
  for (const a of destinations) {
    if (a.hash === "#" + active) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }
}
function refresh() {
  if (!frame) frame = requestAnimationFrame(scrollFrame);
}
addEventListener("scroll", refresh, { passive: true });
addEventListener("resize", refresh);
addEventListener("pageshow", refresh);
if (window.ResizeObserver) new ResizeObserver(refresh).observe(document.body);
const observer = window.IntersectionObserver
  ? new IntersectionObserver(
      (changes) => {
        for (const { target, isIntersecting } of changes)
          if (isIntersecting) {
            target.classList.remove("waiting");
            observer.unobserve(target);
          }
      },
      { rootMargin: "0px 0px -4% 0px" },
    )
  : null;
function onRender() {
  if ($(".refund")) fillRefund();
  labelEffects();
  refresh();
  if (!hero) {
    const id = $(".study-top .demo")?.dataset.demo;
    const n = projects.findIndex((p) => p.id === id);
    if (n >= 0) $("#detail").className = "wrap tone" + n;
  }
  observer?.disconnect();
  if (observer && !still) {
    const blocks = document.querySelectorAll(
      "#work>.title,.project,.about-layout>*,#skills .title,.capability,.contact-layout>*,.study-block,.pager",
    );
    for (const el of blocks) {
      if (!el.classList.contains("reveal") && el.getBoundingClientRect().top > innerHeight * 0.96)
        el.classList.add("waiting");
      el.classList.add("reveal");
      if (el.classList.contains("waiting")) observer.observe(el);
    }
  }
}
document.addEventListener("contentready", onRender);
function resetCard() {
  previousCard?.classList.remove("tracking");
  previousCard = null;
}
document.addEventListener(
  "pointermove",
  (e) => {
    if (still || !precise.matches || e.pointerType === "touch") return;
    const card = e.target.closest(
      ".project,.capability,.portrait,.study-top .demo,.blueprint,.contributions li,#letter",
    );
    if (card !== previousCard) resetCard();
    if (!card) return;
    previousCard = card;
    const b = card.getBoundingClientRect(),
      x = (e.clientX - b.left) / b.width,
      y = (e.clientY - b.top) / b.height;
    card.style.setProperty("--mx", x * 100 + "%");
    card.style.setProperty("--my", y * 100 + "%");
    card.style.setProperty("--rx", (0.5 - y) * 4 + "deg");
    card.style.setProperty("--ry", (x - 0.5) * 5 + "deg");
    card.classList.add("tracking");
  },
  { passive: true },
);
document.addEventListener("pointerleave", resetCard);
addEventListener("blur", resetCard);
document.addEventListener("demochange", (e) => {
  const pane = e.target;
  if (pane.dataset.demo === "innoir" && $(".refund")) fillRefund();
  if (still) return;
  const target = pane.querySelector(".sum output,.answer,.tutor>b,.office small,.collection");
  if (target)
    target.animate(
      [
        { opacity: 0.5, transform: "translateY(4px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 240 },
    );
});
function fillRefund() {
  const amount = teePrice();
  $("#discount").textContent = money(amount.discount);
  $("#due").textContent = money(amount.net);
  $("#due").setAttribute("aria-live", "polite");
  $(".voucher").setAttribute("aria-pressed", state.product);
  $(".voucher").onclick = () => $('.study-top [data-act="product"]').click();
}

if (hero) {
  $("#dusk").onclick = () => {
    warm = !warm;
    preference("hue", warm ? "amber" : "night");
    labelEffects();
  };
  let notice;
  $("#copy-mail").onclick = async () => {
    const address = $(".email").textContent.trim();
    try {
      await navigator.clipboard.writeText(address);
      $(".copy-state").textContent = t("Copied", "Đã sao chép");
    } catch {
      const range = document.createRange();
      range.selectNodeContents($(".email"));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $(".copy-state").textContent = t("Select and copy", "Chọn và sao chép");
    }
    clearTimeout(notice);
    notice = setTimeout(() => ($(".copy-state").textContent = ""), 2100);
  };
}
// Share only the selected project preview across same-origin navigation.
function previewTransition(event, other) {
  if (!event.viewTransition) return;
  if (still) {
    event.viewTransition.skipTransition();
    return;
  }
  if (!other || location.protocol === "file:") return;
  const away = new URL(other.url),
    here = new URL(location.href);
  const from = here.searchParams.get("project"),
    to = away.searchParams.get("project");
  if (Boolean(from) === Boolean(to)) return;
  const demo = [...document.querySelectorAll(".demo")].find((el) => el.dataset.demo === (from || to));
  if (!demo) return;
  const rect = demo.getBoundingClientRect();
  if (rect.top > innerHeight || rect.bottom < 0) return;
  demo.style.viewTransitionName = "preview";
  const release = () => demo.style.removeProperty("view-transition-name");
  event.viewTransition.finished.then(release, release);
}
addEventListener("pageswap", (e) => previewTransition(e, e.activation?.entry));
addEventListener("pagereveal", (e) => previewTransition(e, window.navigation?.activation?.from));
// Canvas scenes use CSS pixels, draw only when visible, and cap the frame rate.
function scene(canvas, paint) {
  if (!canvas || !window.ResizeObserver || !window.IntersectionObserver) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let w = 0,
    h = 0,
    last = 0,
    tick = 0,
    time = 0,
    active = false;
  const mouse = { x: 0, y: 0, dx: 0, dy: 0 };
  const host = canvas.closest("section");
  host.addEventListener(
    "pointermove",
    (e) => {
      if (still || !precise.matches) return;
      const r = canvas.getBoundingClientRect();
      mouse.dx = (e.clientX - r.left) / r.width - 0.5;
      mouse.dy = (e.clientY - r.top) / r.height - 0.5;
    },
    { passive: true },
  );
  host.addEventListener("pointerleave", () => {
    mouse.dx = mouse.dy = 0;
  });
  function draw(now = performance.now()) {
    cancelAnimationFrame(tick);
    if (!active || document.hidden || !w || !h) return;
    if (still || now - last >= 32 || !last) {
      time += Math.min(0.065, (now - last) * 0.001);
      last = now;
      mouse.x = still ? 0 : mouse.x + (mouse.dx - mouse.x) * 0.075;
      mouse.y = still ? 0 : mouse.y + (mouse.dy - mouse.y) * 0.075;
      ctx.clearRect(0, 0, w, h);
      paint(ctx, w, h, time, mouse);
    }
    if (!still) tick = requestAnimationFrame(draw);
  }
  new ResizeObserver(([entry]) => {
    w = entry.contentRect.width;
    h = entry.contentRect.height;
    const d = Math.min(1.6, devicePixelRatio);
    canvas.width = w * d;
    canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    last = 0;
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    draw();
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => draw());
  scenes.push({ draw });
}
function lights(count) {
  return Array.from({ length: count }, () => [
    Math.random(),
    Math.random(),
    Math.random(),
    Math.random() * 6.28,
  ]);
}
const motes = lights(102),
  dust = lights(1150);
function river(c, w, h, time, m) {
  c.fillStyle = "#fff4b5";
  const mobile = innerWidth <= 760;
  for (const [i, [u, v, z, k]] of motes.entries()) {
    const x = (mobile ? u : 0.37 + 0.63 * u) * w + Math.sin(k + time * 0.5) * 12 + 32 * m.x * z;
    const water = i % 3 === 0;
    const y =
      (water ? 0.69 + v * 0.14 : 0.1 + v * 0.55) * h + Math.cos(k + time * 0.75) * 8 + 18 * m.y * z;
    const r = 0.5 + z * 1.35;
    c.globalAlpha = (0.48 + 0.4 * Math.sin(k + time * (0.8 + z))) * (water ? 0.58 : 0.92);
    if (water) c.fillRect(x, y, 5 + z * 16, 0.9);
    else {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha *= 0.14;
      c.beginPath();
      c.arc(x, y, r * 3, 0, Math.PI * 2);
      c.fill();
    }
  }
  const a = (time % 9) / 1.45;
  if (a < 1 && !still) {
    const x = w * (0.93 - a * 0.35),
      y = h * (0.08 + a * 0.3);
    const trail = c.createLinearGradient(x, y, x + 85, y - 40);
    trail.addColorStop(0, "#fffbd9");
    trail.addColorStop(1, "#fffbd900");
    c.globalAlpha = Math.sin(Math.PI * a);
    c.strokeStyle = trail;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + 85, y - 40);
    c.stroke();
  }
  c.globalAlpha = 1;
}
function spiral(c, w, h, time, m) {
  const wide = w > 900;
  const cx = (wide ? 0.265 : 0.48) * w + m.x * 48,
    cy = wide ? h * 0.69 + m.y * 32 : 300 + m.y * 24;
  const radius = Math.min(w * (wide ? 0.265 : 0.62), 465);
  c.save();
  c.translate(cx, cy);
  c.rotate(-0.27 + m.x * 0.2);
  c.scale(1, 0.39 + m.y * 0.18);
  const glow = c.createRadialGradient(0, 0, 0, 0, 0, radius);
  glow.addColorStop(0, "#edffb69c");
  glow.addColorStop(0.14, "#4ac79545");
  glow.addColorStop(0.55, "#327e9636");
  glow.addColorStop(1, "#215ea000");
  c.fillStyle = glow;
  c.fillRect(-radius, -radius, 2 * radius, 2 * radius);
  for (const [u, v, z, k] of dust) {
    const r = radius * u ** 0.7;
    const angle = k * 0.13 + Math.floor(v * 3) * 2.094 + u * 4.9 + time * (0.06 + 0.04 * (1 - u));
    const s = 0.6 + z * 1.65;
    c.globalAlpha = (1 - u * 0.7) * (0.6 + 0.4 * Math.cos(time + k));
    c.fillStyle = z > 0.72 ? "#e2ffa5" : "#99e9ff";
    c.fillRect(Math.cos(angle) * r, Math.sin(angle) * r + (v - 0.5) * 32, s, s * 2);
  }
  c.restore();
}
setMotion(still);
onRender();
greet();
if (hero) {
  scene($("#river"), river);
  scene($("#stars"), spiral);
}
