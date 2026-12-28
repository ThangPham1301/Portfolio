// Coordinates use the 260 × 332 suspension viewBox. Angles are in radians.
(() => {
  const hanger = document.querySelector(".hanger");
  const find = (selector) => hanger.querySelector(selector);
  const pendant = find(".pendant"),
    rope = hanger.querySelectorAll(".braid"),
    knot = find(".silk-knot"),
    tassel = find(".tassel");
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));
  const { sin, cos, abs, atan2, hypot, exp, tanh } = Math;
  let angle = 0,
    omega = 0,
    stretch = 0,
    radial = 0,
    tilt = 0,
    spin = 0,
    tail = 0,
    tailSpeed = 0;
  let drag = null,
    frame = 0,
    previous = 0;
  const rest = 84;
  let phase = 0,
    visible = true,
    stopped = false;
  function label() {
    const title = t("Drag or tap to swing the portrait", "Kéo thả hoặc chạm để ảnh đung đưa");
    hanger.title = title;
    hanger.setAttribute("aria-label", title);
  }
  label();
  document.addEventListener("contentready", label);
  function draw() {
    const length = rest + stretch;
    const dx = sin(angle) * length,
      dy = cos(angle) * length;
    const bend = clamp(-omega * 1.4, -5, 5) + Math.max(0, -stretch) * 0.65;
    const endX = 130 + dx,
      endY = 2 + dy;
    for (const path of rope)
      path.setAttribute("d", `M130 1 Q${130 + dx / 2 + bend} ${2 + dy / 2} ${endX} ${endY}`);
    knot.setAttribute(
      "transform",
      `translate(${130 + dx * 0.5 + bend * 0.5} ${2 + dy * 0.5}) rotate(${-angle * 57.296}) scale(${Math.min(0.94, length / 60)})`,
    );
    pendant.style.transform = `translate(${(dx / 260) * 100}%,${(endY / 265) * 100}%) rotate(${tilt}rad)`;
    tassel.setAttribute("transform", `rotate(${tail * 57.296} 130 234)`);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    angle = omega = stretch = radial = tilt = spin = tail = tailSpeed = 0;
    draw();
  }
  function advance(dt) {
    // A slow, slightly varying breeze drives the same pendulum as the hand.
    phase += dt;
    if (!drag) {
      const breeze = 0.051 * sin(1.33 * phase) + 0.009 * sin(2.14 * phase);
      const tension = Math.max(0, abs(angle) - 0.72);
      const gravity = (15.5 * sin(breeze - angle) * rest) / (rest + stretch);
      omega +=
        (gravity -
          (1.72 + (2 * radial) / (rest + stretch)) * omega -
          Math.sign(angle) * 110 * tension * tension) *
        dt;
      angle += omega * dt;
      radial += (-119 * stretch - 14 * radial + omega * omega * 5) * dt;
      stretch += radial * dt;
    }
    // Frame and silk fringe trail the cord with different inertia.
    const target = -angle * 0.225 + omega * 0.012;
    spin += (98 * (target - tilt) - 12 * spin) * dt;
    tilt += spin * dt;
    tailSpeed += (148 * (-tilt - tail) - 7 * tailSpeed + spin * 16 + omega * 13) * dt;
    tail += tailSpeed * dt;
  }
  function tick(now) {
    frame = 0;
    if (!active()) return;
    let dt = clamp((now - previous) / 1000, 0, 0.05);
    previous = now;
    if (drag && now - drag.time > 140) omega = radial = 0;
    while (dt > 0) {
      const h = Math.min(1 / 120, dt);
      advance(h);
      dt -= h;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }
  function active() {
    return !still && !stopped && !document.hidden && !opening && (visible || drag);
  }
  function wake() {
    if (frame || !active()) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function nudge(direction) {
    if (still || drag) return;
    stopped = false;
    omega = clamp(omega + direction * 1.48, -2.7, 2.7);
    wake();
  }
  hanger.addEventListener("pointerdown", (e) => {
    if (drag || !e.isPrimary || e.button !== 0) return;
    hanger.setPointerCapture(e.pointerId);
    stopped = false;
    const b = hanger.getBoundingClientRect();
    const scale = 260 / b.width;
    const grip = clamp((e.clientY - b.top) * scale - (rest + stretch) * cos(angle), 0, 235);
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      scale,
      lever: grip * 0.225,
      initialStretch: stretch,
      dx: sin(angle) * (rest + stretch + grip * 0.225),
      dy: cos(angle) * (rest + stretch + grip * 0.225),
      time: e.timeStamp,
      moved: false,
    };
    hanger.classList.add("held");
    omega = radial = 0;
    wake();
  });
  hanger.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const x = e.clientX - drag.x,
      y = e.clientY - drag.y;
    if (hypot(x, y) > 3) drag.moved = true;
    if (!drag.moved) return;
    const X = drag.dx + x * drag.scale,
      Y = Math.max(20, drag.dy + y * drag.scale);
    // Yield near the limits instead of bouncing off a fixed angle.
    const a = atan2(X, Y);
    const next = abs(a) <= 0.52 ? a : Math.sign(a) * (0.52 + 0.34 * tanh((abs(a) - 0.52) / 0.34));
    // Keep the current extension when the frame is caught mid-swing.
    const delta = hypot(X, Y) - rest - drag.lever - drag.initialStretch;
    const room = Math.max(1, 19 - Math.sign(delta) * drag.initialStretch);
    const pull = drag.initialStretch + room * tanh((delta * 0.48) / room);
    // Low-pass the throw velocity across multiple pointer samples.
    const dt = clamp((e.timeStamp - drag.time) / 1000, 0.001, 0.12);
    const weight = 1 - exp(-dt / 0.048);
    omega = clamp(omega + weight * ((next - angle) / dt - omega), -3.3, 3.3);
    radial = clamp(radial + weight * ((pull - stretch) / dt - radial), -85, 85);
    drag.time = e.timeStamp;
    angle = next;
    stretch = pull;
    if (still) {
      tilt = -angle * 0.225;
      draw();
    }
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const tapped = !drag.moved && e.type === "pointerup";
    const carry = e.type === "pointerup" ? exp(-Math.max(0, e.timeStamp - drag.time - 30) / 50) : 0;
    omega *= carry * 0.85;
    radial *= carry;
    drag = null;
    hanger.classList.remove("held");
    if (still) stop();
    else if (tapped) {
      const b = hanger.getBoundingClientRect();
      nudge(e.clientX < b.left + b.width / 2 ? -1 : 1);
    } else wake();
  }
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
    hanger.addEventListener(name, release);
  hanger.addEventListener("click", (e) => {
    if (e.detail === 0) nudge(1);
  });
  hanger.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      stopped = true;
      pause();
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      nudge(e.key === "ArrowLeft" ? -1 : 1);
    }
  });
  function pause() {
    if (drag) {
      const id = drag.id;
      drag = null;
      hanger.classList.remove("held");
      if (hanger.hasPointerCapture(id)) hanger.releasePointerCapture(id);
    }
    stop();
  }
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : wake()));
  window.addEventListener("blur", () => {
    if (drag) {
      pause();
      wake();
    }
  });
  if (window.IntersectionObserver) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    }).observe(hanger);
  }
  let wasStill = still;
  new MutationObserver(() => {
    if (wasStill === still) return;
    wasStill = still;
    stopped = false;
    if (still) pause();
    else wake();
  }).observe(doc, { attributes: true, attributeFilter: ["class"] });
  draw();
  document.addEventListener("introend", wake);
  wake();
})();
