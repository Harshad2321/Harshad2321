const flight = (() => {
  const { landscape, box, sparkle, W, H, tau } = sky;
  const cream = "#fff0cf",
    amber = "#ff9151",
    night = "#0c0f27",
    ice = "#80ebf1";
  // Letters are pixel masks, so the title has the same edges as the landscape.
  const glyphs = {
    H: [
      "1100011",
      "1100011",
      "1100011",
      "1100011",
      "1111111",
      "1100011",
      "1100011",
      "1100011",
      "1100011",
    ],
    A: [
      "0011100",
      "0110110",
      "1100011",
      "1100011",
      "1100011",
      "1111111",
      "1100011",
      "1100011",
      "1100011",
    ],
    R: [
      "1111110",
      "1100011",
      "1100011",
      "1100011",
      "1111110",
      "1101100",
      "1100110",
      "1100011",
      "1100011",
    ],
    S: [
      "0111111",
      "1100000",
      "1100000",
      "1100000",
      "0111110",
      "0000011",
      "0000011",
      "0000011",
      "1111110",
    ],
    D: [
      "1111100",
      "1100110",
      "1100011",
      "1100011",
      "1100011",
      "1100011",
      "1100011",
      "1100110",
      "1111100",
    ],
    G: [
      "0111111",
      "1100000",
      "1100000",
      "1100000",
      "1101111",
      "1100011",
      "1100011",
      "1100011",
      "0111110",
    ],
    W: [
      "1100011",
      "1100011",
      "1100011",
      "1100011",
      "1101011",
      "1101011",
      "1101011",
      "1111111",
      "0110110",
    ],
    L: [
      "1100000",
      "1100000",
      "1100000",
      "1100000",
      "1100000",
      "1100000",
      "1100000",
      "1100000",
      "1111111",
    ],
  };
  function title(c) {
    for (const [s, y] of [
      ["HARSHAD", 31],
      ["AGRAWAL", 67],
    ]) {
      for (const [offset, col] of [
        [3, "#472141"],
        [0, cream],
      ]) {
        [...s].forEach((letter, i) =>
          glyphs[letter].forEach((row, j) => {
            for (let k = 0; k < 7; k++)
              if (row[k] === "1")
                box(
                  c,
                  30 + 29 * i + Math.round(k * 3.55),
                  y + j * 3 + offset,
                  Math.round((k + 1) * 3.55) - Math.round(k * 3.55),
                  3,
                  col,
                );
          }),
        );
      }
    }
    box(c, 235, 87, 7, 7, amber);
    box(c, 30, 102, 195, 15, night);
    box(c, 32, 101, 191, 17, night);
    lettering(c, "AI/ML ENGINEER", 36, 106, cream);
    box(c, 139, 108, 3, 3, amber);
    lettering(c, "PUNE, INDIA", 150, 106, cream);
  }
  const small = {
    A: [14, 17, 17, 31, 17, 17, 17],
    I: [14, 4, 4, 4, 4, 4, 14],
    "/": [1, 1, 2, 4, 8, 16, 16],
    M: [17, 27, 21, 21, 17, 17, 17],
    L: [16, 16, 16, 16, 16, 16, 31],
    E: [31, 16, 16, 30, 16, 16, 31],
    N: [17, 25, 25, 21, 19, 19, 17],
    G: [14, 17, 16, 23, 17, 17, 14],
    R: [30, 17, 17, 30, 20, 18, 17],
    P: [30, 17, 17, 30, 16, 16, 16],
    U: [17, 17, 17, 17, 17, 17, 14],
    D: [30, 17, 17, 17, 17, 17, 30],
    ",": [0, 0, 0, 0, 0, 4, 4, 8],
  };
  function lettering(c, text, x, y, color) {
    for (const ch of text) {
      small[ch]?.forEach((row, j) => {
        for (let k = 0; k < 5; k++) if (row & (16 >> k)) box(c, x + k, y + j, 1, 1, color);
      });
      x += ch === "," ? 3 : 7;
    }
  }
  const palette = {
    "#": "#171432",
    "+": "#91394c",
    o: "#f9743e",
    O: "#ffc76b",
    "*": "#fff4d6",
    "=": "#8998cb",
    b: "#2a568d",
    c: "#62d8ea",
  };
  const ship = [
    "  ####                ",
    "  #oo*##              ",
    "   #o***#  #####      ",
    "   #+****##*cccb##    ",
    " ####******#ccbbb#    ",
    "#=ooO************o##  ",
    "#=+oooOOOO*********o##",
    " ####==========oooo+# ",
    "   #+**###########    ",
    "  #oo*#               ",
    "  ####                ",
  ];
  const rock = [
    "    ######    ",
    "  ##====++##  ",
    " #=**=++b++#  ",
    " #===++bb+++# ",
    "#==++=++++bb# ",
    "#=++++++++bb##",
    "#++bb++++bbb##",
    " #+bb+++bbb## ",
    " #++bbb++bb#  ",
    "  ##bbbb###   ",
    "    ####      ",
  ];
  function sprite(c, rows, x, y, colors) {
    rows.forEach((row, j) =>
      [...row].forEach((key, i) => {
        if (colors[key]) box(c, x + i, y + j, 1, 1, colors[key]);
      }),
    );
  }
  function rocket(c, x, y, t) {
    const fire = 11 + Math.round(3 * Math.cos(24 * tau * t));
    box(c, x - 11 - fire, y, fire, 1, "#ff5842");
    box(c, x - 8 - Math.round(fire * 0.7), y - 1, Math.round(fire * 0.7), 3, "#ff964b");
    box(c, x - 16, y, 8, 1, "#fff68b");
    for (let i = 0; i < 5; i++) {
      let u = (t * 14 + i * 0.31) % 1;
      box(
        c,
        x - 19 - 17 * u,
        y + Math.round(4 * Math.sin(i * 2.2) * u),
        2,
        1,
        i % 2 ? "#ff7b4b" : "#ffdb83",
      );
    }
    sprite(c, ship, x - 10, y - 6, palette);
  }
  function poster(c, time) {
    const t = (time / 8) % 1;
    landscape(c, t);
    const x = 270 + 8 * Math.sin(t * tau),
      y = 62 + 5 * Math.sin(t * tau * 2);
    rocket(c, Math.round(x), Math.round(y), t);
    title(c);
  }
  // Give each flight its own route. Use seed 2321 to reproduce the video.
  const start = (seed = Math.floor(Math.random() * 4294967296)) => ({
    y: 81,
    vy: 0,
    time: 0,
    stars: 0,
    distance: 0,
    seed,
    objects: [],
    next: 0,
    last: 81,
    done: false,
    particles: [],
  });
  function spawn(g) {
    g.seed = (Math.imul(1664525, g.seed) + 1013904223) >>> 0;
    const frac = g.seed / 4294967296;
    const y = Math.round(Math.max(22, Math.min(141, g.last + frac * 105 - 52)));
    g.last = y;
    g.objects.push({ x: W + 15, y, star: true });
    const gap = 35 + Math.max(0, 10 - g.time * 0.4);
    for (const direction of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const h = y + direction * (gap + 23 * i);
        if (h > 5 && h < H - 5) g.objects.push({ x: W + 18 + i * 9, y: h, star: false });
      }
    }
  }
  function step(g, dt, target) {
    if (g.done) return;
    const speed = 87 + Math.min(81, g.time * 2.35);
    g.time += dt;
    g.distance += speed * dt;
    g.next -= speed * dt;
    if (g.next <= 0) {
      spawn(g);
      g.next = 113;
    }
    g.vy += (target - g.y) * 100 * dt;
    g.vy *= Math.exp(-14 * dt);
    g.y = Math.max(9, Math.min(H - 9, g.y + g.vy * dt));
    for (const o of g.objects) {
      o.x -= speed * dt;
      if (Math.abs(o.x - 82) > 15 || Math.abs(o.y - g.y) > (o.star ? 11 : 9)) continue;
      if (o.star) {
        g.stars++;
        for (let i = 0; i < 10; i++)
          g.particles.push({
            x: o.x,
            y: o.y,
            dx: Math.cos((i * tau) / 10) * 45,
            dy: Math.sin((i * tau) / 10) * 40,
            life: 0.37,
          });
        o.x = -50;
      } else g.done = true;
    }
    g.objects = g.objects.filter((o) => o.x > -18);
    for (const p of g.particles) {
      p.x += (p.dx - speed * 0.4) * dt;
      p.y += p.dy * dt;
      p.life -= dt;
    }
    g.particles = g.particles.filter((p) => p.life > 0);
  }
  function draw(c, g) {
    const t = g.time / 8;
    landscape(c, t);
    // Switch palettes every ten stars.
    const hue = Math.floor(g.stars / 10) % 3;
    if (hue) {
      c.globalCompositeOperation = "hue";
      box(c, 0, 0, W, H, hue === 1 ? "#2cb6da" : "#a785ec");
      c.globalCompositeOperation = "source-over";
    }
    for (let i = 0; i < 20; i++) {
      const x = W - ((g.distance * (0.37 + (i % 5) * 0.23) + i * 134.2) % W);
      box(c, x, (i * 43) % H, 2 + (i % 5), 1, "#ffeed269");
    }
    for (const o of g.objects) {
      const x = Math.round(o.x),
        y = o.y;
      if (o.star) {
        for (let j = -7; j <= 7; j++) {
          const k = Math.abs(j);
          const span = k > 3 ? 1 : k > 1 ? 2 : k ? 4 : 7;
          box(c, x - span - 1, y + j, span * 2 + 3, 1, night);
          box(c, x - span, y + j, span * 2 + 1, 1, "#ffbb36");
          if (k < 4) box(c, x - (k < 1 ? 3 : 0), y + j, k < 1 ? 7 : 1, 1, "#ffffdb");
        }
        sparkle(c, x - 6, y - 6, 0.5 + 0.5 * Math.sin(g.time * 8));
      } else {
        sprite(c, rock, x - 7, y - 5, {
          "#": night,
          "+": "#96536b",
          "=": "#ec946f",
          "*": "#ffe2a5",
          b: "#4f2e58",
        });
      }
    }
    for (const p of g.particles) box(c, p.x, p.y, 2, 2, "#ffed92");
    rocket(c, 82, Math.round(g.y), t);
    box(c, 8, 7, 85, 14, night);
    c.font = "bold 9px monospace";
    c.fillStyle = cream;
    c.fillText("STARS " + String(g.stars).padStart(3, "0"), 13, 17);
    c.fillStyle = ice;
    c.fillText(Math.floor(g.time) + "s", 67, 17);
  }
  return { poster, start, step, draw };
})();
