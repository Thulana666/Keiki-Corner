/**
 * The moving parts of the seasonal effects, drawn on one transparent canvas
 * laid over the page (SeasonCanvas.jsx). Each engine keeps its own particles
 * and offers the same small set of methods:
 *
 *   resize(w, h)        the canvas size in CSS pixels
 *   step(dt)            move everything on by dt seconds
 *   draw(ctx, dt)       paint the current frame
 *   alive()             false once there is nothing left to draw
 *   push(x, y, vx, vy)  optional: the mouse moved, blow nearby particles
 *   scroll(dy)          optional: the page scrolled by dy pixels
 *   show(), burstAt()   fireworks only
 */

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ---------- Shared by snow and petals: things drifting down ---------- */

function createDrift({ density, min, max, make, paint }) {
  let w = 0;
  let h = 0;
  let items = [];
  let time = 0;
  let fadeIn = 0;

  const spawn = (atTop) => {
    const item = make(w, h);
    item.x = rand(-20, w + 20);
    item.y = atTop ? rand(-60, -10) : rand(-0.3 * h, h);
    item.pushX = 0;
    item.pushY = 0;
    return item;
  };

  return {
    resize(nw, nh) {
      const first = w === 0;
      w = nw;
      h = nh;
      const count = Math.round(clamp((w * h) / density, min, max));
      if (first) items = Array.from({ length: count }, () => spawn(false));
      else if (items.length < count) items.push(...Array.from({ length: count - items.length }, () => spawn(true)));
      else items.length = count;
    },

    step(dt) {
      time += dt;
      fadeIn = Math.min(1, fadeIn + dt / 1.6);
      // A slow breeze that comes and goes, felt more by the nearer particles
      const breeze = Math.sin(time * 0.13) * 14 + Math.sin(time * 0.41) * 6;
      const settle = Math.pow(0.12, dt); // the mouse's push dies away in about a second
      for (const p of items) {
        p.pushX *= settle;
        p.pushY *= settle;
        p.x += (breeze * (0.4 + p.depth) + Math.sin(time * p.swayF + p.phase) * p.swayA + p.pushX) * dt;
        p.y += (p.vy + p.pushY) * dt;
        p.rot += p.vrot * dt;
        p.flip += p.vflip * dt;
        if (p.y > h + 24) Object.assign(p, spawn(true));
        if (p.x < -40) p.x += w + 80;
        else if (p.x > w + 40) p.x -= w + 80;
      }
    },

    draw(ctx) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = fadeIn;
      for (const p of items) paint(ctx, p);
      ctx.globalAlpha = 1;
    },

    alive: () => true,

    push(x, y, vx, vy) {
      const reach = 130;
      for (const p of items) {
        const d = Math.hypot(p.x - x, p.y - y);
        if (d > reach) continue;
        const f = (1 - d / reach) * (0.5 + p.depth * 0.5);
        p.pushX = clamp(p.pushX + vx * 0.32 * f, -420, 420);
        p.pushY = clamp(p.pushY + vy * 0.18 * f, -160, 260);
      }
    },

    // Moving down the page moves you through the falling particles, so they
    // drift up a little, the nearer ones more.
    scroll(dy) {
      for (const p of items) {
        p.y -= dy * (0.08 + p.depth * 0.22);
        if (p.y < -30) p.y += h + 50;
        else if (p.y > h + 30) p.y -= h + 50;
      }
    },
  };
}

/* ---------- Christmas: snow ---------- */

// Each kind of flake is drawn once, large, onto a small canvas of its own
// and then stamped at every size. A soft cocoa shadow under the white is
// what lets white flakes show on the cream pages.
const SPRITE = 64;

function sprite(paint) {
  const c = document.createElement('canvas');
  c.width = SPRITE;
  c.height = SPRITE;
  paint(c.getContext('2d'));
  return c;
}

