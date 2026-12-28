// Motion controls and the three-second welcome on new visits.
const doc = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const precise = matchMedia("(hover:hover) and (pointer:fine)");
function preference(key, value) {
  // Remember lighting across visits. Motion preferences are local to the tab.
  if (key === "hue") {
    try {
      if (value === undefined) {
        const saved = localStorage.getItem("thang-hue");
        if (saved) return saved;
      } else {
        localStorage.setItem("thang-hue", value);
      }
    } catch {}
  }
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
  doc.classList.toggle("sunset", warm);
  const mark = warm ? "assets/mark-sunset.svg" : "assets/mark.svg";
  const logo = $(".brand img");
  if (logo.getAttribute("src") !== mark) logo.src = mark;
  const favicon = $('link[rel="icon"]');
  if (favicon.getAttribute("href") !== mark + "?v=2") favicon.href = mark + "?v=2";
  if (!hero) return;
  hero.classList.toggle("warm", warm);
  $("#dusk").setAttribute("aria-pressed", warm);
  $("#light").setAttribute("aria-pressed", warm);
  $("#dusk span").textContent = warm
    ? t("Huế at dusk", "Hoàng hôn Huế")
    : t("Huế by night", "Huế về đêm");
  describe(
    $("#dusk"),
    warm
      ? t("Switch to moonlight", "Chuyển sang đêm trăng")
      : t("Switch to sunset", "Chuyển sang hoàng hôn"),
  );
  describe($("#light"), $("#dusk").title);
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
const introDuration = 3000;
let animation, expiry, autoDismiss;
const sky = $(".sky");
const narrowSky = matchMedia("(max-width: 760px)");

// Pan the live hero itself. Its layout box stays put, even during the camera move.
function frameOpening(p) {
  const step = (from, to) => {
    const n = Math.min(1, Math.max(0, (p - from) / (to - from)));
    return n * n * (3 - 2 * n);
  };
  const h = opening.clientHeight;
  const top = hero.getBoundingClientRect().top + sky.offsetTop;
  const height = sky.offsetHeight;
  const narrow = narrowSky.matches;
  // Deep links can open below the portrait. Avoid panning across the whole document.
  const offscreen = top + height < h * 0.35;
  const travel = offscreen ? 1 : 1 - step(0.46, narrow ? 0.91 : 0.98);
  const focus = 1 - step(0, 0.52);
  const scale = 1 + travel * ((narrow ? 0.48 : 0.2) + focus * 0.12);
  const targetY = narrow
    ? h * (0.52 + focus * 0.07)
    : Math.min(h * (0.375 + focus * 0.06), height * 0.395 * scale);
  const dy = (targetY - top - 0.395 * height) * travel;
  const light = step(0.23, 0.67);
  const reveal = step(0.72, 0.99);
  sky.style.transform = `translate3d(0, ${dy}px, 0) scale(${scale})`;
  sky.style.setProperty("--dusk", warm ? light : 1 - light);
  sky.style.setProperty("--twilight", 4 * light * (1 - light));
  sky.style.opacity = offscreen ? 1 - reveal : 1;
  doc.style.setProperty("--reveal", reveal);
}
function finishOpening() {
  if (!opening) return;
  const replay = opening.replay;
  cancelAnimationFrame(animation);
  clearTimeout(expiry);
  autoDismiss.abort();
  doc.classList.remove("in-film");
  doc.style.removeProperty("--reveal");
  sky.style.removeProperty("transform");
  sky.style.removeProperty("--dusk");
  sky.style.removeProperty("--twilight");
  sky.style.removeProperty("opacity");
  opening.remove();
  opening = null;
  for (const el of document.querySelectorAll("body>header,body>main,body>footer,body>a"))
    el.inert = false;
  if (replay) $("#replay").focus({ preventScroll: true });
  document.dispatchEvent(new Event("introend"));
}
function greet(replay = false) {
  if (!hero || !sky || still || opening) return;
  const url = new URL(location.href);
  const requested = url.searchParams.get("intro") === "1";
  const navigation = performance.getEntriesByType("navigation")[0];
  const internal = document.referrer && new URL(document.referrer).origin === location.origin;
  if (
    !replay &&
    !requested &&
    (navigation?.type === "back_forward" ||
      (internal && location.hash && navigation?.type !== "reload"))
  )
    return;
  if (requested) {
    url.searchParams.delete("intro");
    history.replaceState(history.state, "", url);
  }
  opening = document.createElement("div");
  opening.replay = replay;
  opening.className = "overture";
  opening.setAttribute("role", "dialog");
  opening.setAttribute("aria-label", t("Huế in three seconds", "Huế trong ba giây"));
  opening.innerHTML = `<div class="film-credit">
  <strong>Huế</strong><span>Phạm Nhật Thắng</span></div>
  <button type="button">${t("Skip intro", "Bỏ qua intro")} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5l10 7-10 7ZM19 5v14"/></svg></button><i></i>`;
  opening.style.setProperty("--duration", introDuration + "ms");
  opening.classList.add("paused");
  document.body.append(opening);
  doc.classList.add("in-film");
  frameOpening(0);
  for (const el of document.querySelectorAll("body>header,body>main,body>footer,body>a"))
    el.inert = true;
  const skip = opening.querySelector("button");
  skip.onclick = finishOpening;
  if (replay) skip.focus({ preventScroll: true });
  autoDismiss = new AbortController();
  const opts = { signal: autoDismiss.signal };
  const blockScroll = (event) => event.preventDefault();
  for (const name of ["wheel", "touchmove"])
    opening.addEventListener(name, blockScroll, { ...opts, passive: false });
  addEventListener("pagehide", finishOpening, opts);
  addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        skip.focus({ preventScroll: true });
      } else if (["Escape", "Enter", " ", "ArrowDown", "PageDown", "End"].includes(e.key)) {
        e.preventDefault();
        finishOpening();
      }
    },
    { signal: autoDismiss.signal },
  );
  let started = 0,
    elapsed = 0;
  function draw(now) {
    const p = (elapsed + Math.max(0, now - started)) / introDuration;
    if (!opening || p >= 1) {
      finishOpening();
      return;
    }
    frameOpening(p);
    animation = requestAnimationFrame(draw);
  }
  // A link may open in a background tab. Count only time the visitor can see.
  function synchronize() {
    cancelAnimationFrame(animation);
    clearTimeout(expiry);
    if (started) elapsed += performance.now() - started;
    started = 0;
    opening.classList.add("paused");
    if (document.hidden) return;
    animation = requestAnimationFrame(() => {
      started = performance.now();
      opening.classList.remove("paused");
      expiry = setTimeout(finishOpening, Math.max(0, introDuration - elapsed));
      draw(started);
    });
  }
  document.addEventListener("visibilitychange", synchronize, opts);
  synchronize();
}
if (hero) $("#replay").onclick = () => greet(true);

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
      "#work>.vista,.project,#skills .title,.capability,.contact-layout>*,.study-block,.pager",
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
      ".project,.capability,.study-top .demo,.blueprint,.contributions li,#letter",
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
  $("#light").onclick = $("#dusk").onclick = () => {
    warm = !warm;
    preference("hue", warm ? "amber" : "night");
    labelEffects();
    document.dispatchEvent(new Event("lightchange"));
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
// Align the moving lights with the 1600 × 820 landscape even when CSS crops it.
function mountRiver() {
  const canvas = $("#river");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let w,
    h,
    scale,
    left,
    top,
    last = 0,
    tick = 0,
    time = 0,
    active = false;
  const mouse = { x: 0, y: 0, dx: 0, dy: 0 };
  hero.addEventListener(
    "pointermove",
    (e) => {
      if (still || !precise.matches) return;
      const r = canvas.getBoundingClientRect();
      mouse.dx = (e.clientX - r.left) / r.width - 0.5;
      mouse.dy = (e.clientY - r.top) / r.height - 0.5;
    },
    { passive: true },
  );
  hero.addEventListener("pointerleave", () => {
    mouse.dx = mouse.dy = 0;
  });
  function draw(now = performance.now()) {
    cancelAnimationFrame(tick);
    if (!active || document.hidden || !w || !h) return;
    if (still || now - last >= 31 || !last) {
      if (!still && last) time += Math.min(0.08, (now - last) / 1000);
      last = now;
      mouse.x = still ? 0 : mouse.x + (mouse.dx - mouse.x) * 0.1;
      mouse.y = still ? 0 : mouse.y + (mouse.dy - mouse.y) * 0.1;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(left, top);
      ctx.scale(scale, scale);
      Hue.riverLights(ctx, time, mouse, !still, w);
      ctx.restore();
    }
    if (!still) tick = requestAnimationFrame(draw);
  }
  new ResizeObserver(([entry]) => {
    w = entry.contentRect.width;
    h = entry.contentRect.height;
    scale = Math.max(w / 1600, h / 820);
    const style = getComputedStyle(canvas.parentElement);
    left = ((w - 1600 * scale) * parseFloat(style.backgroundPositionX)) / 100;
    top = ((h - 820 * scale) * parseFloat(style.backgroundPositionY)) / 100;
    const d = Math.min(1.6, devicePixelRatio);
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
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
// Keep the panorama in document space, independent of the viewport's pixel height.
function mountPainting() {
  const canvas = $("#panorama");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let mix = Number(warm);
  let w = 0,
    h = 0,
    edge,
    stops = [],
    last = 0,
    time = 0,
    frameId = 0,
    timer = 0;
  function measure() {
    const view = canvas.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio, 1.35, 1900 / Math.max(view.width, 1));
    w = view.width;
    h = view.height;
    if (!w || !h) return;
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const first = hero.getBoundingClientRect();
    edge = first.bottom + scrollY - Math.min(155, first.height * 0.165);
    // The river spans the whole portfolio. No scene depends on an individual project.
    const landscape = (selector, name) => {
      const r = $(selector).getBoundingClientRect();
      return {
        view: name,
        x: r.left + r.width / 2,
        y: r.top + scrollY + r.height * 0.58,
        width: r.width,
      };
    };
    const gallery = $("#projects").getBoundingClientRect();
    const start = gallery.top + scrollY;
    const gutter = gallery.left;
    const narrow = w <= 760;
    const bridgeWidth = Math.min(gallery.width * 0.48, 530);
    const lateral = Math.min(410, Math.max(185, gutter * 1.62));
    const inset = Math.max(gutter * 0.5, Math.min(62, w * 0.095));
    const bends = ["lotus", "mountains", "boats", "covered", "incense"].map((view, i) => ({
      view,
      x: i % 2 ? w - inset : inset,
      y: start + gallery.height * (0.14 + 0.2 * i),
      width: lateral,
      background: true,
    }));
    stops = [
      landscape("#skills .scenery", "gate"),
      {
        view: "bridge",
        x: w - gutter - bridgeWidth * 0.46,
        y: start - bridgeWidth * 0.14 - (narrow ? 20 : 10),
        width: bridgeWidth,
      },
      ...bends,
      landscape("#contact .scenery", "river"),
    ];
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (!frameId && !document.hidden) frameId = requestAnimationFrame(paint);
  }
  function paint(now) {
    frameId = 0;
    if (!stops.length || document.hidden) return;
    const y = scrollY;
    const dt = Math.min(0.09, (now - last) / 1000);
    if (!still) time += dt;
    if (still || !last) mix = Number(warm);
    else mix += Math.max(-dt, Math.min(dt, Number(warm) - mix));
    last = now;
    ctx.clearRect(0, 0, w, h);
    if (y + h <= edge) return;
    Hue.painting(ctx, w, h, time, y, stops, !still, mix * mix * (3 - 2 * mix));
    if (y < edge + 145) {
      const fade = ctx.createLinearGradient(0, edge - y, 0, edge - y + 145);
      fade.addColorStop(0, "transparent");
      fade.addColorStop(1, "#000");
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    }
    if (!still && !opening) timer = setTimeout(schedule, mix !== Number(warm) ? 16 : 58);
  }
  const observer = new ResizeObserver(measure);
  for (const el of [canvas, hero, $("#skills"), $("#projects"), $("#contact")])
    observer.observe(el);
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", measure);
  addEventListener("pageshow", measure);
  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("contentready", measure);
  document.addEventListener("introend", schedule);
  document.addEventListener("lightchange", schedule);
  scenes.push({ draw: schedule });
  measure();
}
setMotion(still);
onRender();
greet();
doc.classList.remove("preparing");
if (hero) {
  mountRiver();
  mountPainting();
}
