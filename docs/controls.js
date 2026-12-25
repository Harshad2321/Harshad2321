(() => {
  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const byId = (id) => document.getElementById(id);
  const action = byId("action"),
    movie = byId("movie"),
    watch = byId("watch");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const arrows = new Set();
  const storageKey = "orbit-run-best";
  let state = "ready",
    game,
    target,
    best = 0,
    previous = 0,
    frame = 0,
    clock = 0;
  try {
    best = Number(localStorage.getItem(storageKey)) || 0;
  } catch {}
  byId("record").textContent = best;
  function display(next) {
    state = next;
    const button = {
      ready: "Start flight",
      playing: "Pause",
      paused: "Resume",
      over: "Fly again",
      demo: "Start flight",
    };
    action.textContent = button[state];
    canvas.classList.toggle("active", state === "playing");
    const stopped = state === "paused" || state === "over";
    byId("veil").hidden = !stopped;
    if (stopped) {
      byId("result").textContent = state === "paused" ? "Paused" : "Flight complete";
      byId("stats").textContent =
        game.stars +
        " " +
        (game.stars === 1 ? "star" : "stars") +
        " · " +
        game.time.toFixed(1) +
        " s";
    }
    byId("announce").textContent = stopped
      ? byId("veil").textContent
      : button[state] + " available";
    movie.hidden = state !== "demo";
    canvas.tabIndex = movie.hidden ? 0 : -1;
    watch.textContent = movie.hidden ? "Watch demo" : "Close demo";
    previous = 0;
    cancelAnimationFrame(frame);
    if (state === "playing" || state === "ready") frame = requestAnimationFrame(tick);
  }
  function change() {
    arrows.clear();
    if (state === "playing") {
      display("paused");
      return;
    }
    movie.pause();
    if (state !== "paused") {
      game = flight.start();
      target = game.y;
    }
    display("playing");
    canvas.focus({ preventScroll: true });
  }
  function tick(now) {
    const delta = previous ? Math.min(0.06, (now - previous) / 1000) : 0;
    previous = now;
    if (state === "ready") {
      clock += delta;
      flight.poster(ctx, still.matches ? 0 : clock);
      if (still.matches) return;
    } else if (state === "playing") {
      const up = arrows.has("ArrowUp") || arrows.has("w");
      const down = arrows.has("ArrowDown") || arrows.has("s");
      target = Math.min(sky.H - 9, Math.max(9, target + delta * 165 * (Number(down) - Number(up))));
      const steps = Math.max(1, Math.ceil(delta / 0.01));
      for (let i = 0; i < steps; i++) flight.step(game, delta / steps, target);
      flight.draw(ctx, game);
      if (game.stars > best) {
        best = game.stars;
        byId("record").textContent = best;
        try {
          localStorage.setItem(storageKey, best);
        } catch {}
      }
      if (game.done) {
        display("over");
        return;
      }
    }
    frame = requestAnimationFrame(tick);
  }
  function steer(event) {
    if (state !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    target = ((event.clientY - rect.top) * sky.H) / rect.height;
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (state === "demo") return;
    if (state !== "playing") change();
    canvas.setPointerCapture(e.pointerId);
    steer(e);
  });
  canvas.addEventListener("pointermove", steer);
  window.addEventListener("keydown", (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey || state === "demo") return;
    if (e.code === "Space" && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      if (!e.repeat) change();
    } else if (state === "playing" && ["ArrowUp", "ArrowDown", "w", "s"].includes(e.key)) {
      e.preventDefault();
      arrows.add(e.key);
    } else if (e.key === "Escape" && state === "playing") change();
  });
  window.addEventListener("keyup", (e) => arrows.delete(e.key));
  window.addEventListener("blur", () => {
    if (state === "playing") change();
  });
  action.addEventListener("click", change);
  watch.addEventListener("click", () => {
    if (state === "demo") {
      movie.pause();
      display(game && !game.done ? "paused" : "ready");
    } else {
      display("demo");
      movie.currentTime = 0;
      movie.play().catch(() => {}); // Native controls remain available if autoplay is disabled.
    }
  });
  still.addEventListener("change", () => {
    if (state === "ready") display("ready");
  });
  display("ready");
  if (location.hash === "#demo") watch.click();
})();