export function snowSprites() {
  const mid = SPRITE / 2;
  const disc = sprite((g) => {
    const shadow = g.createRadialGradient(mid, mid + 4, 0, mid, mid + 4, 20);
    shadow.addColorStop(0, 'rgba(72, 36, 22, 0.34)');
    shadow.addColorStop(1, 'rgba(72, 36, 22, 0)');
    g.fillStyle = shadow;
    g.fillRect(0, 0, SPRITE, SPRITE);
    const body = g.createRadialGradient(mid - 3, mid - 4, 1, mid, mid, 12);
    body.addColorStop(0, '#ffffff');
    body.addColorStop(0.7, '#fffdfb');
    body.addColorStop(1, '#efe6dd');
    g.fillStyle = body;
    g.beginPath();
    g.arc(mid, mid, 12, 0, Math.PI * 2);
    g.fill();
  });

  const crystal = sprite((g) => {
    const arms = (ctx) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        ctx.moveTo(mid, mid);
        ctx.lineTo(mid + ca * 24, mid + sa * 24);
        // Two little branches on each arm
        for (const [at, len] of [
          [13, 7],
          [19, 5],
        ]) {
          const bx = mid + ca * at;
          const by = mid + sa * at;
          for (const turn of [-0.75, 0.75]) {
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + Math.cos(a + turn) * len, by + Math.sin(a + turn) * len);
          }
        }
      }
      ctx.stroke();
    };
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.save();
    g.translate(0, 2.5);
    g.filter = 'blur(1.6px)';
    g.strokeStyle = 'rgba(72, 36, 22, 0.3)';
    g.lineWidth = 5;
    arms(g);
    g.restore();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2.6;
    arms(g);
  });

  // In the sprites, a disc's radius is 12 px and a crystal's arms 24 px of SPRITE
  return { disc, crystal, size: SPRITE };
}

