// Automatic animation and the three-second welcome on new visits.
const doc = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const precise = matchMedia("(hover:hover) and (pointer:fine)");
function lightingPreference(value) {
  try {
    if (value === undefined) return localStorage.getItem("thang-hue") || sessionStorage.getItem("hue");
    localStorage.setItem("thang-hue", value);
  } catch {
    try {
      if (value === undefined) return sessionStorage.getItem("hue");
      sessionStorage.setItem("hue", value);
    } catch {}
  }
}
const hero = $(".hero");
let still = reduce.matches,
  warm = lightingPreference() === "amber";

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
  describe($("#copy-mail"), t("Copy email address", "Sao chép địa chỉ email"));
  doc.classList.toggle("sunset", warm);
  const mark = warm ? "assets/mark-sunset.svg" : "assets/mark.svg";
  const logo = $(".brand img");
  if (logo.getAttribute("src") !== mark) logo.src = mark;
  const favicon = $('link[rel="icon"]');
  if (favicon.getAttribute("href") !== mark + "?v=2") favicon.href = mark + "?v=2";
  const switchLabel = warm
    ? t("Switch to moonlight", "Chuyển sang đêm trăng")
    : t("Switch to sunset", "Chuyển sang hoàng hôn");
  $("#light").setAttribute("aria-pressed", warm);
  describe($("#light"), switchLabel);
  if (!hero) return;
  hero.classList.toggle("warm", warm);
  $("#dusk").setAttribute("aria-pressed", warm);
  $("#dusk span").textContent = warm
    ? t("Huế at dusk", "Hoàng hôn Huế")
    : t("Huế by night", "Huế về đêm");
  describe($("#dusk"), switchLabel);
}
function setMotion(disabled) {
  still = disabled;
  doc.classList.toggle("still", still);
  if (still) {
    finishOpening();
    resetCard();
    document.querySelectorAll(".waiting").forEach((el) => el.classList.remove("waiting"));
  }
  labelEffects();
  for (const scene of scenes) scene.draw();
}
reduce.addEventListener("change", () => setMotion(reduce.matches));
const introDuration = 3000;
let animation, autoDismiss;
const sky = $(".sky");
const narrowSky = matchMedia("(max-width: 760px)");

// Measure only on layout changes. The compositor moves the same landscape
// throughout the opening and lands on the untransformed hero.
function positionOpening() {
  if (!opening) return;
  const h = opening.clientHeight;
  const top = hero.getBoundingClientRect().top + sky.offsetTop;
  const height = sky.offsetHeight;
  const narrow = narrowSky.matches;
  const offscreen = top + height < h * 0.35;
  // The wrapper never moves. Measuring the animated image itself would
  // feed the current transform back into the path after a resize.
  const origin = opening.querySelector(".mark-origin").getBoundingClientRect();
  const dest = $(".brand img").getBoundingClientRect();
  const dx = dest.left + dest.width / 2 - origin.left - origin.width / 2;
  const dy = dest.top + dest.height / 2 - origin.top - origin.height / 2;
  opening.style.setProperty("--dock", `translate3d(${dx}px, ${dy}px, 0) scale(${dest.width / origin.width})`);
  const view = (focus) => {
    const scale = (narrow ? 1.48 : 1.2) + focus * 0.12;
    const y = narrow
      ? h * (0.52 + focus * 0.07)
      : Math.min(h * (0.375 + focus * 0.06), height * 0.395 * scale);
    return "translate3d(0," + (y - top - height * 0.395) + "px,0) scale(" + scale + ")";
  };
  sky.style.setProperty("--first-view", view(1));
  sky.style.setProperty("--middle-view", view(0));
  sky.classList.toggle("away", offscreen);
}

