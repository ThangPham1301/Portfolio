// All coordinates are measured in the 260 × 310 suspension viewBox.
(() => {
  const hanger = document.querySelector(".hanger");
  const find = (selector) => hanger.querySelector(selector);
  const pendant = find(".pendant"),
    rope = hanger.querySelectorAll(".braid"),
    knot = find(".silk-knot"),
    tassel = find(".tassel");
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));
  const { sin, cos, abs, atan2, hypot } = Math;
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
  const rest = 62;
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
    const bend = clamp(-omega * 1.25, -5, 5) + Math.max(0, -stretch) * 0.75;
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
    // Gravity acts on the suspension. Spring tension absorbs the vertical pull.
    if (!drag) {
      omega += (-38 * sin(angle) - 2.6 * omega) * dt;
      angle += omega * dt;
      radial += (-146 * stretch - 10 * radial + omega * omega * 2.5) * dt;
      stretch += radial * dt;
      if (abs(angle) > 0.95) {
        angle = Math.sign(angle) * 0.95;
        omega *= -0.24;
      }
    }
    const target = clamp(-angle * 0.31 + omega * 0.025, -0.32, 0.32);
    spin += (76 * (target - tilt) - 6 * spin) * dt;
    tilt += spin * dt;
    tailSpeed += (-160 * tail - 6 * tailSpeed + spin * 19 + omega * 11) * dt;
    tail = clamp(tail + tailSpeed * dt, -0.71, 0.71);
  }
  function tick(now) {
    frame = 0;
    let dt = clamp((now - previous) / 1000, 0, 0.05);
    previous = now;
    if (drag && now - drag.time > 65) omega = radial = 0;
    if (!still) {
      while (dt > 0) {
        const h = Math.min(1 / 120, dt);
        advance(h);
        dt -= h;
      }
    }
    draw();
    if (
      !drag &&
      (still ||
        abs(angle) +
          abs(omega) +
          abs(stretch) * 0.1 +
          abs(radial) * 0.01 +
          abs(tilt) +
          abs(tail) +
          abs(tailSpeed) <
          0.005)
    ) {
      stop();
      return;
    }
    if (!still) frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (frame) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function nudge(direction) {
    if (still || drag) return;
    omega = clamp(omega + direction * 2.7, -4.1, 4.1);
    wake();
  }
  hanger.addEventListener("pointerdown", (e) => {
    if (drag || !e.isPrimary || e.button !== 0) return;
    hanger.setPointerCapture(e.pointerId);
    const b = hanger.getBoundingClientRect();
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      scale: 260 / b.width,
      dx: sin(angle) * (rest + stretch),
      dy: cos(angle) * (rest + stretch),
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
    const next = clamp(atan2(X, Y), -0.92, 0.92);
    const pull = clamp((hypot(X, Y) - rest) * 0.55, -23, 22);
    const dt = clamp((e.timeStamp - drag.time) / 1000, 0.008, 0.09);
    omega = clamp((next - angle) / dt, -4, 4);
    radial = clamp((pull - stretch) / dt, -100, 100);
    drag.time = e.timeStamp;
    angle = next;
    stretch = pull;
    if (still) tilt = -angle * 0.22;
    draw();
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const tapped = !drag.moved && e.type === "pointerup";
    if (e.timeStamp - drag.time > 65 || e.type !== "pointerup") omega = radial = 0;
    const direction =
      e.clientX < hanger.getBoundingClientRect().left + hanger.clientWidth / 2 ? -1 : 1;
    drag = null;
    hanger.classList.remove("held");
    if (still) stop();
    else if (tapped) nudge(direction);
    else wake();
  }
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
    hanger.addEventListener(name, release);
  hanger.addEventListener("click", (e) => {
    if (e.detail === 0) nudge(1);
  });
  hanger.addEventListener("keydown", (e) => {
    if (e.key === "Escape") pause();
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
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  window.addEventListener("blur", pause);
  new MutationObserver(() => {
    if (still) pause();
  }).observe(doc, { attributes: true, attributeFilter: ["class"] });
  draw();
  function arrive() {
    if (!still && !location.hash && !scrollY && !drag) {
      omega = -0.72;
      wake();
    }
  }
  if (document.querySelector(".overture"))
    document.addEventListener("introend", arrive, { once: true });
  else arrive();
})();