export function createSnow() {
  const sprites = snowSprites();
  return createDrift({
    density: 20000,
    min: 26,
    max: 110,
    make: () => {
      const depth = Math.random();
      return {
        depth,
        r: 1.4 + depth * 2.8,
        vy: 22 + depth * 38 + rand(-4, 4),
        swayA: rand(6, 18),
        swayF: rand(0.5, 1.3),
        phase: rand(0, Math.PI * 2),
        rot: rand(0, Math.PI),
        vrot: rand(-0.6, 0.6),
        flip: 0,
        vflip: 0,
        crystal: depth > 0.5 && Math.random() < 0.4,
        alpha: 0.6 + depth * 0.4,
      };
    },
    paint: (ctx, p) => {
      const base = ctx.globalAlpha;
      ctx.globalAlpha = base * p.alpha;
      if (p.crystal) {
        // The sprite's arms are 24 of its 64 pixels long
        const size = ((p.r * 2.6) / 24) * SPRITE;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.drawImage(sprites.crystal, -size / 2, -size / 2, size, size);
        ctx.restore();
      } else {
        // The sprite's disc has a radius of 12 of its 64 pixels
        const size = (p.r / 12) * SPRITE;
        ctx.drawImage(sprites.disc, p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = base;
    },
  });
}

/* ---------- Sinhala and Tamil New Year: erabadu petals ---------- */

// The scarlet of the erabadu (coral tree) flowers that bloom for Avurudu:
// [tip, base] for the front of a petal, then its darker back.
const ERABADU = [
  ['#e4472f', '#a3161f', '#b8301f', '#7c0f17'],
  ['#d93a2b', '#951420', '#a92c22', '#6f0d15'],
  ['#ee5a36', '#b0221f', '#c23d25', '#86141a'],
];

export function createPetals() {
  return createDrift({
    density: 38000,
    min: 12,
    max: 40,
    make: () => {
      const depth = Math.random();
      return {
        depth,
        len: 12 + depth * 13,
        vy: 34 + depth * 40 + rand(-6, 6),
        swayA: rand(18, 46),
        swayF: rand(0.45, 1.05),
        phase: rand(0, Math.PI * 2),
        rot: rand(0, Math.PI * 2),
        vrot: rand(-1.4, 1.4),
        flip: rand(0, Math.PI * 2),
        vflip: rand(1.6, 3.6),
        colors: pick(ERABADU),
        alpha: 0.7 + depth * 0.3,
      };
    },
    paint: (ctx, p) => {
      // Tumbling: squeezing the width with cos() reads as the petal turning over
      const turn = Math.cos(p.flip);
      const back = turn < 0;
      const [tip, base] = back ? p.colors.slice(2) : p.colors;
      const L = p.len;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(Math.max(0.14, Math.abs(turn)), 1);
      const fill = ctx.createLinearGradient(0, -L / 2, 0, L / 2);
      fill.addColorStop(0, tip);
      fill.addColorStop(1, base);
      ctx.globalAlpha *= p.alpha;
      ctx.fillStyle = fill;
      // A long, curved petal with a pointed tip, like the erabadu's keel
      ctx.beginPath();
      ctx.moveTo(0, -L / 2);
      ctx.bezierCurveTo(L * 0.42, -L * 0.28, L * 0.34, L * 0.3, 0, L / 2);
      ctx.bezierCurveTo(-L * 0.2, L * 0.22, -L * 0.24, -L * 0.24, 0, -L / 2);
      ctx.fill();
      // The fine centre line
      ctx.strokeStyle = 'rgba(255, 220, 200, 0.35)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -L * 0.42);
      ctx.quadraticCurveTo(L * 0.1, 0, 0, L * 0.44);
      ctx.stroke();
      ctx.restore();
    },
  });
}

/* ---------- New Year: fireworks ---------- */

// Brand colours that stand out on cream, each with a lighter partner
const FIREWORK_COLOURS = [
  ['#d9a441', '#f0c870'], // gold
  ['#e9878b', '#b5525a'], // strawberry pink
  ['#77813c', '#a3ae5b'], // olive
  ['#8a4b2c', '#c07a52'], // chocolate
];
const GRAVITY = 95;
const ROCKET_GRAVITY = 230;

export function createFireworks() {
  let w = 0;
  let h = 0;
  let clock = 0;
  let queue = []; // launch times of the rockets still to go
  let rockets = [];
  let sparks = [];

  const explode = (x, y) => {
    const small = Math.min(w, h) < 600;
    const count = small ? 52 : 78;
    const speed = clamp(Math.min(w, h) * 0.34, 130, 300);
    const colours = Math.random() < 0.3 ? [...pick(FIREWORK_COLOURS), ...FIREWORK_COLOURS[0]] : pick(FIREWORK_COLOURS);
    const glitter = Math.random() < 0.4;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + rand(-0.06, 0.06);
      const v = speed * (0.4 + 0.6 * Math.sqrt(Math.random()));
      const life = rand(1.1, 1.8);
      sparks.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        life,
        left: life,
        colour: pick(colours),
        width: rand(1.4, 2.4),
        glitter,
      });
    }
    // A brief bright centre
    for (let i = 0; i < 10; i++) {
      const a = rand(0, Math.PI * 2);
      const v = rand(10, 60);
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.5, left: 0.5, colour: '#f0c870', width: 3, glitter: false });
    }
  };

  const launch = () => {
    const x = rand(w * 0.15, w * 0.85);
    const target = rand(h * 0.12, h * 0.42);
    const rise = h + 10 - target;
    rockets.push({ x, y: h + 10, vx: rand(-26, 26), vy: -Math.sqrt(2 * ROCKET_GRAVITY * rise) });
  };

  return {
    resize(nw, nh) {
      w = nw;
      h = nh;
    },

    /** About nine seconds of rockets, unevenly spaced like a real show. */
    show() {
      const count = w < 600 ? 8 : 12;
      const times = Array.from({ length: count }, (_, i) => (i === 0 ? 0.2 : rand(0.4, 8.6)));
      queue = times.map((t) => clock + t).sort((a, b) => a - b);
    },

    burstAt(x, y) {
      explode(x, y);
    },

    step(dt) {
      clock += dt;
      while (queue.length && queue[0] <= clock) {
        queue.shift();
        launch();
      }
      rockets = rockets.filter((r) => {
        r.vy += ROCKET_GRAVITY * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        // The rising trail
        sparks.push({ x: r.x, y: r.y, vx: rand(-12, 12), vy: rand(10, 40), life: 0.35, left: 0.35, colour: '#d9a441', width: 1.6, glitter: false });
        if (r.vy >= 0) {
          explode(r.x, r.y);
          return false;
        }
        return true;
      });
      const drag = Math.pow(0.32, dt);
      sparks = sparks.filter((s) => {
        s.vx *= drag;
        s.vy = s.vy * drag + GRAVITY * dt;
        s.px = s.x;
        s.py = s.y;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.left -= dt;
        return s.left > 0;
      });
    },

    draw(ctx, dt) {
      // Fade what was drawn before rather than wiping it, which leaves trails
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0, 0, 0, ${1 - Math.pow(0.000006, dt)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineCap = 'round';
      for (const s of sparks) {
        let a = Math.min(1, (s.left / s.life) * 1.4);
        if (s.glitter && s.left < s.life * 0.55 && Math.random() < 0.45) a *= 0.25;
        ctx.globalAlpha = a;
        ctx.strokeStyle = s.colour;
        ctx.lineWidth = s.width;
        ctx.beginPath();
        ctx.moveTo(s.px ?? s.x, s.py ?? s.y);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (!sparks.length && !rockets.length) ctx.clearRect(0, 0, w, h);
    },

    alive: () => queue.length > 0 || rockets.length > 0 || sparks.length > 0,
  };
}

export const ENGINES = {
  snow: createSnow,
  petals: createPetals,
  fireworks: createFireworks,
};
