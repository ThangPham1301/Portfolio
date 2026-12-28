// Original procedural scenery. Each composition uses its own camera and a shared palette.
const Hue = (() => {
  const tau = 2 * Math.PI,
    { sin, cos } = Math;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  let seed = 1301;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const specks = Array.from({ length: 360 }, () => [random(), random(), random(), random() * tau]);
  // The scrolling river interpolates from moonlight to sunset.
  function palette(t) {
    return (a, b) => {
      if (t === 0) return a;
      if (t === 1) return b;
      const rgb = [1, 3, 5].map((i) =>
        Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t),
      );
      return "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
    };
  }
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
  function pagoda(x, y, s, mix) {
    const wall = mix("#0a212a", "#2d101e");
    const face = mix("#173838", "#65252a");
    const roof = mix("#061720", "#200c1a");
    const rim = mix("#447c6a", "#b46546");
    at(x, y, s, () => {
      for (let i = 0; i < 7; i++) {
        c.save();
        c.translate(0, -i * 30);
        c.scale(1 - i * 0.061, 1);
        rect(-39, -30, 78, 30, wall);
        rect(-39, -30, 22, 30, face);
        for (const a of [-27, 0, 27]) {
          const tone = a || i === 1 || i === 4 ? "#06131e" : "#ffd383";
          rect(a - 3, -13, 6, 13, tone);
          dot(a, -13, 3, tone);
          rect(a, -16, 1, 16, "#34292d");
        }
        path(
          "M-56 -38Q-45 -28 -38 -30L-16 -35H16L38 -30Q45 -28 56 -38L45 -25H-45Z",
          roof,
          rim,
          0.86,
        );
        rect(-39, -25, 78, 1, "#b6a372");
        c.restore();
      }
      path("M-28 -213L-6 -224L0 -251L6 -224L28 -213Z", roof);
      dot(0, -230, 3, "#d0af71");
      path("M-58 0H58L80 14H-80Z", roof);
    });
  }
  function bridge(x, y, w, t) {
    // Six steel spans and the reflections of the deck lights.
    const s = w / 6;
    c.save();
    c.beginPath();
    c.rect(x - 5, y - s * 0.52, w + 10, s * 1.12);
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
          glow(a, -3, 14, "#ffd078c2");
          dot(a, -3, 2.4, "#fff4ba");
          for (let j = 0; j < 7; j++) {
            c.globalAlpha = 0.47 - j * 0.05;
            rect(a - 4 + 3 * sin(2 * t + phase + j), 34 + j * 3, 5 + 3 * cos(t + j), 1.3, "#ffcb7b");
          }
          c.globalAlpha = 1;
        }
      });
    }
    c.restore();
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
  function fleet(w, y, h, t, distance) {
    for (let i = 0; i < 23; i++) {
      const [u, v, z, k] = specks[i + 41],
        s = 0.25 + v * 0.75;
      lamp(
        wrap(u * w + sin(k + t * 0.31) * 12 + w + t * 4 + distance * (0.14 + 0.2 * v), w + 30) - 15,
        y + h * (0.1 + v * 0.8) + 2 * sin(t + k),
        s * (w > 700 ? 1.12 : 0.82),
        t + k,
      );
    }
  }
  // Position the reflections, arches and lanterns in the coordinate space of hue.svg.
  function riverLights(ctx, t, mouse, moving, width, flow, dusk) {
    c = ctx;
    const mobile = width <= 760;
    const strength = Math.abs(flow.speed);
    const tide = flow.distance * 0.035;
    const pulse = 0.5 + 0.5 * sin(t * 1.5);
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = 0.32 + pulse * 0.22;
    glow(1135, 324, 300, "#ffe39252");
    // A travelling highlight follows the six steel arches and ripples below the deck.
    for (let i = 0; i < 6; i++) {
      const x = 570 + i * 115;
      const beam = (0.5 + 0.5 * cos(t * 1.85 - i * 0.94 + 3.1)) ** 4;
      c.globalAlpha = 0.34 + 0.6 * beam;
      at(x, 527, 1, () => path("M0 -2Q57 -83 115 -2", null, "#ffd280", 1.35));
      for (let j = 0; j < 4; j++) {
        const a = x + 29 * j;
        glow(a, 523, 13 + beam * 12, "#ffb044bb");
        dot(a, 523, 2.2, "#fff1b3");
        for (let k = 0; k < 7; k++)
          rect(
            a - 4 + (3 + k + 5 * strength) * sin(t * 2.7 + j + k + tide),
            557 + k * 5,
            5 + 4 * cos(k + t),
            1.6,
            "#ffbf6366",
          );
      }
    }
    // Shimmer tapers away from the centre of the moon's reflection.
    for (let i = 0; i < 125; i++) {
      const [u, v, z, k] = specks[i];
      const x = 1135 + (u - 0.5) * (105 + v * 310) + (12 + strength * 13) * sin(k + 2 * t + tide);
      c.globalAlpha = (1 - v) * (0.38 + 0.34 * sin(k + 3.2 * t));
      rect(x, 555 + 174 * v + 2 * cos(k + t + tide), 5 + z * (29 + strength * 22), 0.7 + z * 1.6, "#ffe7a2");
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
    ripples(flow, true, dusk ? "#ffda97" : "#b0fff1");
    // Offset the rows so that the boat and its silhouette remain clear.
    for (const [i, [x, y, s]] of lanterns.entries()) {
      if (mobile && x > 1200 && y > 675) continue;
      if (!mobile && (x < 800 || (width < 1230 && x < 910))) continue;
      const phase = i * 2.4;
      const size = s * (mobile ? 1.38 : 1);
      const drift = 23 * sin(t * 0.43 + phase) + mouse.x * 36 * s + flow.speed * 23 * s;
      const bob = 3 * sin(t * 1.7 + phase + tide) + mouse.y * 8 * s + 10 * flow.speed;
      const a = x + drift,
        b = y + bob;
      glow(a, b - 7 * size, (44 + 6 * sin(t * 2.6 + phase)) * size, "#ff962f6b");
      lamp(a, b, size, t + phase);
      dot(a, b - 10 * size, 2.4 * size, "#fff7ce");
    }
    // Foreground fireflies move further than the distant pinpoints of light.
    for (let i = 0; i < (mobile ? 80 : 124); i++) {
      const [u, v, z, k] = specks[i + 148];
      const x = 615 + 980 * u + sin(k + t * 0.65) * 24 + mouse.x * 86 * z;
      const y = 65 + 480 * v + cos(k + t * 0.83) * 19 + mouse.y * 50 * z;
      const outsideMoon = clamp((Math.hypot(x - 1135, y - 324) - 120) / 32);
      const strength = outsideMoon * (0.55 + 0.44 * sin(k + t * (1.35 + z)));
      const r = (0.55 + 2 * z * z) * (mobile ? 1.6 : 1);
      c.globalAlpha = strength;
      if (z > 0.55) glow(x, y, 6 * r, "#ffca628c");
      dot(x, y, r, "#fff8c4");
      if (z > 0.9) {
        const d = r * strength * 3.6;
        rect(x - d, y - 0.5, 2 * d, 1, "#fff3bdc2");
        rect(x - 0.5, y - d, 1, 2 * d, "#fff3bdc2");
      }
    }
    const phase = (t % 6.8) / 1.65;
    if (moving && phase < 1) {
      const x = 1440 - 620 * phase,
        y = 78 + 233 * phase;
      c.globalAlpha = sin(Math.PI * phase);
      const trail = c.createLinearGradient(x, y, x + 184, y - 69);
      trail.addColorStop(0, "#fffdde");
      trail.addColorStop(1, "#fff1bb00");
      at(x, y, 1, () => path("M0 -1.6 L184 -69 L0 1.6 Z", trail));
      glow(x, y, 19, "#ffe185bd");
      dot(x, y, 2.8, "#fffbe0");
    }
    c.globalAlpha = 1;
  }
  const lanterns = [
    [789, 624, 0.69],
    [860, 590, 0.49],
    [913, 673, 0.83],
    [830, 716, 1.28],
    [1080, 705, 1.04],
    [1164, 636, 0.64],
    [1224, 588, 0.46],
    [1265, 693, 1.35],
    [1356, 626, 0.85],
    [1408, 667, 1.02],
    [1482, 606, 0.55],
    [1534, 705, 1.5],
  ];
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
  function coveredBridge(t) {
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      path("M204 -43H259L306 9H197Z", "#231d25");
      path("M210 -34H256L286 -1H210Z", grad(-34, 34, "#844333", "#392533"));
      for (let n = 0; n < 5; n++) rect(210, -32 + n * 6, 47 + n * 5, 1, "#b57a54");
      c.restore();
    }
    // The wooden galleries flank the raised central roof.
    for (let i = -3; i <= 3; i++) {
      const x = 68 * i,
        y = -47 - 8 * (3 - Math.abs(i));
      at(x, y, 1, () => {
        rect(-34, -57, 68, 65, "#381d24");
        rect(-30, -47, 60, 38, grad(-47, 38, "#642d21", "#ffc376", "#e78341"));
        for (let n = -2; n <= 2; n++) rect(n * 12 - 1, -48, 3, 42, "#52242b");
        rect(-34, -19, 68, 4, "#3b2026");
        rect(-34, 0, 68, 8, "#1f1923");
        rect(-34, 8, 68, 2, "#ca8c53");
        if (i !== 3) {
          rect(26, 10, 12, 71, "#171620");
          rect(28, 11, 2, 65, "#84513a");
        }
        for (let k = 0; k < 5; k++) rect(-32 + k * 14, 12, 14, 2, "#462626");
      });
    }
    for (const sign of [-1, 1]) {
      c.save();
      c.scale(sign, 1);
      path(
        "M13 -151L222 -124Q261 -119 276 -139L250 -86L12 -107Z",
        grad(-150, 64, "#935039", "#301c21"),
        "#ecac74",
        2,
      );
      for (let j = 0; j < 35; j++) {
        at(44 + j * 6, -143 + j * 0.71, 1, () => path("M0 0l-9 34", null, "#ffb56b70", 1.5));
      }
      path("M40 -104Q220 -74 261 -89L250 -82L40 -99Z", "#eb9e55");
      c.restore();
    }
    roof(0, -99, 0.92);
    for (let i = -2; i <= 2; i++) {
      const x = i * 92;
      glow(x, -65, 40, "#ff9c446e");
      for (let k = 0; k < 10; k++)
        rect(x + 5 * sin(k + t) - 12, 17 + k * 4, 6 + 18 * sin(2 + k) ** 2, 1.5, "#ffb55772");
    }
  }
  function paintFans() {
    // Fans of incense sticks drying in the sun at Thủy Xuân.
    const colors = ["#d62d46", "#ffae34", "#cf4c94", "#e75423", "#ad447e"];
    const bundle = (x, y, scale, n) =>
      at(x, y, scale, () => {
        glow(0, -88, 115, colors[n] + "45");
        for (let j = 0; j < 104; j++) {
          const [u, v, z] = specks[j + 20 * n],
            a = (j / 103 - 0.5) * 1.41;
          at(
            0,
            0,
            1,
            () => {
              rect(-1, -126 - v * 11, 2.1, 142, "#df9853");
              rect(-1.5, -140 - u * 16, 3, 88 + v * 12, colors[n]);
              if (z > 0.45) rect(-1, -143 - u * 16, 1.1, 88, "#ffe99467");
              dot(0, -140 - u * 16, 1.45, "#ffdf9966");
            },
            a,
          );
        }
        path("M-12 -14L-16 13Q0 19 16 13L12 -14Z", "#c98242");
        rect(-12, -10, 24, 6, "#651828");
        rect(-12, -9, 24, 1.6, "#ffd489");
      });
    path(
      "M-181 -31H181L261 45L169 68H-169L-261 45Z",
      grad(-31, 100, "#4f2531", "#813d29", "#311c23"),
      "#bf7f51",
      2,
    );
    for (let j = 0; j < 9; j++) rect(-175 - j * 7, -17 + 9 * j, 350 + j * 14, 1.4, "#ce8d5459");
    for (let j = 0; j < 4; j++) bundle((j - 1.5) * 114, -36, 1.09, [4, 1, 0, 2][j]);
    for (let j = 0; j < 5; j++) bundle((j - 2) * 96, 16, 0.84, [1, 0, 3, 4, 1][j]);
    for (let j = 0; j < 3; j++) bundle((j - 1) * 102, 56, 0.72, [2, 1, 0][j]);
  }
  // Cache the 1,248 individual sticks. Only the reflected light moves.
  let fans;
  function incense(t) {
    if (!fans) {
      fans = document.createElement("canvas");
      fans.width = 1240;
      fans.height = 640;
      const scene = c;
      c = fans.getContext("2d");
      c.setTransform(2, 0, 0, 2, 620, 480);
      paintFans();
      c = scene;
    }
    c.drawImage(fans, -310, -240, 620, 320);
    for (let i = 0; i < 44; i++) {
      const [u, v, z, k] = specks[i];
      rect((u - 0.5) * 420 + 5 * sin(k + t), 76 + 18 * v, 6 + z * 12, 1.2, "#ffd58054");
    }
  }
  function riverMusic(t) {
    at(
      26 * sin(0.16 * t),
      8 + 2 * sin(t),
      1,
      () => {
        path("M-170 -39Q-19 -29 167 -42L132 -1H-118Z", "#0a1523", "#ca9056", 2);
        path("M-152 -29Q0 -20 151 -32L143 -23Q0 -12 -144 -22Z", "#c23d29");
        rect(-106, -91, 209, 54, "#532633");
        for (let i = -4; i <= 4; i++) {
          const x = i * 22;
          rect(x - 9, -86, 17, 41, grad(-86, 41, "#e4874f", "#ffdf81"));
          rect(x, -86, 1.5, 40, "#72322a");
          rect(x - 9, -58, 17, 2, "#72322a");
        }
        roof(0, -74, 1.2);
        path(
          "M109 -19Q148 -34 145 -73L128 -93L149 -88L142 -112L164 -92L201 -83L192 -71L168 -71Q183 -8 128 -4Z",
          "#df8939",
          "#ffd489",
          2,
        );
        path("M153 -67Q151 -35 133 -23L165 -42L155 -38L170 -60", "#bc3732");
        dot(166, -85, 4, "#491c1f");
        dot(167, -86, 1.6, "#fffee3");
        for (const x of [-104, -62, 58, 100]) {
          glow(x, -73, 28, "#ff9e286e");
          dot(x, -73, 7, "#fa6939");
          rect(x - 1, -68, 2, 11, "#ffbf63");
          for (let j = 0; j < 14; j++)
            rect(x - 10 + 6 * sin(t + j + x), 5 + j * 4, 14 + 5 * sin(j), 1.5, "#ffbf6172");
        }
      },
      0.013 * sin(t),
    );
    for (let i = 0; i < 16; i++) {
      const [u, v, z, k] = specks[i + 33];
      lamp((u - 0.5) * 562 + 10 * sin(k + t * 0.28), 22 + v * 73, 0.4 + z * 0.8, t + k);
    }
  }
  const wrap = (n, length) => n - length * Math.floor(n / length);
  function ripples(flow, inHero, light, onWater) {
    for (const ring of flow.rings) {
      if (ring.inHero !== inHero || (onWater && !onWater(ring.y))) continue;
      const age = (flow.last - ring.start) / 1100;
      c.strokeStyle = light;
      for (let i = 0; i < 3; i++) {
        const p = age - i * 0.14;
        if (p <= 0) continue;
        const radius = 5 + 94 * (1 - (1 - p) ** 2);
        c.globalAlpha = 0.82 * (1 - age) ** 1.35;
        c.lineWidth = 1.6 - p;
        c.beginPath();
        c.ellipse(ring.x, ring.y, radius, radius * 0.31, 0, 0, tau);
        c.stroke();
      }
    }
    c.globalAlpha = 1;
  }
  // Sample only the visible stretch. Each layer moves at a different speed,
  // with stable positions in the document even when the visitor reverses.
  function surface(flow, t, w, top, h, course, onWater, waterLight, shine, gold) {
    const strength = Math.abs(flow.speed);
    const compact = w <= 760;
    const span = 320;
    c.lineCap = "round";
    for (let layer = 0; layer < 3; layer++) {
      const drift = (t * 9 + flow.distance) * (0.45 + 0.34 * layer);
      const start = Math.floor((top - 110 - drift) / span);
      const end = Math.floor((top + h + 110 - drift) / span);
      for (let row = start; row <= end; row++) {
        const base = row * span + drift;
        const index = wrap(row * 47 + layer * 101, specks.length);
        const count = compact ? 18 : 32;
        // Long, paired filaments trace the bends under the shorter highlights.
        const startY = base + 130 * specks[index][1];
        const length = 145 + strength * 125;
        const laneX = (layer - 1) * w * 0.158;
        for (let strand = 0; strand < 2; strand++) {
          c.beginPath();
          for (let i = 0; i <= 18; i++) {
            const y = startY + length * i / 18;
            const x = course(y) + laneX + 17 * sin(y * 0.023 + layer + t * 0.42);
            c.lineTo(x + strand * (7 + 4 * sin(i / 3)), y);
          }
          c.strokeStyle = strand ? shine : waterLight;
          c.globalAlpha = (0.12 + strength * 0.3) * onWater(startY + length / 2);
          c.lineWidth = strand ? 0.9 : 2.4;
          c.stroke();
        }
        for (let j = 0; j < count; j++) {
          const [u, v, z, phase] = specks[(index + j) % specks.length];
          const y = base + v * span;
          if (y < top - 100 || y > top + h + 100) continue;
          const lane = (u - 0.5) * w * 0.54;
          const center = course(y);
          const x = center + lane + 8 * sin(phase + t * 0.64);
          const light = j % 5 === 0 ? gold : j % 3 ? waterLight : shine;
          const pulse = 0.65 + 0.35 * sin(phase + t * 1.7);
          c.globalAlpha = onWater(y) * pulse * (0.28 + 0.18 * strength + 0.14 * z);
          if (j % 6 === 0) {
            const len = (12 + 24 * z + 52 * strength) * (compact ? 0.68 : 1);
            const dx = course(y + len) - center + 32 * sin(phase);
            const bend = dx * 0.5 + 19 * sin(phase + y / 110);
            c.beginPath();
            c.moveTo(x, y);
            c.quadraticCurveTo(x + bend, y + len * 0.5, x + dx, y + len);
            c.quadraticCurveTo(x + bend + 2.5 + 2 * strength, y + len * 0.5, x, y);
            c.fillStyle = light;
            c.fill();
          } else {
            const len = (3 + z * 23) * (1 + strength * 0.65);
            rect(x, y, len, 0.7 + z * 0.8, light);
            if (z > 0.83) rect(x + len * 0.4, y + 3.8, len * 0.44, 0.9, light);
          }
        }
        c.globalAlpha = 1;
        const [u, v, z, phase] = specks[index];
        const y = base + v * span;
        if (y < top - 48 || y > top + h + 48) continue;
        const x = course(y) + (u - 0.5) * w * 0.4 + 12 * sin(phase + t * 0.42);
        const size = (compact ? 0.68 : 0.9) * (0.68 + z * 0.46) * onWater(y);
        if (size < 0.05) continue;
        if (layer === 1 || (layer === 0 && row % 2 === 0)) {
          lamp(x, y, size, t + phase);
        } else {
          at(x, y, size, () => {
            path("M-10 0Q-3 -6 10 -2Q3 6 -10 0Z", "#f796a9e8");
            path("M-9 0Q0 2 10 -2Q-1 6 -9 0", "#ffdec6");
          }, 0.42 * sin(t + phase + y / 60));
          rect(x - 6, y + 5, 11, 1, "#ffb8b874");
        }
      }
    }
    ripples(flow, false, shine, onWater);
  }
  // Interpolate the sky, ridgelines, river light and reflections together.
  function painting(ctx, w, h, t, top, stops, moving, dusk, flow) {
    c = ctx;
    const mix = palette(dusk);
    const y0 = Math.max(0, top - 160),
      y1 = top + h + 180;
    const parallax = (y, rate) =>
      moving ? Math.tanh((y - top - h * 0.5) / Math.max(h, 420)) * rate : 0;
    const first = stops[0].y,
      end = stops.at(-1).y;
    const glowColor = mix("#66dabb", "#ff9951");
    const glint = mix("#ffeeb6", "#ffd36e");
    const deep = mix("#071925", "#210f20");
    const ridgeColors = [
      mix("#427878", "#bd5e4f"),
      mix("#224e58", "#7c3240"),
      mix("#112e37", "#401931"),
    ];
    c.save();
    c.translate(0, -top);
    rect(
      0,
      y0,
      w,
      y1 - y0,
      grad(
        first - 510,
        end - first + 1050,
        deep,
        mix("#0d3035", "#491831"),
        mix("#0f2739", "#38162f"),
        mix("#0d3037", "#602436"),
        deep,
      ),
    );
    // Keep the river closer to the center than the scenery along the edges.
    const channel = stops.map(({ x, background }) => (background ? 0.25 * w + 0.5 * x : x));
    function course(y) {
      let i = 0;
      while (i < stops.length - 1 && y > stops[i + 1].y) i++;
      const a = stops[i],
        b = stops[i + 1] || a;
      const f = clamp((y - a.y) / Math.max(1, b.y - a.y));
      const left = channel[i],
        right = channel[i + 1] ?? left;
      return left + (right - left) * f * f * (3 - 2 * f) + sin((y - first) / 109) * w * 0.034;
    }
    const bank = (y, side) =>
      course(y) +
      side *
        (w * (0.266 + 0.052 * sin(y / 164) + 0.018 * cos(y / 64)) + 4 * sin(y / 13) + 2 * cos(y / 5));
    const water = mix("#3da99c", "#e06755");
    const shine = mix("#c7fff7", "#ffd4af");
    const strength = Math.abs(flow.speed);
    const tide = flow.distance * 0.035;
    c.save();
    c.beginPath();
    const start = Math.floor(y0 / 5) * 5,
      finish = Math.ceil(y1 / 5) * 5;
    for (let y = start; y <= finish; y += 5) c.lineTo(bank(y, -1), y);
    for (let y = finish; y >= start; y -= 5) c.lineTo(bank(y, 1), y);
    c.closePath();
    c.fillStyle = water + "36";
    c.strokeStyle = glowColor + "21";
    c.lineWidth = 1.5;
    c.fill();
    c.stroke();
    c.clip();
    // Each scene has a small patch of sky above its own waterline.
    const shores = [];
    for (const { y, width } of stops) {
      if (y < top - 150 || y > top + h + 580) continue;
      const s = Math.min(1.14, width / 610);
      const line = y - parallax(y, 17) * s;
      shores.push([line - 420 * s, line]);
    }
    function onWater(y) {
      let visibility = clamp((y - first) / 65);
      for (let i = 0; i < shores.length; i++) {
        const shore = shores[i];
        if (y < shore[0] - 100 || y > shore[1] + 65) continue;
        visibility = Math.min(visibility, Math.max(0, (shore[0] - y) / 100, (y - shore[1]) / 65));
      }
      return visibility;
    }
    surface(flow, t, w, top, h, course, onWater, glowColor, shine, glint);
    c.restore();
    for (const [i, stop] of stops.entries()) {
      const { x, y, view, width } = stop;
      if (y < y0 - 450 || y > y1 + 450) continue;
      const s = Math.min(1.14, width / 610);
      const offset = parallax(y, 56) * s;
      const horizon = y - offset;
      glow(x, horizon - 92 * s, 475 * s, glowColor + "96");
      glow(x, horizon - 86 * s, 220 * s, mix("#aeffcf", "#ffba57") + "65");
      // A broad moonlit disk over the hills, a low amber sun at dusk.
      if (["bridge", "mountains", "boats", "river"].includes(view)) {
        const a = view === "river" ? -86 : view === "boats" ? 150 : view === "mountains" ? -124 : 86;
        const r = view === "mountains" ? 88 : view === "bridge" ? 46 : 61;
        const elevation = view === "bridge" ? 121 - 24 * dusk : 165 - 42 * dusk;
        at(x + a * s, horizon - elevation * s, s, () => {
          glow(0, 0, r * 2.55, mix("#deffbd", "#ffb331") + "88");
          dot(0, 0, r, grad(-r, 2 * r, "#fff5cd", mix("#aee6c3", "#ff9736")));
          c.strokeStyle = "#fff7d53d";
          c.lineWidth = 1;
          for (const ring of [1.13, 1.22]) {
            c.beginPath();
            c.arc(0, 0, r * ring, 0, tau);
            c.stroke();
            c.setLineDash([3, 9]);
          }
        });
      }
      for (let layer = 0; layer < 3; layer++) {
        const base = y + (-85 + 31 * layer) * s - offset * (1 - 0.22 * layer);
        const amp = s * (view === "mountains" ? 46 : 28);
        c.beginPath();
        c.moveTo(0, base + 100);
        for (let a = 0; a < w + 5; a += 4) {
          const z = (a - x) / s;
          const ridge =
            sin(z / 122 + layer * 2 + i) +
            0.54 * sin(z / 54 + i) +
            0.21 * cos(z / 20 + layer) +
            0.08 * sin(z * 0.41);
          const crown =
            view === "mountains" && layer === 1 ? -85 * clamp(1 - (Math.abs(z) - 55) / 168) : 0;
          c.lineTo(a, base + crown * s + ridge * amp * Math.max(0.14, 1 + crown / 85));
        }
        c.lineTo(w + 6, base + 100);
        c.closePath();
        const shade = ridgeColors[layer];
        c.fillStyle = grad(base - amp, amp + 98, shade + "f2", shade + "bf", shade + "00");
        c.fill();
      }
      if (["gate", "mountains", "covered", "bridge"].includes(view)) {
        for (let j = 0; j < 7; j++) {
          const [u, v] = specks[j + 4 * i];
          at(
            x + ((u - 0.5) * 416 + sin(t * 0.19) * 24) * s,
            horizon - (162 + v * 86) * s,
            (0.36 + u * 0.6) * s,
            () => path("M-14 -5Q-4 -5 0 0Q5 -8 16 -9Q5 -4 0 4Q-6 -3 -14 -5", deep),
          );
        }
      }
      at(x, y - parallax(y, 17) * s, s, () => {
        for (let j = 0; j < 114; j++) {
          const [u, v, z, k] = specks[j + 43];
          c.globalAlpha = (0.38 + sin(k + t * 1.85) * 0.24) * (1 - v);
          rect((u - 0.5) * 560 + 6 * sin(k + t + tide), v * 128, 5 + z * (39 + 24 * strength), 1 + z, glint);
        }
        c.globalAlpha = 1;
        if (["bridge", "mountains", "boats", "river"].includes(view)) {
          const a = view === "river" ? -86 : view === "boats" ? 150 : view === "mountains" ? -124 : 86;
          for (let j = 0; j < 42; j++) {
            const [u, v, z, k] = specks[j + 120];
            const x = a + (u - 0.5) * (30 + 145 * v) + 8 * sin(k + t * 2 + tide);
            c.globalAlpha = (1 - v) * (0.44 + 0.3 * sin(k + t * 2.3 + tide));
            rect(x - 8, 5 + v * 168, 5 + z * (27 + 22 * strength), 1.8, shine);
          }
          c.globalAlpha = 1;
        }
        if (view === "gate") {
          shore(-252, -4, 0.59, -1);
          shore(252, -4, 0.59, 1);
          gate(0, 5, 0.73);
          rect(-262, 4, 524, 6, deep);
          rect(-262, 6, 524, 1.6, glint + "a9");
          for (let j = -2; j <= 2; j++) {
            for (let k = 0; k < 12; k++)
              rect(j * 89 - 7 + 5 * sin(t + k + j), 14 + k * 3, 6 + 8 * sin(k) ** 2, 1.6, "#ffbe696e");
          }
          lotus(-188, 62, 0.68, t);
          lotus(-147, 72, 0.44, t + 1);
          lamp(123 + sin(t * 0.45) * 9, 66, 0.94, t);
        } else if (view === "bridge") {
          shore(-268, -18, 0.68, -1);
          shore(268, -18, 0.68, 1);
          bridge(-268, -18, 536, t + tide * 0.35);
          boat(84 + 36 * sin(t * 0.22), 50, 1.05, t);
          for (let n = 0; n < 6; n++) lamp(-188 + n * 36, 33 + sin(n) * 17, 0.48 + n * 0.054, t + n);
        } else if (view === "lotus") {
          for (let j = 0; j < 16; j++) {
            const [u, v, z] = specks[j + 51];
            at((u - 0.5) * 470, 4 + v * 66, 0.55 + z * 0.8, () =>
              path(
                "M-51 0Q-36 -16 40 -7L0 0L52 -3Q53 15 -22 9Q-52 8 -51 0",
                mix("#146056", "#6d4836"),
                glowColor + "91",
              ),
            );
          }
          conicalHat(-36, 0, 1.48);
          for (const [a, b, z] of [
            [-212, 8, 0.72],
            [-167, 30, 1.05],
            [-96, 53, 0.58],
            [84, 39, 0.72],
            [143, 23, 1.14],
            [209, 8, 0.6],
          ])
            lotus(a, b, z, t + a);
        } else if (view === "mountains") {
          shore(-234, -4, 0.71, -1);
          boat(-80 + sin(t * 0.2) * 37, 26, 0.92, t);
          for (let j = 0; j < 9; j++)
            lamp(22 + j * 19, 36 + sin(j * 19) * 34, 0.45 + j * 0.068, t + j);
        } else if (view === "boats") riverMusic(t);
        else if (view === "covered") {
          shore(-248, -24, 1, -1);
          shore(248, -24, 1, 1);
          coveredBridge(t);
          lotus(-175, 58, 0.77, t);
          lotus(167, 53, 0.6, t + 1);
        } else if (view === "incense") incense(t);
        else if (view === "river") {
          shore(64, -18, 1.2, 1);
          pagoda(104, -18, 1.03, mix);
          boat(-111 + sin(t * 0.25) * 14, 18, 0.95, t);
          c.save();
          c.translate(-262, 0);
          fleet(524, 10, 91, t, flow.distance);
          c.restore();
        }
      });
    }

    // Fine mist, bamboo silhouettes and fireflies unite the open spaces.
    for (let row = Math.floor(y0 / 290); row <= Math.ceil(y1 / 290); row++) {
      const y = row * 290;
      const sign = row % 2 ? 1 : -1;
      const drift = parallax(y, 25);
      c.save();
      c.translate(w * (0.5 + sign * 0.29) + sin(t * 0.18 + row) * 26, y - drift);
      c.scale(1, 0.15);
      glow(0, 0, w * 0.48, glowColor + "24");
      c.restore();
      c.save();
      c.translate(sign === 1 ? 0 : w, y + drift * 0.36);
      c.scale(sign, 1);
      const size = Math.min(1.3, w / 1120);
      c.scale(size, size);
      c.rotate(0.13 * sin(row) + 0.024 * sin(t * 0.67));
      path("M-5 144Q9 7 112 -90M-2 122Q24 20 97 22M24 42Q40 -61 21 -134", null, deep + "c4", 3);
      for (let k = 0; k < 16; k++) {
        const [u, v, z] = specks[(k + row * 7) % specks.length];
        const x = k < 10 ? 8 + u * 88 : 29 - 7 * u;
        const p = k < 10 ? 77 - u * 161 : 14 - u * 132;
        at(
          x,
          p,
          0.47 + z * 0.8,
          () => path("M0 0Q17 -10 68 23Q34 16 0 0", deep + "cd"),
          v * 1.86 - 0.87,
        );
      }
      c.restore();
      for (let j = 0; j < 29; j++) {
        const [u, v, z, k] = specks[(j + row * 19) % specks.length];
        const x = w * u + sin(k + t * 0.61) * 18,
          p = y + v * 290 + cos(t * 0.57 + k) * 14;
        c.globalAlpha = 0.58 + 0.4 * sin(t * 1.6 + k);
        if (z > 0.66) glow(x, p, 13 * z, glint + "85");
        dot(x, p, 0.5 + z * 1.65, glint);
      }
      c.globalAlpha = 1;
    }
    function shore(x, y, s, side) {
      c.save();
      c.translate(x, y);
      c.scale(s * side, s);
      path("M-40 29Q-30 21 -10 18L-8 1Q65 -3 106 -14Q180 -15 245 21L110 27Z", deep);
      for (let i = 0; i < 34; i++) {
        const [u, v, z] = specks[i];
        dot(18 + 170 * u, 8 - v * 29 * sin(u * Math.PI), 8 + z * 13, deep);
      }
      for (let i = 0; i < 20; i++) {
        const [u, v, z, k] = specks[i];
        rect(-54 + u * 190 + 6 * sin(t + k), 30 + v * 15, 5 + z * 32, 1.3, "#c5e3ce42");
      }
      c.restore();
    }

    // A continuous wash softens the scenery behind the gallery in both palettes.
    const banks = stops.filter((stop) => stop.background);
    if (banks.length) {
      const start = banks[0].y - 245,
        finish = banks.at(-1).y + 200;
      const wash = grad(
        start,
        finish - start,
        deep + "00",
        deep + "56",
        deep + "56",
        deep + "56",
        deep + "00",
      );
      rect(0, y0, w, y1 - y0, wash);
    }
    const shadow = c.createLinearGradient(0, 0, w, 0);
    shadow.addColorStop(0, deep + "85");
    shadow.addColorStop(0.23, deep + "08");
    shadow.addColorStop(0.5, deep + "45");
    shadow.addColorStop(0.77, deep + "08");
    shadow.addColorStop(1, deep + "85");
    rect(0, y0, w, y1 - y0, shadow);
    c.restore();
  }
  return { painting, riverLights };
})();
