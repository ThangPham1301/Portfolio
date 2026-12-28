// Original procedural scenery. Each composition uses its own camera and a shared palette.
const Hue = (() => {
  const tau = 2 * Math.PI,
    { sin, cos } = Math;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (v) => 1 - (1 - clamp(v)) ** 3;
  let seed = 1301;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const specks = Array.from({ length: 360 }, () => [random(), random(), random(), random() * tau]);
  const blue = ["#397676", "#20575d", "#113443", "#081e2d"];
  const plum = ["#876081", "#58456c", "#333256", "#151c37"];
  let c;
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function dot(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
  }
  function glow(x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + "00");
    rect(x - r, y - r, 2 * r, 2 * r, g);
  }
  function grad(y, h, ...colors) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
    return g;
  }
  const shapes = new Map();
  function path(d, fill, stroke, lineWidth = 1) {
    let p = shapes.get(d);
    if (!p) {
      p = new Path2D(d);
      shapes.set(d, p);
    }
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.lineWidth = lineWidth;
      c.strokeStyle = stroke;
      c.stroke(p);
    }
  }
  function at(x, y, s, draw, rotation = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(rotation);
    c.scale(s, s);
    draw();
    c.restore();
  }
  function sky(w, h, time, x, y, plumSky = false) {
    rect(
      0,
      0,
      w,
      h,
      grad(0, h, "#080d16", plumSky ? "#201e3b" : "#102835", plumSky ? "#9d6782" : "#377771"),
    );
    glow(x, y, h * 0.76, plumSky ? "#f2988959" : "#8ff6c462");
    for (const [u, v, z, k] of specks) {
      c.globalAlpha = 0.5 + 0.34 * sin(time * 1.8 + k);
      dot(u * w, h * v * 0.85, 0.3 + z * z * z * 1.1, "#fff8d7");
    }
    c.globalAlpha = 1;
  }
  function moon(x, y, r) {
    glow(x, y, r * 2.45, "#eaff9c71");
    dot(x, y, r, grad(y - r, 2 * r, "#fffadc", "#e2f8b6", "#93d6a9"));
    c.save();
    c.strokeStyle = "#fafad533";
    c.lineWidth = 1;
    for (const d of [1.12, 1.2]) {
      c.beginPath();
      c.arc(x, y, r * d, 0, tau);
      c.stroke();
      c.setLineDash([3, 9]);
    }
    c.restore();
  }
  function hills(w, y, h, colors, shift, time) {
    for (let i = 0; i < 4; i++) {
      const offset = shift * (0.23 + i * 0.24);
      const base = y - h * (0.7 - i * 0.175) + offset;
      c.beginPath();
      c.moveTo(0, y + 12);
      for (let x = 0; x <= w + 4; x += 3) {
        const u = x / w;
        const ridge =
          0.25 * sin(8 * u + i * 1.5) +
          0.14 * cos(19 * u + i * 7) +
          0.057 * sin(35 * u - 2 * i) +
          0.025 * sin(101 * u + i) +
          0.012 * cos(200 * u);
        c.lineTo(x, Math.min(y, base + ridge * h * (1 - 0.14 * i) + sin(x * 13 + i * 41) * 1.25));
      }
      c.lineTo(w, y + 12);
      c.closePath();
      c.fillStyle = colors[i];
      c.fill();
      if (i < 3) {
        for (let j = 0; j < 4; j++) {
          const x = w * (0.15 + j * 0.3) + sin(time * 0.23 + i + j) * 46;
          c.save();
          c.translate(x, base + h * 0.06);
          c.scale(1, 0.084);
          glow(0, 0, w * 0.246, "#dcf8ee24");
          c.restore();
        }
      }
    }
  }
  function pagoda(x, y, s) {
    at(x, y, s, () => {
      for (let i = 0; i < 7; i++) {
        c.save();
        c.translate(0, -i * 30);
        c.scale(1 - i * 0.061, 1);
        rect(-39, -30, 78, 30, "#0a212a");
        rect(-39, -30, 22, 30, "#173838");
        for (const a of [-27, 0, 27]) {
          const tone = a || i === 1 || i === 4 ? "#06131e" : "#ffd383";
          rect(a - 3, -13, 6, 13, tone);
          dot(a, -13, 3, tone);
          rect(a, -16, 1, 16, "#34292d");
        }
        path(
          "M-56 -38Q-45 -28 -38 -30L-16 -35H16L38 -30Q45 -28 56 -38L45 -25H-45Z",
          "#061720",
          "#447c6a",
          0.86,
        );
        rect(-39, -25, 78, 1, "#b6a372");
        c.restore();
      }
      path("M-28 -213L-6 -224L0 -251L6 -224L28 -213Z", "#071922");
      dot(0, -230, 3, "#d0af71");
      path("M-58 0H58L80 14H-80Z", "#061722");
    });
  }
  function river(w, h, y, t, x, plumSky = false) {
    rect(0, y, w, h - y, grad(y, h - y, plumSky ? "#4f405a" : "#225053", "#112738", "#080d16"));
    for (const [u, v, z, k] of specks) {
      const d = v * (h - y),
        xx = x + (u - 0.5) * (w * 0.08 + d * 1.18) + 8 * sin(k + t * 1.2);
      rect(w * u + sin(k + t) * 10, y + d, 3 + z * 38, 0.5 + z, "#87d8db20");
      c.globalAlpha = (1 - v) * (0.38 + 0.26 * cos(t * 3 + k));
      rect(xx, y + d, 2 + z * 22, 0.62 + z * 1.2, "#f3e594");
    }
    c.globalAlpha = 1;
  }
  function bridge(x, y, w, t, progress = 1) {
    // Six steel spans, with the deck lighting up from left to right.
    const s = w / 6;
    c.save();
    c.beginPath();
    c.rect(x - 5, y - s * 0.52, (w + 10) * progress, s * 1.12);
    c.clip();
    for (let i = 0; i < 6; i++) {
      at(x + i * s, y, s / 140, () => {
        rect(-5, 0, 150, 7, "#071421");
        rect(-5, 6, 10, 26, "#071421");
        path("M0 1Q70 -99 140 1M0 1Q70 -84 140 1", null, "#0a1926", 4);
        path("M0 0Q70 -101 140 0", null, "#9aa391", 1.2);
        for (let j = 1; j < 16; j++) {
          const a = j / 16;
          rect(a * 140, -196 * a * (1 - a), 1.6, 196 * a * (1 - a), "#091827");
        }
        rect(0, -2, 140, 1.2, "#f2c482");
        for (let j = 0; j < 5; j++) {
          const a = j * 28,
            phase = (5 * i + j) * 3.2;
          const b = clamp((progress - (i + j / 5) / 6) * 18);
          if (!b) continue;
          glow(a, -3, 14 * b, "#ffd078c2");
          dot(a, -3, 2.4 * b, "#fff4ba");
          for (let j = 0; j < 7; j++) {
            c.globalAlpha = b * (0.47 - j * 0.05);
            rect(a - 4 + 3 * sin(2 * t + phase + j), 34 + j * 3, 5 + 3 * cos(t + j), 1.3, "#ffcb7b");
          }
          c.globalAlpha = 1;
        }
      });
    }
    c.restore();
    if (progress > 0 && progress < 1) glow(x + w * progress, y, 48, "#ffe080e6");
  }
  function boat(x, y, s, t) {
    at(
      x,
      y,
      s,
      () => {
        path("M-70 -12Q-30 -5 66 -13L50 1H-48Z M-33 -10Q-28 -46 0 -38Q20 -35 28 -10Z", "#040f18");
        path("M-28 -14Q-26 -37 -12 -34Q-4 -31 2 -14Z", "#d78b52");
        path("M-48 -8V-48H-36M39 -8L27 -32M21 -26L60 8", null, "#07151f", 3);
        dot(31, -34, 5, "#06151e");
        glow(-39, -32, 30, "#ffbc57d6");
        dot(-39, -32, 5, "#ffde88");
        for (let j = 0; j < 9; j++)
          rect(-43 + 4 * sin(t * 2 + j), 4 + j * 3, 6 + 3 * sin(j), 1.3, "#ffbe6588");
      },
      sin(t * 1.6) * 0.022,
    );
  }
  function lamp(x, y, s, t) {
    at(x, y, s, () => {
      glow(0, -4, 38, "#ffae437a");
      path("M-14 -9L-8 1H8L14 -9L5 -6L0 -14L-5 -6Z", "#f27951");
      path("M-8 -11L0 -2L8 -11L5 0H-5Z", "#ffd55f");
      dot(0, -8, 2, "#fff7c8");
      for (let j = 1; j < 7; j++) {
        c.globalAlpha = 0.75 - j * 0.1;
        rect(-8 + j + sin(t * 3 + j) * 4, j * 3, 16 - j * 2, 1.75, "#ffbb5a");
      }
    });
  }
  function fleet(w, y, h, t) {
    for (let i = 0; i < 23; i++) {
      const [u, v, z, k] = specks[i + 41],
        s = 0.25 + v * 0.75;
      lamp(
        ((u * w + sin(k + t * 0.31) * 12 + w + t * 4) % (w + 30)) - 15,
        y + h * (0.1 + v * 0.8) + 2 * sin(t + k),
        s * (w > 700 ? 1.12 : 0.82),
        t + k,
      );
    }
  }
  function opening(ctx, w, h, p) {
    c = ctx;
    const t = 3 * p,
      wide = w > h * 1.05,
      y = h * 0.69;
    const r = Math.min(w * 0.207, h * 0.148),
      x = w * (wide ? 0.67 : 0.57);
    const rise = ease((p - 0.035) / 0.43),
      my = y - r * 0.2 - rise * (wide ? r * 1.48 : h * 0.202);
    c.save();
    const zoom = 1 + 0.038 * p + 0.09 * p ** 8;
    c.translate(x, my);
    c.scale(zoom, zoom);
    c.translate(-x, -my);
    sky(w, y, t, x, my);
    moon(x, my, r);
    hills(w, y, h * (wide ? 0.214 : 0.16), blue, 32 * (1 - rise), t);
    const s = Math.min(h / 820, w / 950);
    const bank = w * (wide ? 0.832 : 0.855);
    pagoda(bank, y - 17 * s, s * 1.1);
    river(w, h, y, t, x);
    const span = Math.min(w * 0.86, h * 1.27);
    bridge(bank - span, y - 27 * s, span, t, ease((p - 0.18) / 0.42));
    boat(w * (wide ? 0.56 : 0.43) + w * 0.064 * p, h * 0.8, Math.min(w / 710, h / 750), t);
    fleet(w, y + 8, h - y - 20, t);
    c.restore();
  }
  function roof(x, y, s) {
    at(x, y, s, () => {
      path(
        "M-110 -37Q-102 -21 -85 -23L-65 -42H65L85 -23Q102 -21 110 -37L104 -17Q76 -10 0 -11Q-76 -10 -104 -17Z",
        grad(-41, 34, "#c49b56", "#62452e", "#221a24"),
        "#fcd27d",
        1.55,
      );
      for (let j = -14; j <= 14; j++) {
        c.save();
        c.translate(j * 4.4, -41);
        c.rotate(-j * 0.014);
        rect(0, 0, 1, 28, "#ebce784d");
        c.restore();
      }
      path("M-83 -54Q-78 -40 -63 -43H63Q78 -40 83 -54M-106 -18Q0 -6 106 -18", null, "#ecbe6a", 2);
      path("M-21 -42Q-17 -55 -9 -48L0 -56 9 -48Q17 -55 21 -42Z", "#bd8747");
      dot(0, -53, 4, "#ffe097");
    });
  }
  function pavilion(x, y, s) {
    at(x, y, s, () => {
      rect(-88, -44, 176, 44, "#2d2026");
      for (let i = -4; i <= 4; i++) {
        rect(i * 19 - 4, -37, 8, 32, i % 3 ? "#fdbe68" : "#8d4430");
        rect(i * 19 - 8, -44, 3, 44, "#8a422a");
        rect(i * 19 - 4, -23, 9, 2, "#45282a");
      }
      rect(-97, -6, 194, 6, "#b5814e");
      roof(0, -30, 1);
    });
  }
  function gate(x, y, s) {
    at(x, y, s, () => {
      rect(-352, -72, 704, 72, grad(-70, 70, "#84422e", "#37232d"));
      rect(-352, -82, 704, 10, "#ca945d");
      rect(-352, -74, 704, 4, "#331f24");
      for (let i = -2; i <= 2; i++) {
        const a = i * 122;
        rect(a - 22, -35, 44, 35, "#150f20");
        dot(a, -35, 22, "#150f20");
        rect(a - 18, -35, 36, 35, "#46242c");
        dot(a, -35, 18, "#46242c");
        rect(a - 1, -52, 2, 52, "#110f1b");
        glow(a, -13, 17, "#ffba526e");
      }
      for (const side of [-1, 1]) {
        pavilion(137 * side, -82, 0.76);
        pavilion(269 * side, -82, 0.73);
        rect(305 * side - 33, -97, 66, 98, "#683530");
        rect(305 * side - 37, -100, 74, 4, "#ebbc75");
      }
      pavilion(0, -82, 1.03);
      pavilion(0, -137, 0.82);
      for (let i = -21; i <= 21; i++) rect(i * 16, -92, 3, 12, "#dab481");
      rect(-340, -94, 680, 2, "#dcb887");
      for (let i = -5; i <= 5; i++) glow(i * 58, -96, 12, "#ffb5449c");
      rect(-36, -62, 72, 17, "#1a2028");
      rect(-29, -55, 58, 2, "#ffd491");
    });
  }
  function lotus(x, y, s, t) {
    at(
      x,
      y,
      s,
      () => {
        const gradPink = grad(-52, 58, "#ffe6bf", "#ed8f93", "#903358");
        for (const j of [-2, 2, -1, 1, 0])
          at(
            0,
            0,
            1,
            () => path("M0 0 Q-28 -20 0 -54Q26 -22 0 0Z", gradPink, "#ffd499", 0.7),
            j * 0.6,
          );
        path("M-47 -15Q-9 -14 0 0Q13 -14 47 -15Q29 13 0 2Q-31 12 -47 -15", "#d86a86", "#ffac9d", 0.9);
        glow(0, -10, 28, "#ffe7a560");
      },
      0.07 * sin(t),
    );
  }
  function conicalHat(x, y, s) {
    at(
      x,
      y,
      s,
      () => {
        path(
          "M-119 -20L0 -116L119 -20Q0 16 -119 -20",
          grad(-116, 120, "#ffe8a9", "#d29c5b", "#70452e"),
          "#ffe5a4",
          1.5,
        );
        for (let i = -17; i <= 17; i++) {
          c.strokeStyle = "#5935214d";
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(0, -115);
          c.lineTo(i * 6.7, -5 - 0.045 * i * i);
          c.stroke();
        }
        for (let j = 1; j < 14; j++)
          at(0, -116, j / 14, () => path("M-118 96Q0 133 118 96", null, "#704726", 1.2));
        path("M-116 -19Q0 -32 116 -19Q0 11 -116 -19", "#523331", "#f9ce82", 2);
        path("M52 -14Q100 30 140 -17Q177 -43 184 -34Q167 -34 146 -8Q105 50 42 -13", "#ab5272");
      },
      -0.16,
    );
  }
  // One winding river in page coordinates. Landmarks share its banks and the same light.
  function painting(ctx, w, h, t, top, stops, moving) {
    c = ctx;
    const small = w < 760;
    const [palace, span, pond, peak, end] = stops;

    const y0 = Math.max(0, top - 160);
    const y1 = top + h + 180;
    const parallax = (y, rate) =>
      moving ? Math.tanh((y - top - h * 0.5) / Math.max(h, 420)) * rate : 0;
    const visible = (y, r = 330) => y >= y0 - r && y <= y1 + r;
    c.save();
    c.translate(0, -top);
    const shades = grad(
      palace - 420,
      end - palace + 780,
      "#08252d",
      "#10323e",
      "#13363b",
      "#392f48",
      "#302946",
      "#1f2e41",
      "#13343b",
      "#080d16",
    );
    rect(0, y0, w, y1 - y0, shades);
    // Distant ridges slide more slowly than the foreground.
    const ridges = [palace, span, pond, peak, end];
    for (let i = 0; i < ridges.length; i++) {
      const y = ridges[i];
      if (!visible(y)) continue;
      const purple = i === 2 || i === 3;
      const shift = parallax(y, 47);
      const x = w * [0.7, 0.67, 0.3, 0.68, 0.3][i];
      glow(x, y - 65, Math.min(450, w * 0.58), purple ? "#eb9a7955" : "#73eccc4f");
      if (i === 3) moon(x, y - 42 - shift, small ? 35 : 65);
      // Each ridge dissolves into the mist below it.
      for (let layer = 0; layer < 3; layer++) {
        const base = y - (small ? 70 : 94) + layer * 30 - shift * (1 - 0.24 * layer);
        const amplitude = small ? 19 : 34;
        c.beginPath();
        c.moveTo(-3, base + 120);
        for (let a = -3; a < w + 6; a += 4) {
          const x = a / w;
          const ridge =
            sin(x * 9 + layer * 2 + i) +
            0.45 * sin(x * 21 - i) +
            0.22 * cos(x * 55 + layer) +
            0.08 * sin(a * 0.41 + i);
          c.lineTo(a, base + ridge * amplitude);
        }
        const color = (purple ? plum : blue)[layer];
        c.lineTo(w + 6, base + 120);
        c.closePath();
        c.fillStyle = grad(base - amplitude, 155, color + "c7", color + "89", color + "00");
        c.fill();
      }
      if (i === 3)
        for (let j = 0; j < 6; j++) {
          const [u, v] = specks[j];
          at(
            x - w * 0.2 + u * w * 0.34 + sin(t * 0.2) * 26,
            y - 74 - shift + v * 42,
            0.44 + u * 0.44,
            () => path("M-14 -5Q-4 -5 0 0Q5 -8 16 -9Q5 -4 0 4Q-6 -3 -14 -5", "#141829"),
          );
        }
    }
    const crossing = (y) => Math.exp(-(((y - span) / 190) ** 2));
    const bend = (y) => {
      const curve = 0.25 * sin((y - palace) / 208 + 0.86) + 0.08 * cos((y - palace) / 110);
      return curve + crossing(y) * ((small ? 0.06 : 0.135) - curve);
    };
    const width = (y) => {
      const radius = 0.35 + 0.09 * sin(y / 139) + 0.041 * cos(y / 83);
      return radius + crossing(y) * ((small ? 0.405 : 0.32) - radius);
    };
    const bank = (y, side) =>
      w * (0.5 + bend(y) + side * width(y)) + side * (5 * sin(y / 13) + 2 * cos(y / 4));
    // A single water surface crosses every section. Shoreline paths are calculated
    // only for the visible stretch, so mobile devices never allocate a page-sized bitmap.
    c.save();
    c.beginPath();
    const start = Math.floor(y0 / 5) * 5,
      finish = Math.ceil(y1 / 5) * 5;
    for (let y = start; y <= finish; y += 5) c.lineTo(bank(y, -1), y);
    for (let y = finish; y >= start; y -= 5) c.lineTo(bank(y, 1), y);
    c.closePath();
    c.fillStyle = grad(
      palace - 350,
      end - palace + 640,
      "#21545a74",
      "#44858d7a",
      "#25667372",
      "#4c607e8a",
      "#8b618454",
      "#394e6870",
      "#28606f91",
      "#102f4070",
    );
    c.strokeStyle = "#acdab125";
    c.lineWidth = 2;
    c.fill();
    c.stroke();
    c.clip();
    for (let row = Math.floor(y0 / 280); row <= Math.ceil(y1 / 280); row++) {
      const y = 280 * row;
      for (let j = 0; j < 130; j++) {
        const [u, v, z, k] = specks[(j + row * 37) % specks.length];
        const d = y + 280 * v;
        rect(w * u + sin(k + t * 0.7) * 8, d, 4 + z * 34, 0.6 + z * 0.6, "#bcf7f423");
        if (j % 3 === 0) {
          c.globalAlpha = 0.22 + 0.11 * cos(k + t * 1.3);
          rect(
            w * (0.5 + bend(d) + (u - 0.5) * 0.085) + 5 * sin(t + k),
            d,
            4 + z * 22,
            0.9,
            "#ffe49f",
          );
        }
        c.globalAlpha = 1;
      }
    }
    c.restore();
    // Fine mist, bamboo silhouettes and fireflies unite the open spaces.
    for (let row = Math.floor(y0 / 290); row <= Math.ceil(y1 / 290); row++) {
      const y = row * 290;
      const sign = row % 2 ? 1 : -1;
      const drift = parallax(y, 25);
      c.save();
      c.translate(w * (0.5 + sign * 0.29) + sin(t * 0.18 + row) * 26, y - drift);
      c.scale(1, 0.15);
      glow(0, 0, w * 0.48, "#d7ffec27");
      c.restore();
      c.save();
      c.translate(sign === 1 ? 0 : w, y + drift * 0.36);
      c.scale(sign, 1);
      const size = Math.min(1.3, w / 1120);
      c.scale(size, size);
      c.rotate(0.13 * sin(row) + 0.024 * sin(t * 0.67));
      path("M-5 144Q9 7 112 -90M-2 122Q24 20 97 22M24 42Q40 -61 21 -134", null, "#031622c4", 3);
      for (let k = 0; k < 16; k++) {
        const [u, v, z] = specks[(k + row * 7) % specks.length];
        const x = k < 10 ? 8 + u * 88 : 29 - 7 * u;
        const p = k < 10 ? 77 - u * 161 : 14 - u * 132;
        at(
          x,
          p,
          0.47 + z * 0.8,
          () => path("M0 0Q17 -10 68 23Q34 16 0 0", "#031621cd"),
          v * 1.86 - 0.87,
        );
      }
      c.restore();
      for (let j = 0; j < 29; j++) {
        const [u, v, z, k] = specks[(j + row * 19) % specks.length];
        const x = w * u + sin(k + t * 0.41) * 9,
          p = y + v * 290 + cos(t * 0.35 + k) * 8;
        c.globalAlpha = 0.34 + 0.28 * sin(t + k);
        dot(x, p, 0.5 + z * 1.15, "#f4db98");
        if (z > 0.76) glow(x, p, 8, "#ffcf817a");
      }
      c.globalAlpha = 1;
    }
    function shore(x, y, s, side) {
      c.save();
      c.translate(x, y);
      c.scale(s * side, s);
      path("M-40 29Q-30 21 -10 18L-8 1Q65 -3 106 -14Q180 -15 245 21L110 27Z", "#071b25");
      for (let i = 0; i < 34; i++) {
        const [u, v, z] = specks[i];
        dot(18 + 170 * u, 8 - v * 29 * sin(u * Math.PI), 8 + z * 13, "#071b25");
      }
      for (let i = 0; i < 20; i++) {
        const [u, v, z, k] = specks[i];
        rect(-54 + u * 190 + 6 * sin(t + k), 30 + v * 15, 5 + z * 32, 1.3, "#c5e3ce42");
      }
      c.restore();
    }
    // Landmarks follow the same river across the whole page.
    if (visible(palace)) {
      const x = w * (small ? 0.68 : 0.715),
        s = Math.min((w * (small ? 0.58 : 0.47)) / 710, 1.01);
      const p = palace - parallax(palace, 16);
      c.save();
      c.translate(x, p);
      c.scale(1, 0.11);
      glow(0, 0, s * 468, "#07191ee8");
      c.restore();
      for (const side of [-1, 1]) shore(x + side * 348 * s, p - 11 * s, s * 0.68, side);
      gate(x, p, s);
      rect(x - 356 * s, p - 2 * s, 712 * s, 9 * s, "#101c23");
      rect(x - 356 * s, p, 712 * s, 1.6 * s, "#d6aa6c99");
      for (let j = -2; j <= 2; j++) {
        for (let i = 0; i < 11; i++) {
          const [u, v, z, k] = specks[11 * (j + 2) + i];
          c.globalAlpha = (1 - v) * 0.65;
          rect(
            x + (j * 122 + (u - 0.5) * 32 + 5 * sin(t + k)) * s,
            p + (9 + v * 38) * s,
            (4 + z * 15) * s,
            1.25,
            "#ecc28b",
          );
        }
      }
      c.globalAlpha = 1;
    }
    if (visible(span)) {
      const length = w * (small ? 0.82 : 0.65),
        p = span - parallax(span, 15);
      const startX = w * (small ? 0.15 : 0.31);
      shore(startX, p - 22, length / 840, -1);
      shore(startX + length, p - 22, length / 840, 1);
      bridge(startX, p - 22, length, t);
      boat(w * 0.73 + 10 * sin(t * 0.23), p + 26, Math.min(0.82, w / 880), t);
    }
    if (visible(pond)) {
      const x = w * (small ? 0.36 : 0.29),
        y = pond - parallax(pond, 18),
        s = Math.min(1, w / 750);
      conicalHat(x, y - 4, s);
      for (const [a, b, z] of [
        [-134, 1, 0.76],
        [-101, 18, 0.98],
        [84, 9, 0.71],
        [164, 15, 1.19],
        [213, 12, 0.65],
      ])
        lotus(x + a * s, y + b, z * s, t + a);
    }
    if (visible(end)) {
      const p = end - parallax(end, 12),
        s = Math.min(1, w / 720);
      const x = w * (small ? 0.82 : 0.418);
      shore(x - 38 * s, p - 22, s, 1);
      pagoda(x, p - 22, s * 0.72);
      boat(w * (small ? 0.36 : 0.245) + sin(t * 0.25) * 14, p + 28, s * 0.94, t);
      fleet(w, p, small ? 116 : 168, t);
    }
    const shadow = c.createLinearGradient(0, 0, w, 0);
    shadow.addColorStop(0, "#040c16a1");
    shadow.addColorStop(0.48, "#060d1936");
    shadow.addColorStop(1, "#0509182e");
    rect(0, y0, w, y1 - y0, shadow);
    c.restore();
  }
  return { opening, painting };
})();
