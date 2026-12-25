// All artwork is drawn on the 480 x 164 pixel grid, including the lettering.
const sky = (() => {
  const W = 480,
    H = 164,
    tau = 2 * Math.PI;
  const layer = () => {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    return c.getContext("2d");
  };
  let seed = 2321;
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const pick = (a) => a[Math.floor(random() * a.length)];
  const int = (n) => Math.floor(random() * n);
  const box = (c, x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  function line(c, x, y, X, Y, color) {
    const count = Math.max(1, Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y))));
    for (let i = 0; i <= count; i++)
      box(c, x + ((X - x) * i) / count, y + ((Y - y) * i) / count, 1, 1, color);
  }
  function blend(a, b, f) {
    const t = Math.max(0, Math.min(1, f));
    return a.map((v, i) => Math.round(v + t * (b[i] - v)));
  }
  const rgb = (a) => "rgb(" + a.join(",") + ")";
  const base = layer(),
    peaks = layer(),
    near = layer();
  const ramp = [
    [0, [9, 13, 39]],
    [48, [37, 30, 80]],
    [78, [98, 53, 111]],
    [100, [210, 84, 101]],
    [119, [255, 159, 90]],
    [136, [255, 219, 138]],
  ];
  // The second sun lies just below the ridge.
  for (let y = 0; y < 134; y++) {
    const i = ramp.findIndex((stop) => stop[0] > y);
    const [k, a] = ramp[i - 1],
      [l, b] = ramp[i];
    const shade = blend(a, b, (y - k) / (l - k));
    for (let x = 0; x < W; x++) {
      const haze = Math.exp(-(((x - 337) / 105) ** 2 + ((y - 113) / 55) ** 2));
      const dusk =
        0.57 * Math.max(0, 1 - (x / 265) ** 2) * (1 - Math.min(1, Math.max(0, y - 88) / 41));
      let color = blend(shade, [255, 178, 99], haze * 0.83);
      color = blend(color, [8, 16, 40], dusk);
      box(
        base,
        x,
        y,
        1,
        1,
        rgb(color.map((v) => Math.max(0, Math.min(255, Math.round((v + random() * 2) / 3) * 3)))),
      );
    }
  }
  const stars = Array.from({ length: 200 }, () => [
    int(W),
    int(91),
    random(),
    pick(["#b7d6ff", "#ffedd6", "#fff9da"]),
  ]);
  for (const [x, y, s, col] of stars) {
    base.globalAlpha = (x < 220 ? 0.29 : 0.68) * (0.3 + s * 0.7);
    box(base, x, y, 1, 1, col);
  }
  base.globalAlpha = 1;
  // Project a tilted, banded planet and its ring plane. Draw the far arc first.
  const cx = 348,
    cy = 69,
    R = 52,
    angle = -0.309;
  const ca = Math.cos(angle),
    sa = Math.sin(angle);
  const rings = [
    [66, 68, "#e97969"],
    [71, 74, "#fb9a6f"],
    [74, 81, "#ffd088"],
    [81, 83, "#fff1b7"],
    [84, 87, "#ff935a"],
    [88, 89, "#ffdea2"],
    [94, 95, "#f68668"],
    [98, 99, "#ffc58b"],
  ];
  function ring(front) {
    for (let x = -102; x <= 102; x++)
      for (let y = -54; y <= 54; y++) {
        const u = x * ca + y * sa,
          v = -x * sa + y * ca;
        if (v > 0 !== front) continue;
        const radius = Math.hypot(u, v * 5.3);
        const band = rings.find(([a, b]) => a <= radius && radius < b);
        if (!band) continue;
        base.globalAlpha = front ? 1 : 0.68;
        box(base, cx + x, cy + y, 1, 1, band[2]);
      }
    base.globalAlpha = 1;
  }
  ring(false);
  const belts = [
    "#fff1bd",
    "#ffdb90",
    "#ffb96e",
    "#ff9052",
    "#f76a43",
    "#e14c42",
    "#c03b4a",
    "#9e3050",
    "#752853",
    "#522152",
    "#382052",
    "#26204d",
    "#201c42",
  ];
  for (let y = -R - 1; y <= R + 1; y++)
    for (let x = -R - 1; x <= R + 1; x++) {
      const rr = Math.hypot(x, y);
      if (rr > R + 1) continue;
      const z = Math.sqrt(Math.max(0, 1 - (rr / R) ** 2));
      const lat = -x * sa + y * ca + z * 9;
      const flow =
        lat + 0.85 * Math.sin(0.09 * x + lat * 0.29) + 0.6 * Math.sin(0.18 * x - lat * 0.12);
      const grain = (Math.sin(flow * 0.67) + Math.sin(flow * 0.93) + Math.sin(flow * 1.72)) * 0.21;
      const bands = grain + (Math.sin(flow * 0.33) + Math.sin(flow * 0.176)) * 0.7;
      const light = (-0.6 * x - 0.8 * y) / R + 0.27 * z;
      const shade = 5.34 - 5.45 * light + bands + (random() - 0.5) * 0.6;
      let color = belts[Math.max(0, Math.min(belts.length - 1, Math.floor(shade)))];
      if (rr > R - 0.35) color = light > -0.06 ? "#fff2af" : "#fa7857";
      else if (rr > R - 1.5 && light > 0.18) color = "#ffda89";
      box(base, cx + x, cy + y, 1, 1, color);
    }
  ring(true);
  // A small crescent and thin high-altitude clouds.
  function moon(x, y, r) {
    for (let dx = -r; dx <= r; dx++)
      for (let dy = -r; dy <= r; dy++)
        if (Math.hypot(dx, dy) <= r)
          box(base, x + dx, y + dy, 1, 1, Math.hypot(dx - 3, dy - 1) < r ? "#55315a" : "#ffce90");
  }
  moon(251, 36, 8);
  function cloud(x, y, length, color) {
    for (let j = 0; j < 18; j++) {
      const u = random();
      box(
        base,
        x + length * u,
        y - Math.floor(4 * Math.sin(Math.PI * u) * random()),
        3 + int(length * 0.34),
        1 + int(2),
        color,
      );
    }
    box(base, x - 10, y + 2, length * 0.73, 1, color);
  }
  for (const [x, y, w] of [
    [208, 85, 34],
    [293, 92, 50],
    [379, 82, 62],
    [444, 65, 49],
    [256, 105, 81],
    [100, 105, 50],
    [155, 95, 21],
    [14, 101, 37],
    [370, 103, 84],
  ]) {
    base.globalAlpha = 0.5;
    cloud(x, y, w, "#ec6c67");
    base.globalAlpha = 0.9;
    box(base, x + w * 0.24, y + 2, w * 0.51, 1, "#ffbe75");
  }
  base.globalAlpha = 1;
  // Multiple ridges give the valley depth. The right slopes catch the sunset.
  function ridge(c, points, rock, glow, roughness) {
    const skyline = [];
    let j = 0;
    for (let x = 0; x < W; x++) {
      while (x > points[j + 1][0]) j++;
      const [a, m] = points[j],
        [b, n] = points[j + 1];
      const noise =
        (Math.sin(x * 0.54) + Math.cos(x * 0.19) + Math.cos(0.99 * x) * 0.52 + random()) *
        roughness;
      const y = Math.round(m + ((n - m) * (x - a)) / (b - a) + noise);
      skyline.push(y);
      box(c, x, y, 1, H - y, rock);
      if (n < m === x < 314 && glow) {
        const depth = Math.max(0, 5 + 2 * Math.sin(x * 0.24) + 3 * Math.cos(x * 0.7) + int(4));
        box(c, x, y, 1, depth, glow);
      }
    }
    return skyline;
  }
  ridge(
    peaks,
    [
      [0, 120],
      [48, 96],
      [55, 101],
      [87, 97],
      [122, 117],
      [153, 101],
      [174, 114],
      [201, 94],
      [219, 109],
      [238, 97],
      [265, 116],
      [297, 100],
      [316, 114],
      [349, 98],
      [360, 104],
      [385, 94],
      [412, 102],
      [430, 83],
      [451, 94],
      [480, 71],
    ],
    "#984269",
    "#d4676b",
    1.15,
  );
  ridge(
    peaks,
    [
      [0, 94],
      [22, 102],
      [33, 96],
      [70, 114],
      [84, 109],
      [133, 128],
      [157, 113],
      [171, 119],
      [198, 107],
      [210, 117],
      [233, 110],
      [253, 121],
      [265, 119],
      [287, 126],
      [336, 112],
      [363, 119],
      [388, 101],
      [408, 107],
      [450, 80],
      [480, 98],
    ],
    "#4e2c62",
    "#75396a",
    0.91,
  );
  ridge(
    peaks,
    [
      [0, 105],
      [48, 118],
      [61, 113],
      [105, 128],
      [155, 119],
      [194, 129],
      [210, 124],
      [247, 131],
      [292, 127],
      [316, 131],
      [360, 124],
      [392, 116],
      [428, 113],
      [451, 101],
      [480, 91],
    ],
    "#302354",
    "#46295e",
    0.53,
  );
  for (let y = 132; y < H; y++) {
    box(peaks, 0, y, W, 1, rgb(blend([186, 76, 111], [35, 31, 77], (y - 132) / 30)));
    for (let i = 0; i < 40; i++)
      box(peaks, int(W), y, 3 + int(14), 1, pick(["#562a63", "#743268", "#a4436a"]));
  }
  function tree(c, x, y, h, col) {
    box(c, x, y - h, 1, h, col);
    for (let t = 2; t < h - 1; t++) {
      let w = Math.floor((t * 0.19 + 0.7) * (0.52 + 0.52 * random()));
      box(c, x - w, y - h + t, w * 2 + 1, 1, col);
    }
  }
  const slope = ridge(
    near,
    [
      [0, 108],
      [31, 118],
      [69, 122],
      [108, 138],
      [157, 141],
      [186, 154],
      [214, 160],
      [259, 166],
      [304, 162],
      [348, 152],
      [377, 148],
      [401, 136],
      [423, 136],
      [443, 129],
      [480, 121],
    ],
    "#151832",
    "#292046",
    0.63,
  );
  for (let x = 0; x < W; x++)
    if (random() < 0.72 && (x < 177 || x > 431))
      tree(
        near,
        x,
        slope[x] + 2,
        2 + int(6 + Math.max(0, Math.abs(x - 245) - 162) * 0.22),
        "#13162f",
      );
  // The observatory and its lit service windows.
  const night = "#0b1026",
    roof = "#241d39",
    lit = "#ffb361";
  box(near, 389, 124, 31, 14, night);
  for (let i = -13; i <= 13; i++) {
    const h = Math.round(Math.sqrt(169 - i * i));
    box(near, 405 + i, 124 - h, 1, h + 1, night);
    if (i < 0) box(near, 405 + i, 124 - h, 1, 1, "#ff9b60");
  }
  line(near, 398, 114, 390, 104, night);
  line(near, 399, 113, 391, 103, night);
  line(near, 400, 113, 392, 103, night);
  box(near, 387, 104, 5, 2, night);
  box(near, 389, 102, 5, 2, night);
  box(near, 387, 124, 34, 1, roof);
  box(near, 388, 125, 32, 1, "#513257");
  box(near, 378, 131, 17, 11, night);
  box(near, 376, 130, 18, 2, night);
  for (let x = 393; x < 417; x += 6) box(near, x, 128, 3, 2, lit);
  box(near, 383, 134, 4, 2, lit);
  line(near, 426, 134, 426, 102, night);
  line(near, 419, 136, 426, 110, night);
  line(near, 433, 136, 426, 110, night);
  for (let h = 0; h < 3; h++) box(near, 424, 107 + h * 4, 5, 1, night);
  for (let i = 0; i < 40; i++) tree(near, 444 + int(36), 140, int(46), night);
  ridge(
    near,
    [
      [0, 122],
      [48, 140],
      [83, 144],
      [116, 150],
      [150, 158],
      [177, 165],
      [287, 172],
      [332, 161],
      [370, 155],
      [399, 141],
      [430, 138],
      [467, 135],
      [480, 120],
    ],
    night,
    null,
    0.81,
  );
  for (let i = 0; i < 82; i++) {
    const x = int(159);
    tree(near, x, 143 + x * 0.17, 3 + int(30 * (1 - x / 159)), night);
  }

  function sparkle(c, x, y, brightness) {
    if (brightness < 0.15) return;
    c.globalAlpha = 0.45 * brightness;
    box(c, x - 2, y, 5, 1, "#ffe2bc");
    box(c, x, y - 2, 1, 5, "#ffe2bc");
    c.globalAlpha = brightness;
    box(c, x - 1, y, 3, 1, "#fffbe9");
    box(c, x, y - 1, 1, 3, "#fffbe9");
    c.globalAlpha = 1;
  }
  const glints = [
    [23, 24],
    [178, 18],
    [221, 54],
    [416, 22],
    [383, 12],
    [257, 71],
    [470, 56],
    [290, 24],
    [159, 79],
    [100, 10],
    [23, 87],
    [457, 14],
    [144, 109],
    [82, 94],
  ];
  const shimmer = Array.from({ length: 104 }, () => [
    int(64) - 32,
    132 + int(32),
    1 + int(11),
    random(),
  ]);
  function landscape(c, t) {
    c.drawImage(base.canvas, 0, 0);
    glints.forEach(([x, y], i) =>
      sparkle(c, x, y, 0.49 + 0.5 * Math.cos(t * tau * (2 + (i % 3)) + i * 5)),
    );
    for (let i = 0; i < 2; i++) {
      const u = ((t + 0.42 * i + 0.026) % 1) * 6;
      if (u >= 1) continue;
      const x = Math.round((i ? 468 : 309) - u * 80);
      const y = Math.round((i ? 7 : 0) + u * 39);
      for (let j = 0; j < 21; j++) {
        c.globalAlpha = Math.sin(Math.PI * u) * (1 - j / 21);
        box(c, x + j * 2, y - j, 2, 1, j < 3 ? "#fff7db" : "#ff976e");
      }
      c.globalAlpha = 1;
    }
    c.drawImage(peaks.canvas, 0, 0);
    for (const [dx, y, w, f] of shimmer) {
      const x = 308 + dx * (0.45 + 0.04 * (y - 132)) + Math.sin((f + t * 3) * tau) * 5;
      c.globalAlpha = (0.55 + 0.42 * Math.cos((t * 4 + f) * tau)) * (1 - (y - 132) / 39);
      box(c, x, y, w, 1, Math.abs(dx) < 16 ? "#ffdf86" : "#ff895e");
    }
    c.globalAlpha = 1;
    c.drawImage(near.canvas, 0, 0);
    box(c, 425, 101, 2, 2, Math.cos(t * tau * 4) > 0.59 ? "#ffdd87" : "#bb413e");
  }
  return { landscape, box, sparkle, line, W, H, tau };
})();