// Wait for actual paint, not just DOM readiness. Limit the wait for slow
// assets and browsers without paint timing, and cancel if the user skips.
async function prepareOpening(signal) {
  const landscape = new Image();
  landscape.src = "assets/hue.svg";
  const portrait = $(".portrait img");
  const assets = Promise.allSettled([
    landscape.decode?.(),
    portrait?.decode?.(),
    opening.querySelector(".film-mark img").decode?.(),
    document.fonts?.load('italic 500 72px "Lora Variable"', "Phạm Nhật Thắng"),
    document.fonts?.load('750 14px "Manrope Variable"', "Full-stack Developer"),
  ]);
  let observer, timer;
  const paint = new Promise((resolve) => {
    if (window.PerformanceObserver?.supportedEntryTypes?.includes("paint")) {
      observer = new PerformanceObserver(resolve);
      observer.observe({ type: "paint", buffered: true });
    } else {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    }
  });
  const deadline = new Promise((resolve) => {
    timer = setTimeout(resolve, 1600);
    signal.addEventListener("abort", resolve, { once: true });
  });
  await Promise.race([Promise.all([assets, paint]), deadline]);
  clearTimeout(timer);
  observer?.disconnect();
}
function finishOpening() {
  if (!opening) return;
  cancelAnimationFrame(animation);
  autoDismiss.abort();
  doc.classList.remove("in-film", "playing-film");
  doc.style.removeProperty("--duration");
  sky.style.removeProperty("--first-view");
  sky.style.removeProperty("--middle-view");
  sky.classList.remove("away");
  opening.remove();
  opening = null;
  for (const el of document.querySelectorAll("body>header,body>main,body>a"))
    el.inert = false;
  document.dispatchEvent(new Event("introend"));
}
function greet() {
  if (!hero || !sky || still || opening) return;
  const url = new URL(location.href);
  const requested = url.searchParams.get("intro") === "1";
  const navigation = performance.getEntriesByType("navigation")[0];
  const internal = document.referrer && new URL(document.referrer).origin === location.origin;
  if (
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
  opening.className = "overture";
  opening.setAttribute("aria-hidden", "true");
  opening.append($("#opening-title").content.cloneNode(true));
  opening.querySelector(".film-mark").prepend($(".brand img").cloneNode(false));
  doc.style.setProperty("--duration", introDuration + "ms");
  opening.classList.add("paused");
  document.body.append(opening);
  doc.classList.add("in-film", "has-film");
  positionOpening();
  for (const el of document.querySelectorAll("body>header,body>main,body>a"))
    el.inert = true;
  autoDismiss = new AbortController();
  const opts = { signal: autoDismiss.signal };
  const blockScroll = (event) => event.preventDefault();
  for (const name of ["wheel", "touchmove"])
    opening.addEventListener(name, blockScroll, { ...opts, passive: false });
  addEventListener("pagehide", finishOpening, opts);
  addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Tab") finishOpening();
      else if (["Escape", "Enter", " ", "ArrowDown", "PageDown", "End"].includes(e.key)) {
        e.preventDefault();
        finishOpening();
      }
    },
    { signal: autoDismiss.signal },
  );
  const bounds = new ResizeObserver(positionOpening);
  for (const el of [opening, sky, hero, $(".bar"), $(".film-credit")]) bounds.observe(el);
  opts.signal.addEventListener("abort", () => bounds.disconnect(), { once: true });
  addEventListener("scroll", positionOpening, { ...opts, passive: true });

  // Use the browser's animation clock for completion. A timer started before
  // the first composited frame could cut the final dissolve short.
  const film = opening.getAnimations?.().find((a) => a.animationName === "film");
  if (!film?.finished) {
    finishOpening();
    return;
  }
  film.finished.then(finishOpening, finishOpening);
  let ready = false;
  function synchronize() {
    cancelAnimationFrame(animation);
    doc.classList.remove("playing-film");
    opening.classList.add("paused");
    if (!ready || document.hidden) return;
    // Let a busy renderer settle before releasing all layers together.
    let previous = performance.now();
    const deadline = previous + 180;
    function start() {
      if (opts.signal.aborted || document.hidden) return;
      const now = performance.now();
      if (now - previous > 35 && now < deadline) {
        previous = now;
        animation = requestAnimationFrame(start);
        return;
      }
      doc.classList.add("playing-film");
      opening.classList.remove("paused");
    }
    animation = requestAnimationFrame(start);
  }
  document.addEventListener("visibilitychange", synchronize, opts);
  prepareOpening(opts.signal).finally(() => {
    if (opts.signal.aborted) return;
    positionOpening();
    ready = true;
    animation = requestAnimationFrame(synchronize);
  });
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
  observer?.disconnect();
  if (observer && !still) {
    const blocks = document.querySelectorAll(
      "#work>.vista,.project,#skills .title,.capability,.work-habits > section,.contact-layout>*,.study-block,.pager",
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

function toggleLighting() {
  warm = !warm;
  lightingPreference(warm ? "amber" : "night");
  labelEffects();
  document.dispatchEvent(new Event("lightchange"));
}
$("#light").onclick = toggleLighting;
addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  warm = lightingPreference() === "amber";
  labelEffects();
  document.dispatchEvent(new Event("lightchange"));
});
if (hero) {
  $("#dusk").onclick = toggleLighting;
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
// Both stretches of the river sample the same current. Integrate in seconds,
// so a wheel step carries the water the same distance at any refresh rate.
const current = {
  speed: 0,
  distance: 0,
  last: 0,
  top: 0,
  rings: [],
  update(now) {
    if (this.last === now) return this;
    const dt = Math.max(0, (now - this.last) / 1000);
    const dy = scrollY - this.top;
    if (!this.last || still || opening || document.hidden) {
      this.speed = 0;
      this.rings.length = 0;
    } else {
      const decay = Math.exp(-dt / 0.19);
      this.distance += this.speed * 66 * (1 - decay);
      this.speed = Math.max(-1, Math.min(1, this.speed * decay + dy / 320));
      if (Math.abs(this.speed) < 0.001) this.speed = 0;
      while (this.rings.length && now - this.rings[0].start > 1100) this.rings.shift();
    }
    this.top = scrollY;
    this.last = now;
    return this;
  },
  ripple(x, y, inHero) {
    if (still || opening || !precise.matches) return;
    const now = performance.now();
    const last = this.rings.at(-1);
    if (last && (now - last.start < 130 || Math.hypot(x - last.x, y - last.y) < 24)) return;
    if (this.rings.length >= 6) this.rings.shift();
    this.rings.push({ x, y, start: now, inHero });
  },
};
document.addEventListener("visibilitychange", () => {
  current.last = 0;
  current.rings.length = 0;
});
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
      const y = (e.clientY - r.top - top) / scale;
      if (y > 552 && y < 770 && !e.target.closest("a, button, .facts"))
        current.ripple((e.clientX - r.left - left) / scale, y, true);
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
      Hue.riverLights(ctx, time, mouse, !still, w, current.update(now), Number(warm));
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
  // Keep a small painted margin. Fast displays can move the existing canvas
  // with the document between draws instead of rebuilding the whole scene.
  const margin = 48;
  canvas.style.top = -margin + "px";
  canvas.style.height = `calc(100% + ${2 * margin}px)`;
  let paintedAt = NaN;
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
    if (!view.width || !view.height) return;
    const budget = view.width <= 760 ? 900000 : 1750000;
    const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(budget / (view.width * view.height)));
    w = view.width;
    h = view.height;
    const width = Math.round(w * scale), height = Math.round(h * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(width / w, 0, 0, height / h, 0, 0);
    paintedAt = NaN;
    if (hero) measureGallery();
    else measureStudy();
    schedule();
  }
  function measureStudy() {
    edge = -Infinity;
    // Layout offsets stay stable while section headings animate into view.
    stops = Array.from(document.querySelectorAll("#detail .case-view"), (el) => {
      const view = el.dataset.view;
      let y = el.offsetHeight * (view === "lotus" ? 0.5 : 0.66);
      for (let node = el; node; node = node.offsetParent) y += node.offsetTop;
      const r = el.getBoundingClientRect();
      return { view, x: r.left + r.width / 2, y, width: r.width };
    });
  }
  function measureGallery() {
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
  }
  function schedule() {
    clearTimeout(timer);
    if (!frameId && !document.hidden) frameId = requestAnimationFrame(paint);
  }
  function paint(now) {
    frameId = 0;
    if (!stops.length || document.hidden) return;
    const y = scrollY - margin;
    const flow = current.update(now);
    if (!still && now - last < 12 && Math.abs(paintedAt - y) < margin) {
      canvas.style.transform = `translateY(${paintedAt - y}px)`;
      schedule();
      return;
    }
    canvas.style.transform = "";
    paintedAt = y;
    const dt = Math.min(0.09, (now - last) / 1000);
    if (!still) time += dt;
    if (still || !last) mix = Number(warm);
    else mix += Math.max(-dt, Math.min(dt, Number(warm) - mix));
    last = now;
    ctx.clearRect(0, 0, w, h);
    if (y + h <= edge) return;
    Hue.painting(ctx, w, h, time, y, stops, !still, mix * mix * (3 - 2 * mix), flow);
    if (y < edge + 145) {
      const fade = ctx.createLinearGradient(0, edge - y, 0, edge - y + 145);
      fade.addColorStop(0, "transparent");
      fade.addColorStop(1, "#000");
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    }
    if (!still && !opening) {
      if (Math.abs(flow.speed) > 0.08 || flow.rings.length) schedule();
      else timer = setTimeout(schedule, mix !== Number(warm) || flow.speed ? 24 : 54);
    }
  }
  addEventListener("pointermove", (event) => {
    if (still || opening || event.pointerType !== "mouse" || event.pageY < edge) return;
    if (event.target.closest("header, a, button, .project, .work-habits, .contact-layout, .hero, .demo, .blueprint, .contributions, .decision-copy")) return;
    current.ripple(event.clientX, event.pageY, false);
  }, { passive: true });
  const observer = new ResizeObserver(measure);
  observer.observe(canvas);
  for (const el of document.querySelectorAll(".hero, #skills, #projects, #contact, #detail"))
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
if (hero) mountRiver();
if (hero || $(".study-top")) mountPainting();
