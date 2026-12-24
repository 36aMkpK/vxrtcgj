function fitCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 1;
  const h = canvas.clientHeight || 1;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function startAmbientDust(canvas, colors, reduce) {
  if (!canvas) return;
  const palette = colors && colors.length ? colors : ['#e0faff'];
  let ctx = null;
  let W = 0;
  let H = 0;
  const parts = [];
  const count = reduce ? 12 : 44;

  function resize() {
    ctx = fitCanvas(canvas);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
  }

  function spawn(p, initial) {
    p.x = Math.random() * W;
    p.y = initial ? Math.random() * H : H + 12;
    p.r = 0.7 + Math.random() * 1.9;
    p.vy = -(0.12 + Math.random() * 0.42);
    p.vx = (Math.random() - 0.5) * 0.25;
    p.tw = Math.random() * Math.PI * 2;
    p.col = palette[(Math.random() * palette.length) | 0];
    return p;
  }

  function step() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.tw += 0.05;
      p.x += p.vx;
      p.y += p.vy;
      const al = 0.3 + 0.7 * Math.abs(Math.sin(p.tw));
      ctx.globalAlpha = al;
      ctx.fillStyle = p.col;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      if (p.r > 1.4) {
        ctx.globalAlpha = al * 0.24;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (p.y < -24 || p.y > H + 24 || p.x < -24 || p.x > W + 24) {
        spawn(p, false);
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(step);
  }

  resize();
  window.addEventListener('resize', resize);
  for (let i = 0; i < count; i++) parts.push(spawn({}, true));
  requestAnimationFrame(step);
}

export function createLightning(canvas, reduce) {
  let ctx = null;
  let W = 0;
  let H = 0;
  let running = false;
  const bolts = [];
  const rings = [];

  function resize() {
    ctx = fitCanvas(canvas);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
  }

  function buildPath(x1, y1, x2, y2, jag, depth) {
    const segs = [];
    const steps = depth === 0 ? 11 : 6;
    let px = x1;
    let py = y1;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const end = i === steps;
      const nx = end ? x2 : x1 + (x2 - x1) * t + (Math.random() - 0.5) * jag * (1 - t * 0.35);
      const ny = end ? y2 : y1 + (y2 - y1) * t + (Math.random() - 0.5) * (jag * 0.22);
      segs.push([px, py, nx, ny]);
      if (depth === 0 && i > 1 && i < steps - 1 && Math.random() < 0.42) {
        const bx = nx + (Math.random() - 0.5) * jag * 1.65;
        const by = ny + 36 + Math.random() * 88;
        segs.push(...buildPath(nx, ny, bx, by, jag * 0.45, 1));
      }
      px = nx;
      py = ny;
    }
    return segs;
  }

  function strokeBolt(segs, width, color, alpha, blur) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.beginPath();
    for (let i = 0; i < segs.length; i++) {
      const [ax, ay, bx, by] = segs[i];
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
    }
    ctx.stroke();
    ctx.restore();
  }

  function step() {
    ctx.clearRect(0, 0, W, H);
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i];
      b.life++;
      const f = 1 - b.life / b.max;
      if (f <= 0) {
        bolts.splice(i, 1);
        continue;
      }
      const flicker = b.life % 3 === 0 ? 0.65 : 1;
      const a = Math.min(1, f * 1.35) * flicker;
      strokeBolt(b.segs, 14 * f + 4, '#2dcfff', a * 0.45, 28);
      strokeBolt(b.segs, 6 * f + 2, '#9ff2ff', a * 0.85, 14);
      strokeBolt(b.segs, 2.5 * f + 1, '#ffffff', a, 6);
    }

    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.life++;
      const p = r.life / r.max;
      if (p >= 1) {
        rings.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = (1 - p) * 0.9;
      ctx.strokeStyle = '#9ef4ff';
      ctx.shadowColor = '#2dcfff';
      ctx.shadowBlur = 18;
      ctx.lineWidth = Math.max(1, 5 * (1 - p));
      ctx.beginPath();
      ctx.arc(r.x, r.y, 14 + p * 74, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (bolts.length || rings.length) {
      requestAnimationFrame(step);
    } else {
      running = false;
      ctx.clearRect(0, 0, W, H);
    }
  }

  function kick() {
    if (!running) {
      running = true;
      requestAnimationFrame(step);
    }
  }

  function strike(targetX, targetY, fromX, fromY) {
    if (!canvas || reduce) return;
    if (!ctx) resize();
    const startX = fromX != null ? fromX : targetX + (Math.random() - 0.5) * 140;
    const startY = fromY != null ? fromY : -10;
    bolts.push({
      segs: buildPath(startX, startY, targetX, targetY, 64, 0),
      life: 0,
      max: 24
    });
    rings.push({ x: targetX, y: targetY, life: 0, max: 22 });
    kick();
  }

  window.addEventListener('resize', () => {
    if (ctx) resize();
  });

  return { strike };
}

