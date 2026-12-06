(() => {
  "use strict";

  const ink = {
    paper: "#181817",
    dark: "#302a23",
    shadow: "#5f4b36",
    copper: "#99734d",
    brass: "#c1a16d",
    light: "#e1ca9a",
  };
  const tau = 2 * Math.PI;

  function path(ctx, d, stroke, width = 0.8, fill) {
    const shape = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(shape);
    }
  }

  function ellipse(ctx, x, y, rx, ry, color, width, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, tau);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  function engravedSun(ctx, x, y, radius) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, tau);
    ctx.clip();
    ctx.fillStyle = ink.brass;
    ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    for (let yy = -radius; yy < radius; yy += 2.4) {
      path(ctx, `M${x - radius},${y + yy}l${radius * 2},-2`, ink.shadow, 0.55);
    }
    ctx.restore();
    ellipse(ctx, x, y, radius, radius, ink.light, 0.8);
  }

  function drawProfile(ctx) {
    // Survey orbits arc above the same horizontal datum as the terrain.
    ctx.save();
    ctx.setLineDash([2, 3]);
    path(ctx, "M19 80H301 M159 15V108", ink.shadow, 0.6);
    ctx.restore();
    path(ctx, "M27 75C63 23 173 6 259 38C274 44 284 53 290 62", ink.copper, 0.72);
    path(ctx, "M35 85C71 40 149 22 221 28C251 31 273 41 284 52", ink.shadow, 0.7);
    path(ctx, "M74 95C102 63 167 33 240 21", ink.shadow, 0.75);
    engravedSun(ctx, 195, 36.5, 10.8);
    engravedSun(ctx, 221, 46.5, 6.4);

    const distant = "M24 84L45 79L57 72L64 73L76 66L80 67L91 60L98 58L109 54L121 60L129 60L134 65L147 64L160 67L169 65L179 68L192 62L205 65L217 58L228 61L236 58L243 61L255 62L264 67L277 70L296 78L296 90H24Z";
    path(ctx, distant, ink.copper, 0.85, ink.dark);
    ctx.save();
    ctx.clip(new Path2D(distant));
    for (let x = 18; x < 315; x += 4.7) {
      path(ctx, `M${x} 53l-18 25`, ink.shadow, 0.6);
    }
    ctx.restore();

    path(ctx, "M21 86L46 80L62 78L78 75L102 73L117 69L145 75L155 77L189 76L214 70L235 68L255 71L271 72L296 78L296 93H21Z", ink.brass, 0.85, ink.dark);
    path(ctx, "M29 84Q79 73 111 76T173 82T246 73Q263 71 284 77 M41 85Q82 77 111 79T176 84T247 76", ink.copper, 0.65);
    path(ctx, "M16 94Q53 81 89 82T158 89Q182 91 211 83T261 79Q277 77 305 82Q271 85 242 90T187 98Q153 98 118 94T58 95Q32 98 16 94Z", ink.brass, 0.82, ink.paper);
    path(ctx, "M24 93Q64 85 87 85T151 91T216 86T291 81 M46 93Q80 87 102 89L142 93Q172 97 208 91T267 83 M135 99Q171 104 211 98T272 89 M61 98Q87 94 115 97 M170 105Q191 106 222 100", ink.copper, 0.67);
    path(ctx, "M21 80v-4m-2 2h4 M278 32v6m-3-3h6 M55 51v4m-2-2h4", ink.brass, 0.7);
  }

  function drawProjects(ctx) {
    ctx.save();
    ctx.translate(160, 64);
    ctx.rotate(-0.17);
    ctx.save();
    ctx.setLineDash([4, 4]);
    path(ctx, "M-146 0H145", ink.shadow, 0.6);
    ctx.restore();
    path(ctx, "M-126 16v15m0-5H122m0-10v15 M-129 29l6-6 M119 29l6-6 M0 24v4", ink.copper, 0.72);
    path(ctx, "M96-19v-10h28m-28-2v6 M-120-16v-9h32", ink.shadow, 0.65);

    // Pommel, grip and control box wrap around the main cylinder.
    path(ctx, "M-127-9Q-136-6-134 0Q-136 7-127 10L-119 10L-117 7H-108V-8Z", ink.brass, 0.85, ink.dark);
    path(ctx, "M-131-7q4 7 0 15m5-17q4 9 0 18", ink.copper, 0.8);
    path(ctx, "M-119-11Q-116-14-110-14H-32L-27-11H37L41-13H85L98-10L113-8V9L96 12H40L35 10H-29L-35 13H-110Q-118 13-119 9Z", ink.light, 1.05, ink.dark);
    path(ctx, "M-116-9H-34m-82 5h82m-82 12h82 M-29-7H30m-60 3H30m-58 10H32 M44-9H83m-40 3H86m-42 14H85", ink.brass, 0.72);
    for (let x = -112; x <= -42; x += 10) {
      path(ctx, `M${x} -12l3 -2h3v26l-3 2h-3Z`, ink.copper, 0.7, ink.paper);
      path(ctx, `M${x + 2} -9v18`, ink.brass, 0.65);
    }
    path(ctx, "M-37-14h6v28h-6Zm7 2h4v24h-4Z M31-12h5v24h-5Z", ink.brass, 0.8, ink.dark);
    path(ctx, "M-17-12l3-7h31l5 6v5h-39Z", ink.brass, 0.9, ink.paper);
    path(ctx, "M-13-16h27m-24-2h19", ink.copper, 0.7);
    ellipse(ctx, 63, -12.8, 4.3, 2.4, ink.brass, 0.7, ink.dark);
    ellipse(ctx, 48, 0, 2.1, 2.1, ink.brass, 0.65);
    ellipse(ctx, 77, 0, 1.7, 1.7, ink.copper, 0.65);
    path(ctx, "M88-14l7-2h10v30H88Z M92-12v23m4-24v25", ink.copper, 0.9, ink.paper);
    path(ctx, "M102-14l27-6l5 3v5l-7 3v16l-11 6h-14Z", ink.light, 0.96, ink.dark);
    path(ctx, "M106-11l23-5m-23 10 19-5m-17 20 15-4m-4-16v16", ink.brass, 0.7);
    path(ctx, "M126-8h6v14l-6 2Zm3 0V6", ink.brass, 0.8, ink.paper);
    ctx.restore();
  }

  function drawComms(ctx) {
    ctx.save();
    ctx.setLineDash([2, 4]);
    path(ctx, "M55 107H265 M153 15V111", ink.shadow, 0.67);
    ctx.restore();
    path(ctx, "M64 106Q108 101 127 102m-26 7 33-3m42-1 29 2m5-4 22 2", ink.shadow, 0.8);
    path(ctx, "M145 72h14l21 30-7 1-21-22-24 22h-8Z", ink.brass, 0.95, ink.dark);
    path(ctx, "M150 78l-6 24h-6l9-28m10 10 9 11m-28-1 19-11 M118 103h11v3h-13Zm53 0h12v3h-12Z", ink.copper, 0.8);
    path(ctx, "M143 75l1-14 14-6 7 6-9 18Z", ink.brass, 0.95, ink.dark);
    ellipse(ctx, 150, 72, 3, 3, ink.light, 0.72, ink.dark);

    ctx.save();
    ctx.translate(163, 52);
    ctx.rotate(0.53);
    path(ctx, "M-56 0Q-40 28 0 30Q40 27 56 0Q10 10-56 0Z", ink.brass, 1.05, ink.dark);
    for (let x = -46; x <= 46; x += 11.5) {
      path(ctx, `M${x} 2Q${x * 0.72} 22 0 29`, ink.copper, 0.75);
    }
    path(ctx, "M-49 9Q0 29 49 9 M-37 20Q0 30 37 20", ink.shadow, 0.85);
    ellipse(ctx, 0, 0, 56, 8.5, ink.light, 1.05, ink.paper);
    path(ctx, "M-49 1Q0-8 49 1 M-39 3Q0-1 39 3", ink.copper, 0.67);
    path(ctx, "M-47-2l46-29 49 30 M-28 5l27-36 25 36", ink.brass, 0.86);
    path(ctx, "M-3-30v-5h5v5Z", ink.light, 0.9, ink.dark);
    path(ctx, "M-8-39q7-5 15 0m-19-5q12-8 24 0m-29-5q17-11 34 0", ink.copper, 0.78);
    ctx.restore();
    path(ctx, "M235 23v6m-3-3h6 M255 47v4m-2-2h4 M86 51v4m-2-2h4", ink.brass, 0.7);
  }

  function drawHobbies(ctx) {
    ctx.save();
    ctx.setLineDash([2, 4]);
    path(ctx, "M56 63H264 M139 12V114", ink.shadow, 0.67);
    ctx.restore();
    path(ctx, "M170 91H239Q256 91 256 76V61H205", ink.brass, 1.1);
    path(ctx, "M172 102H239Q268 102 268 76V50H203", ink.copper, 0.85);
    for (let x = 187; x < 242; x += 14) {
      path(ctx, `M${x} 94h6v5h-6Z`, ink.brass, 0.7);
    }
    ellipse(ctx, 139, 63, 48, 48, ink.copper, 1, ink.dark);
    ellipse(ctx, 139, 63, 44, 44, ink.light, 0.9, ink.paper);
    for (let index = 0; index < 5; index++) {
      const angle = index * tau / 5 - Math.PI / 2;
      const x = 139 + Math.cos(angle) * 27;
      const y = 63 + Math.sin(angle) * 27;
      ellipse(ctx, x, y, 11, 11, ink.brass, 0.9, ink.dark);
      ellipse(ctx, x, y, 8, 8, ink.shadow, 0.7);
    }
    ellipse(ctx, 139, 63, 5, 5, ink.light, 0.9, ink.dark);
    ellipse(ctx, 139, 63, 1.7, 1.7, ink.brass, 0.7);
    path(ctx, "M88 111H217 M71 29v6m-3-3h6 M221 22v6m-3-3h6", ink.copper, 0.7);
  }

  const drawings = { profile: drawProfile, projects: drawProjects, hobbies: drawHobbies, comms: drawComms };

  function render(canvas) {
    const draw = drawings[canvas.dataset.diagram];
    const ctx = canvas.getContext("2d");
    const { width, height } = canvas.getBoundingClientRect();
    if (!draw || !ctx || !width || !height) return;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    const scale = Math.min(canvas.width / 320, canvas.height / 126);
    ctx.setTransform(scale, 0, 0, scale, (canvas.width - 320 * scale) / 2, (canvas.height - 126 * scale) / 2);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    draw(ctx);
  }

  function initialize() {
    const canvases = Array.from(document.querySelectorAll("canvas[data-diagram]"));
    const redraw = () => canvases.forEach(render);
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(entries => entries.forEach(entry => render(entry.target)));
      canvases.forEach(canvas => observer.observe(canvas));
    }
    window.addEventListener("resize", redraw, { passive: true });
    redraw();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