export function createConfetti(canvas, colors, reduce) {
  const palette = colors && colors.length
    ? colors
    : ['#ffd75a', '#fff3c4', '#4dd8ff', '#a86bff', '#ffffff', '#ff5a9e'];
  let ctx = null;
  let W = 0;
  let H = 0;
  const parts = [];
  let running = false;

  function resize() {
    ctx = fitCanvas(canvas);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
  }

  function drawStar(r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const q = i % 2 ? r * 0.45 : r;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
    ctx.closePath();
  }

  function makePiece(x, y, vx, vy, g) {
    return {
      x, y, vx, vy, g,
      s: 5 + Math.random() * 6,
      a: Math.random() * Math.PI * 2,
      va: (Math.random() - 0.5) * 0.35,
      shape: (Math.random() * 3) | 0,
      col: palette[(Math.random() * palette.length) | 0],
      life: 0,
      max: 120 + Math.random() * 80,
      flip: Math.random() * Math.PI * 2
    };
  }

  function step() {
    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life++;
      p.vy += p.g;
      p.vx *= 0.986;
      p.vy *= 0.988;
      p.x += p.vx;
      p.y += p.vy;
      p.a += p.va;
      p.flip += 0.17;
      const f = 1 - p.life / p.max;
      if (f <= 0 || p.y > H + 40) {
        parts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.min(1, f * 1.7);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.scale(1, Math.abs(Math.cos(p.flip)) * 0.8 + 0.2);
      ctx.fillStyle = p.col;
      if (p.shape === 0) ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      else if (p.shape === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, p.s / 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawStar(p.s * 0.75);
        ctx.fill();
      }
      ctx.restore();
    }
    if (parts.length) {
      requestAnimationFrame(step);
    } else {
      running = false;
      ctx.clearRect(0, 0, W, H);
    }
  }

  function kick() {
    if (!running) {
      running = true;
      requestAnimationFrame(step);
    }
  }

  function burst(x, y, n = 80, power = 10) {
    if (!canvas) return;
    if (!ctx) resize();
    const count = reduce ? Math.min(n, 24) : n;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = power * (0.3 + Math.random());
      parts.push(
        makePiece(
          x,
          y,
          Math.cos(ang) * sp,
          Math.sin(ang) * sp - 4 - Math.random() * 4,
          0.24 + Math.random() * 0.12
        )
      );
    }
    kick();
  }

  function rain(n = 60) {
    if (!canvas) return;
    if (!ctx) resize();
    const count = reduce ? Math.min(n, 20) : n;
    for (let i = 0; i < count; i++) {
      const p = makePiece(
        Math.random() * W,
        -20 - Math.random() * H * 0.6,
        (Math.random() - 0.5) * 2,
        2 + Math.random() * 2.5,
        0.05
      );
      p.max = 260;
      parts.push(p);
    }
    kick();
  }

  window.addEventListener('resize', () => {
    if (ctx) resize();
  });

  return { burst, rain };
}
