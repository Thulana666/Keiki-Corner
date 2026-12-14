/**
 * Drawn cake illustrations in the Keiki Corner palette.
 *
 * Used everywhere outside the Gallery, which is the only place real photos
 * of past orders appear. Each drawing is a generic picture of a cake type,
 * not a copy of a real order.
 *
 *   <CakeArt type="ribbon-cake" />                 decorative (hidden from screen readers)
 *   <CakeArt type="ribbon-cake" title="…" />        announced as an image
 */

const C = {
  ink: '#482416',
  choc: '#71391F',
  chocSoft: '#8A4B2C',
  ganache: '#5B2E1B',
  cream: '#FFF9F2',
  ivory: '#F7F0E7',
  beige: '#E8D8C8',
  kraft: '#D8C2AC',
  pink: '#E9878B',
  pinkSoft: '#F3B7B8',
  pinkPale: '#F8D9D6',
  berry: '#B5525A',
  olive: '#77813C',
  oliveSoft: '#A7AE6C',
  butter: '#EFD3A0',
  butterDeep: '#E2BD7E',
  red: '#B23A3A', // Christmas ribbon and berries, erabadu flowers
  shadow: 'rgba(72, 36, 22, 0.09)',
};

const line = { stroke: C.ink, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' };

const f = (n) => Math.round(n * 10) / 10;
const pts = (list) => list.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');

/** Point on an ellipse at an angle in degrees (0 = right, 90 = front). */
const onEllipse = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
};

/** The side of a round tier: top ellipse centre (cx, cy), height h. */
const tierSide = (cx, cy, rx, ry, h) =>
  `M${f(cx - rx)} ${f(cy)} V${f(cy + h)} A${rx} ${ry} 0 0 0 ${f(cx + rx)} ${f(cy + h)} V${f(cy)} Z`;

/** A band running round the front of a tier, between depths y0 and y1 below the top. */
const tierBand = (cx, cy, rx, ry, y0, y1) =>
  `M${f(cx - rx)} ${f(cy + y0)} A${rx} ${ry} 0 0 0 ${f(cx + rx)} ${f(cy + y0)} V${f(cy + y1)} A${rx} ${ry} 0 0 1 ${f(cx - rx)} ${f(cy + y1)} Z`;

/** Chocolate drip hanging from the front edge of a round tier. */
function dripPath(cx, cy, rx, ry, band, drips) {
  const edge = (x) => cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
  let d = `M${f(cx - rx)} ${f(cy)} L${f(cx - rx)} ${f(cy + band)}`;
  let x = cx - rx;
  for (const { x: dx, len, w = 9 } of drips) {
    const x0 = dx - w / 2;
    const x1 = dx + w / 2;
    for (let t = x + 3; t < x0; t += 3) d += ` L${f(t)} ${f(edge(t) + band)}`;
    const yb = edge(dx) + len;
    d += ` L${f(x0)} ${f(edge(x0) + band)} L${f(x0)} ${f(yb)} A${w / 2} ${w / 2} 0 0 0 ${f(x1)} ${f(yb)} L${f(x1)} ${f(edge(x1) + band)}`;
    x = x1;
  }
  for (let t = x + 3; t < cx + rx; t += 3) d += ` L${f(t)} ${f(edge(t) + band)}`;
  return `${d} L${f(cx + rx)} ${f(cy + band)} L${f(cx + rx)} ${f(cy)} Z`;
}

function Flower({ x, y, r = 8, fill = C.pink, centre = C.cream }) {
  const petals = [0, 72, 144, 216, 288].map((deg) => onEllipse(x, y, r * 0.62, r * 0.62, deg - 90));
  return (
    <g>
      {petals.map(([px, py]) => (
        <circle key={`${f(px)}-${f(py)}`} cx={f(px)} cy={f(py)} r={f(r * 0.52)} fill={fill} {...line} strokeWidth={1.8} />
      ))}
      <circle cx={x} cy={y} r={f(r * 0.34)} fill={centre} {...line} strokeWidth={1.6} />
    </g>
  );
}

function Leaf({ x, y, rot = 0, size = 1, fill = C.olive }) {
  return (
    <path
      d="M0 0 C4 -6 12 -6 16 0 C12 6 4 6 0 0 Z"
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${size})`}
      fill={fill}
      {...line}
      strokeWidth={1.6}
    />
  );
}

function Rosette({ x, y, r = 7, fill = C.cream }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} {...line} strokeWidth={2} />
      <path
        d={`M${f(x - r * 0.45)} ${f(y + r * 0.1)} a${f(r * 0.45)} ${f(r * 0.45)} 0 1 1 ${f(r * 0.45)} ${f(r * 0.45)}`}
        fill="none"
        {...line}
        strokeWidth={1.5}
      />
    </g>
  );
}

function Plate({ cx = 120, cy = 196, rx = 92, ry = 15 }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 6} rx={rx + 8} ry={ry + 3} fill={C.shadow} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.beige} {...line} />
    </g>
  );
}

function Pearls({ cx, cy, rx, ry, from = 15, to = 165, step = 15, r = 2.4, fill = C.cream }) {
  const list = [];
  for (let a = from; a <= to; a += step) list.push(onEllipse(cx, cy, rx, ry, a));
  return (
    <g>
      {list.map(([x, y], i) => (
        <circle key={i} cx={f(x)} cy={f(y)} r={r} fill={fill} {...line} strokeWidth={1.3} />
      ))}
    </g>
  );
}

/* ---------- Cake types ---------- */

function ChocolateCake() {
  const cx = 120;
  const top = 108;
  const rx = 70;
  const ry = 15;
  const h = 76;
  const drips = [
    { x: 60, len: 24 },
    { x: 76, len: 40 },
    { x: 93, len: 20 },
    { x: 109, len: 33 },
    { x: 128, len: 44, w: 10 },
    { x: 147, len: 22 },
    { x: 163, len: 35 },
    { x: 178, len: 18, w: 8 },
  ];
  return (
    <g>
      <Plate cy={top + h + 2} />
      <path d={tierSide(cx, top, rx, ry, h)} fill={C.choc} {...line} />
      <rect x={60} y={150} width={7} height={30} rx={3.5} fill={C.chocSoft} />
      <path d={dripPath(cx, top, rx, ry, 7, drips)} fill={C.ganache} {...line} />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={C.ganache} {...line} />
      <Rosette x={78} y={104} />
      <Rosette x={98} y={98} />
      <Rosette x={142} y={98} />
      <Rosette x={162} y={104} />
      <Leaf x={104} y={112} rot={200} />
      <Leaf x={136} y={112} rot={-20} />
      <Flower x={110} y={106} r={11} />
      <Flower x={132} y={109} r={9} fill={C.pinkSoft} />
      <Flower x={121} y={96} r={8} fill={C.cream} centre={C.pink} />
    </g>
  );
}

function ButterCake() {
  const cx = 120;
  const top = 104;
  const rx = 72;
  const ry = 17;
  const h = 68;
  const [r1x, r1y] = onEllipse(cx, top, rx, ry, 58);
  const [r2x, r2y] = onEllipse(cx, top, rx, ry, 122);
  const body = `M${cx - rx} ${top} V${top + h} A${rx} ${ry} 0 0 0 ${f(r2x)} ${f(r2y + h)} L${cx} ${top + h} L${f(r1x)} ${f(r1y + h)} A${rx} ${ry} 0 0 0 ${cx + rx} ${top + h} V${top} Z`;
  const topFace = `M${f(r1x)} ${f(r1y)} A${rx} ${ry} 0 1 0 ${f(r2x)} ${f(r2y)} L${cx} ${top} Z`;
  // Layers on the cut faces: icing, crumb, filling, crumb.
  const layers = [
    [0, 6, C.cream],
    [6, 30, null],
    [30, 37, C.cream],
    [37, h, null],
  ];
  const face = (ax, ay, bx, by, crumb) =>
    layers.map(([a, b, fill]) => (
      <polygon
        key={`${ax}-${a}`}
        points={pts([
          [ax, ay + a],
          [bx, by + a],
          [bx, by + b],
          [ax, ay + b],
        ])}
        fill={fill ?? crumb}
        {...line}
        strokeWidth={1.6}
      />
    ));
  return (
    <g>
      <Plate cy={top + h + 6} rx={94} />
      <path d={body} fill={C.ivory} {...line} />
      <path d={tierBand(cx, top, rx, ry, h - 10, h - 5)} fill="none" />
      {face(r2x, r2y, cx, top, C.butter)}
      {face(cx, top, r1x, r1y, C.butterDeep)}
      <path d={topFace} fill={C.cream} {...line} />
      <Pearls cx={cx} cy={top + h} rx={rx} ry={ry} from={130} to={175} step={11} r={2.6} fill={C.pinkSoft} />
      <Pearls cx={cx} cy={top + h} rx={rx} ry={ry} from={5} to={50} step={11} r={2.6} fill={C.pinkSoft} />
      <Rosette x={66} y={100} fill={C.pinkSoft} />
      <Rosette x={88} y={92} fill={C.pinkSoft} />
      <Rosette x={120} y={89} fill={C.pinkSoft} />
      <Rosette x={152} y={92} fill={C.pinkSoft} />
      <Rosette x={174} y={100} fill={C.pinkSoft} />
    </g>
  );
}

function RibbonCake() {
  const x0 = 38;
  const x1 = 160;
  const y0 = 112;
  const h = 70;
  const dx = 36;
  const dy = -20;
  // Ribbon layers on the cut front, top to bottom.
  const stripes = [
    [0, 7, C.cream],
    [7, 25, C.pink],
    [25, 29, C.cream],
    [29, 47, C.butter],
    [47, 51, C.cream],
    [51, h, C.oliveSoft],
  ];
  return (
    <g>
      <ellipse cx={122} cy={y0 + h + 8} rx={100} ry={14} fill={C.shadow} />
      <polygon
        points={pts([
          [x0 - 10, y0 + h + 6],
          [x1 + 6, y0 + h + 6],
          [x1 + dx + 10, y0 + h + dy + 2],
          [x0 + dx - 6, y0 + h + dy + 2],
        ])}
        fill={C.beige}
        {...line}
      />
      {/* iced side */}
      <polygon
        points={pts([
          [x1, y0],
          [x1 + dx, y0 + dy],
          [x1 + dx, y0 + h + dy],
          [x1, y0 + h],
        ])}
        fill={C.ivory}
        {...line}
      />
      {/* cut front with the ribbons */}
      {stripes.map(([a, b, fill]) => (
        <rect key={a} x={x0} y={y0 + a} width={x1 - x0} height={b - a} fill={fill} {...line} strokeWidth={1.6} />
      ))}
      <rect x={x0} y={y0} width={x1 - x0} height={h} fill="none" {...line} />
      {/* iced top */}
      <polygon
        points={pts([
          [x0, y0],
          [x0 + dx, y0 + dy],
          [x1 + dx, y0 + dy],
          [x1, y0],
        ])}
        fill={C.cream}
        {...line}
      />
      <path
        d={`M${x0 + 14} ${y0 - 6} q6 -6 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0`}
        fill="none"
        stroke={C.pink}
        strokeWidth={3}
        strokeLinecap="round"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <Rosette key={i} x={x0 + dx + 8 + i * 24} y={y0 + dy + 4} r={6} fill={C.pinkSoft} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={x1 + 9 + i * 8} cy={y0 + h - 4 - i * 4.4} r={2.6} fill={C.pinkSoft} {...line} strokeWidth={1.3} />
      ))}
    </g>
  );
}

function WeddingCake() {
  const cx = 120;
  const tiers = [
    { top: 150, rx: 64, ry: 13, h: 40 },
    { top: 116, rx: 47, ry: 10, h: 34 },
    { top: 86, rx: 31, ry: 7, h: 30 },
  ];
  return (
    <g>
      <ellipse cx={cx} cy={222} rx={44} ry={7} fill={C.shadow} />
      <path d={`M104 194 L100 216 H140 L136 194 Z`} fill={C.beige} {...line} />
      <ellipse cx={cx} cy={216} rx={30} ry={6} fill={C.beige} {...line} />
      <ellipse cx={cx} cy={192} rx={82} ry={13} fill={C.beige} {...line} />
      {tiers.map(({ top, rx, ry, h }) => (
        <g key={top}>
          <path d={tierSide(cx, top, rx, ry, h)} fill={C.ivory} {...line} />
          <path d={tierBand(cx, top, rx, ry, h - 11, h - 6)} fill={C.pinkSoft} {...line} strokeWidth={1.5} />
          <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={C.cream} {...line} />
          <Pearls cx={cx} cy={top + h - 1} rx={rx} ry={ry} step={rx > 50 ? 12 : 18} r={2.3} />
        </g>
      ))}
      <Leaf x={150} y={126} rot={-30} />
      <Leaf x={92} y={166} rot={160} />
      <Leaf x={112} y={80} rot={210} size={0.9} />
      <Leaf x={127} y={80} rot={-30} size={0.9} />
      <Flower x={120} y={82} r={10} />
      <Flower x={148} y={132} r={9} />
      <Flower x={137} y={142} r={6} fill={C.pinkSoft} />
      <Flower x={96} y={172} r={10} />
      <Flower x={80} y={178} r={6} fill={C.pinkSoft} />
      <Flower x={112} y={180} r={6} fill={C.cream} centre={C.pink} />
    </g>
  );
}

/** A square tier in three-quarter view. */
function Box({ x, y, w, h, dx = 20, dy = -11, front = C.ivory, side = C.beige, top = C.cream, band = C.pinkSoft }) {
  return (
    <g>
      <polygon
        points={pts([
          [x + w, y],
          [x + w + dx, y + dy],
          [x + w + dx, y + h + dy],
          [x + w, y + h],
        ])}
        fill={side}
        {...line}
      />
      <rect x={x} y={y} width={w} height={h} fill={front} {...line} />
      {band && <rect x={x} y={y + h - 10} width={w} height={5} fill={band} {...line} strokeWidth={1.4} />}
      <polygon
        points={pts([
          [x, y],
          [x + dx, y + dy],
          [x + w + dx, y + dy],
          [x + w, y],
        ])}
        fill={top}
        {...line}
      />
    </g>
  );
}

function Pillar({ x, y0, y1 }) {
  return (
    <g>
      <rect x={x - 3.5} y={y0} width={7} height={y1 - y0} fill={C.cream} {...line} strokeWidth={1.8} />
      <rect x={x - 6} y={y0 - 1} width={12} height={4} rx={1} fill={C.beige} {...line} strokeWidth={1.5} />
      <rect x={x - 6} y={y1 - 3} width={12} height={4} rx={1} fill={C.beige} {...line} strokeWidth={1.5} />
    </g>
  );
}

function Swags({ x, y, w, count, depth = 7 }) {
  const step = w / count;
  let d = `M${x} ${y}`;
  for (let i = 0; i < count; i += 1) d += ` q${f(step / 2)} ${depth} ${f(step)} 0`;
  return (
    <g>
      <path d={d} fill="none" stroke={C.olive} strokeWidth={2.4} strokeLinecap="round" />
      {Array.from({ length: count + 1 }, (_, i) => (
        <circle key={i} cx={f(x + i * step)} cy={y} r={2.6} fill={C.cream} {...line} strokeWidth={1.3} />
      ))}
    </g>
  );
}

function WeddingStructure() {
  return (
    <g>
      <ellipse cx={124} cy={214} rx={96} ry={9} fill={C.shadow} />
      <Box x={36} y={198} w={140} h={10} dx={26} dy={-14} front={C.beige} side={C.kraft} top={C.beige} band={null} />
      {/* back pillars, then the bottom tier's top shows in front of them */}
      <Box x={50} y={150} w={112} h={44} dx={24} dy={-13} />
      <Swags x={56} y={160} w={100} count={4} />
      <Pillar x={92} y0={110} y1={138} />
      <Pillar x={150} y0={110} y1={138} />
      <Pillar x={74} y0={118} y1={146} />
      <Pillar x={132} y0={118} y1={146} />
      <Box x={70} y={86} w={76} h={36} dx={18} dy={-10} />
      <Swags x={75} y={95} w={66} count={3} depth={6} />
      <Pillar x={98} y0={58} y1={78} />
      <Pillar x={128} y0={58} y1={78} />
      <Pillar x={88} y0={64} y1={84} />
      <Pillar x={118} y0={64} y1={84} />
      <Box x={84} y={40} w={46} h={28} dx={14} dy={-8} />
      <Leaf x={103} y={32} rot={200} size={0.9} />
      <Leaf x={118} y={32} rot={-20} size={0.9} />
      <Flower x={111} y={30} r={9} />
      <Flower x={64} y={186} r={7} />
      <Flower x={162} y={176} r={6} fill={C.pinkSoft} />
    </g>
  );
}

function BentoCake() {
  const cx = 120;
  const top = 132;
  const rx = 46;
  const ry = 12;
  const h = 32;
  return (
    <g>
      <ellipse cx={cx} cy={206} rx={96} ry={9} fill={C.shadow} />
      {/* open lid */}
      <polygon points={pts([[58, 124], [182, 124], [174, 54], [66, 54]])} fill={C.kraft} {...line} />
      <polygon points={pts([[66, 118], [174, 118], [168, 62], [72, 62]])} fill={C.beige} {...line} strokeWidth={1.6} />
      {/* tray floor */}
      <polygon points={pts([[58, 124], [182, 124], [204, 186], [36, 186]])} fill={C.beige} {...line} />
      {/* cake */}
      <path d={tierSide(cx, top, rx, ry, h)} fill={C.pinkSoft} {...line} />
      <path d={tierBand(cx, top, rx, ry, h - 9, h - 5)} fill={C.cream} {...line} strokeWidth={1.4} />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={C.pinkPale} {...line} />
      <Pearls cx={cx} cy={top} rx={rx - 4} ry={ry - 2} from={-180} to={160} step={20} r={2.6} />
      <path d="M103 131 q4 -5 8 0 t8 0 t8 0 t8 0" fill="none" stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <path
        d="M120 141 c-3 -4 -9 -2 -7 3 c1 2 5 5 7 6 c2 -1 6 -4 7 -6 c2 -5 -4 -7 -7 -3 z"
        fill={C.pink}
        {...line}
        strokeWidth={1.5}
      />
      {/* tray front */}
      <polygon points={pts([[36, 186], [204, 186], [200, 200], [40, 200]])} fill={C.kraft} {...line} />
    </g>
  );
}

function Brownies() {
  // Tray floor corners: back-left, back-right, front-right, front-left.
  const q = [
    [62, 104],
    [178, 104],
    [202, 178],
    [38, 178],
  ];
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const at = (u, v) => lerp(lerp(q[0], q[1], u), lerp(q[3], q[2], u), v);
  const cells = [];
  const cols = 3;
  const rows = 2;
  const gap = 0.05;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const u0 = c / cols + gap;
      const u1 = (c + 1) / cols - gap;
      const v0 = r / rows + gap * 1.2;
      const v1 = (r + 1) / rows - gap * 0.6;
      cells.push({ id: r * cols + c, p: [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)] });
    }
  }
  const lift = 12;
  const up = ([x, y]) => [x, y - lift];
  const toppings = {
    0: (cx, cy) =>
      [-7, 0, 7].map((o, i) => (
        <ellipse key={o} cx={cx + o} cy={cy + (i % 2 ? -3 : 2)} rx={4} ry={1.8} fill={C.cream} transform={`rotate(${o * 3} ${cx + o} ${cy})`} {...line} strokeWidth={1.1} />
      )),
    1: (cx, cy) =>
      [
        [-8, -2, C.pink],
        [-2, 3, C.oliveSoft],
        [5, -3, C.cream],
        [8, 3, C.pink],
        [0, -4, C.butter],
      ].map(([ox, oy, col]) => (
        <rect key={`${ox}${oy}`} x={cx + ox - 2.5} y={cy + oy - 1} width={5} height={2.2} rx={1.1} fill={col} transform={`rotate(${ox * 8} ${cx + ox} ${cy + oy})`} />
      )),
    2: (cx, cy) => (
      <path d={`M${cx - 11} ${cy - 2} l5 4 l5 -4 l5 4 l5 -4`} fill="none" stroke={C.cream} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    ),
    3: (cx, cy) => (
      <g>
        <path d={`M${cx - 6} ${cy + 4} c-4 -8 2 -14 7 -13 c6 1 9 7 4 13 c-3 3 -8 3 -11 0 z`} fill={C.berry} {...line} strokeWidth={1.5} />
        <Leaf x={cx - 4} y={cy - 9} rot={-40} size={0.55} />
        <Leaf x={cx + 1} y={cy - 9} rot={-150} size={0.55} />
      </g>
    ),
    4: (cx, cy) =>
      [
        [-6, -2],
        [3, -4],
        [7, 2],
        [-2, 3],
      ].map(([ox, oy]) => <circle key={`${ox}${oy}`} cx={cx + ox} cy={cy + oy} r={2} fill={C.ink} />),
    5: (cx, cy) =>
      [-8, 0, 8].map((o, i) => (
        <ellipse key={o} cx={cx + o} cy={cy + (i % 2 ? 3 : -2)} rx={4} ry={1.8} fill={C.cream} transform={`rotate(${-o * 3} ${cx + o} ${cy})`} {...line} strokeWidth={1.1} />
      )),
  };
  return (
    <g>
      <ellipse cx={120} cy={200} rx={100} ry={9} fill={C.shadow} />
      {/* lid with a ribbon */}
      <polygon points={pts([[62, 104], [178, 104], [170, 38], [70, 38]])} fill={C.kraft} {...line} />
      <polygon points={pts([[114, 104], [126, 104], [124, 38], [116, 38]])} fill={C.pink} {...line} strokeWidth={1.6} />
      <path d="M120 58 c-10 -12 -24 -6 -16 4 c4 5 12 2 16 -4 z M120 58 c10 -12 24 -6 16 4 c-4 5 -12 2 -16 -4 z" fill={C.pink} {...line} strokeWidth={1.8} />
      <circle cx={120} cy={58} r={4} fill={C.berry} {...line} strokeWidth={1.6} />
      {/* tray */}
      <polygon points={pts(q)} fill={C.beige} {...line} />
      {cells.map(({ id, p }) => {
        const topFace = p.map(up);
        const [cx, cy] = [(topFace[0][0] + topFace[2][0]) / 2, (topFace[0][1] + topFace[2][1]) / 2];
        return (
          <g key={id}>
            <polygon points={pts([p[3], p[2], up(p[2]), up(p[3])])} fill={C.ganache} {...line} strokeWidth={1.8} />
            <polygon points={pts(topFace)} fill={C.choc} {...line} strokeWidth={1.8} />
            {toppings[id](cx, cy)}
          </g>
        );
      })}
      <polygon points={pts([[38, 178], [202, 178], [198, 194], [42, 194]])} fill={C.kraft} {...line} />
    </g>
  );
}

function Cupcake({ x, base = 196, scale = 1, rose = C.berry }) {
  const s = (n) => n * scale;
  const topY = base - s(46);
  const wrapper = pts([
    [x - s(32), topY],
    [x + s(32), topY],
    [x + s(24), base],
    [x - s(24), base],
  ]);
  const pleats = [-2, -1, 0, 1, 2].map((i) => [
    [x + s(i * 12.5), topY + s(3)],
    [x + s(i * 9.5), base - s(2)],
  ]);
  return (
    <g>
      <polygon points={wrapper} fill={C.pink} {...line} />
      {pleats.map(([a, b]) => (
        <line key={a[0]} x1={f(a[0])} y1={f(a[1])} x2={f(b[0])} y2={f(b[1])} stroke={C.berry} strokeWidth={1.6} strokeLinecap="round" />
      ))}
      <ellipse cx={x} cy={topY - s(2)} rx={s(38)} ry={s(12)} fill={C.cream} {...line} />
      <ellipse cx={x} cy={topY - s(14)} rx={s(30)} ry={s(11)} fill={C.cream} {...line} />
      <ellipse cx={x} cy={topY - s(25)} rx={s(20)} ry={s(9)} fill={C.cream} {...line} />
      <Leaf x={x - s(6)} y={topY - s(33)} rot={200} size={scale * 0.9} />
      <Leaf x={x + s(6)} y={topY - s(33)} rot={-20} size={scale * 0.9} />
      <circle cx={x} cy={topY - s(38)} r={s(11)} fill={rose} {...line} />
      <path
        d={`M${f(x - s(5))} ${f(topY - s(37))} a${f(s(5))} ${f(s(5))} 0 1 1 ${f(s(5))} ${f(s(5))} M${f(x - s(8))} ${f(topY - s(41))} a${f(s(9))} ${f(s(9))} 0 0 1 ${f(s(15))} ${f(s(-1))}`}
        fill="none"
        stroke={C.pinkSoft}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </g>
  );
}

function Cupcakes() {
  return (
    <g>
      <ellipse cx={122} cy={202} rx={92} ry={9} fill={C.shadow} />
      <Cupcake x={152} base={180} scale={0.86} rose={C.pink} />
      <Cupcake x={98} base={200} />
    </g>
  );
}

/* ---------- Seasonal cakes ---------- */

/** One wrapped piece of wedding cake: a small block with a ribbon over it. */
function WrappedPiece({ x, y, w = 42, h = 24, dx = 14, dy = -8, wrap = C.cream, side = C.beige, ribbon = C.pink }) {
  const rx = x + w / 2 - 2.5; // ribbon on the front
  return (
    <g>
      <polygon
        points={pts([
          [x + w, y],
          [x + w + dx, y + dy],
          [x + w + dx, y + h + dy],
          [x + w, y + h],
        ])}
        fill={side}
        {...line}
      />
      <rect x={x} y={y} width={w} height={h} rx={1.5} fill={wrap} {...line} />
      <rect x={rx} y={y} width={5} height={h} fill={ribbon} {...line} strokeWidth={1.3} />
      <polygon
        points={pts([
          [x, y],
          [x + dx, y + dy],
          [x + w + dx, y + dy],
          [x + w, y],
        ])}
        fill={wrap}
        {...line}
      />
      <polygon
        points={pts([
          [rx, y],
          [rx + dx, y + dy],
          [rx + 5 + dx, y + dy],
          [rx + 5, y],
        ])}
        fill={ribbon}
        {...line}
        strokeWidth={1.3}
      />
    </g>
  );
}

function Bow({ x, y, fill = C.berry }) {
  return (
    <g>
      <path d={`M${x} ${y} C${x - 6} ${y + 9} ${x - 9} ${y + 12} ${x - 11} ${y + 13}`} fill="none" {...line} stroke={fill} strokeWidth={2.6} />
      <path d={`M${x} ${y} C${x + 5} ${y + 9} ${x + 8} ${y + 12} ${x + 11} ${y + 12}`} fill="none" {...line} stroke={fill} strokeWidth={2.6} />
      <ellipse cx={x - 8} cy={y - 4} rx={8} ry={4.6} transform={`rotate(-18 ${x - 8} ${y - 4})`} fill={C.pink} {...line} strokeWidth={1.8} />
      <ellipse cx={x + 8} cy={y - 4} rx={8} ry={4.6} transform={`rotate(18 ${x + 8} ${y - 4})`} fill={C.pink} {...line} strokeWidth={1.8} />
      <circle cx={x} cy={y - 2} r={3.4} fill={fill} {...line} strokeWidth={1.6} />
    </g>
  );
}

/** Wrapped wedding cake pieces stacked on a plate. */
function WeddingCakePieces() {
  // Rows from the bottom up; each row sits half a piece further back.
  const size = { w: 50, h: 30, dx: 16, dy: -9 };
  const rows = [
    { y: 160, xs: [33, 87, 141] },
    { y: 126, xs: [68, 122] },
    { y: 92, xs: [103] },
  ];
  const wraps = [C.cream, C.pinkPale, C.cream];
  return (
    <g>
      <Plate rx={100} />
      {rows.map((row, r) =>
        row.xs.map((x, i) => (
          <WrappedPiece key={`${r}-${x}`} x={x} y={row.y} {...size} wrap={wraps[(r + i) % wraps.length]} />
        )),
      )}
      <Bow x={136} y={88} />
    </g>
  );
}

function HollyLeaf({ x, y, rot = 0, size = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${size})`}>
      <path
        d="M0 0 L4 -5.5 L7 -3.2 L10.5 -7 L13.5 -3.6 L17.5 -6.6 L19.5 -2.6 L24 0 L19.5 2.6 L17.5 6.6 L13.5 3.6 L10.5 7 L7 3.2 L4 5.5 Z"
        fill={C.olive}
        {...line}
        strokeWidth={1.5}
      />
      <path d="M3 0 H20" fill="none" stroke={C.ink} strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}

function ChristmasCake() {
  const cx = 120;
  const top = 106;
  const rx = 70;
  const ry = 16;
  const h = 74;
  const drips = [
    { x: 58, len: 16 },
    { x: 74, len: 28 },
    { x: 92, len: 14 },
    { x: 110, len: 24 },
    { x: 130, len: 31, w: 10 },
    { x: 150, len: 16 },
    { x: 166, len: 26 },
    { x: 180, len: 12, w: 8 },
  ];
  const bow = 180; // the bow's centre on the ribbon
  return (
    <g>
      <Plate cy={top + h + 2} />
      <path d={tierSide(cx, top, rx, ry, h)} fill={C.choc} {...line} />
      {/* ribbon round the cake, tied in a bow at the front */}
      <path d={tierBand(cx, top, rx, ry, h - 22, h - 10)} fill={C.red} {...line} strokeWidth={1.8} />
      <path d={`M${cx} ${bow} l-6 16 l5 -3 l3 5 z`} fill={C.red} {...line} strokeWidth={1.5} />
      <path d={`M${cx} ${bow} l7 15 l-5 -2 l-3 5 z`} fill={C.red} {...line} strokeWidth={1.5} />
      <path d={`M${cx} ${bow} c-6 -9 -19 -8 -17 0 c2 7 12 4 17 0 z`} fill={C.red} {...line} strokeWidth={1.6} />
      <path d={`M${cx} ${bow} c6 -9 19 -8 17 0 c-2 7 -12 4 -17 0 z`} fill={C.red} {...line} strokeWidth={1.6} />
      <circle cx={cx} cy={bow} r={3.6} fill={C.red} {...line} strokeWidth={1.6} />
      {/* white icing poured over the top */}
      <path d={dripPath(cx, top, rx, ry, 8, drips)} fill={C.cream} {...line} />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={C.cream} {...line} />
      {/* holly */}
      <HollyLeaf x={117} y={106} rot={196} size={1.2} />
      <HollyLeaf x={123} y={106} rot={-16} size={1.2} />
      <HollyLeaf x={121} y={103} rot={-112} size={0.85} />
      <circle cx={115} cy={102} r={4.6} fill={C.red} {...line} strokeWidth={1.6} />
      <circle cx={124} cy={100} r={4.6} fill={C.red} {...line} strokeWidth={1.6} />
      <circle cx={121} cy={108} r={4.6} fill={C.red} {...line} strokeWidth={1.6} />
      <circle cx={113.6} cy={100.6} r={1.3} fill={C.cream} />
      <circle cx={122.6} cy={98.6} r={1.3} fill={C.cream} />
      <circle cx={119.6} cy={106.6} r={1.3} fill={C.cream} />
    </g>
  );
}

/** Kokis, the lattice New Year sweet, standing up in the icing. */
function Kokis({ x, y, r = 14 }) {
  const loops = [0, 60, 120, 180, 240, 300].map((deg) => onEllipse(x, y, r * 0.62, r * 0.62, deg - 90));
  return (
    <g>
      {loops.map(([px, py]) => (
        <circle key={`${f(px)}-${f(py)}`} cx={f(px)} cy={f(py)} r={f(r * 0.4)} fill={C.butterDeep} {...line} strokeWidth={1.6} />
      ))}
      <circle cx={x} cy={y} r={f(r * 0.34)} fill={C.butterDeep} {...line} strokeWidth={1.6} />
      {loops.map(([px, py]) => (
        <circle key={`h${f(px)}-${f(py)}`} cx={f(px)} cy={f(py)} r={f(r * 0.15)} fill={C.cream} {...line} strokeWidth={1.2} />
      ))}
      <circle cx={x} cy={y} r={f(r * 0.13)} fill={C.cream} {...line} strokeWidth={1.2} />
    </g>
  );
}

/** A spray of erabadu (coral tree) flowers, the scarlet flower of April. */
function Erabadu({ x, y, size = 1 }) {
  const petal = 'M0 0 C3.5 -6 4.5 -14 1.5 -21 C-1.5 -15 -2.5 -7 0 0 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[-58, -34, -12, 10, 32, 56].map((deg) => (
        <path key={deg} d={petal} transform={`rotate(${deg})`} fill={C.red} {...line} strokeWidth={1.5} />
      ))}
      <ellipse cx={0} cy={1} rx={5} ry={3.4} fill={C.choc} {...line} strokeWidth={1.4} />
    </g>
  );
}

function AvuruduCake() {
  const cx = 120;
  const top = 112;
  const rx = 72;
  const ry = 17;
  const h = 66;
  return (
    <g>
      <Plate cy={top + h + 4} rx={94} />
      <path d={tierSide(cx, top, rx, ry, h)} fill={C.butter} {...line} />
      <path d={tierBand(cx, top, rx, ry, h - 26, h - 12)} fill={C.red} {...line} strokeWidth={1.8} />
      <Pearls cx={cx} cy={top + h - 19} rx={rx} ry={ry} from={12} to={168} step={13} r={2.4} />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={C.cream} {...line} />
      <Pearls cx={cx} cy={top} rx={rx - 5} ry={ry - 3} from={20} to={160} step={20} r={2.3} fill={C.red} />
      <Kokis x={82} y={96} r={15} />
      <Kokis x={158} y={96} r={15} />
      <Leaf x={118} y={114} rot={160} size={1.1} />
      <Leaf x={122} y={114} rot={20} size={1.1} />
      <Leaf x={120} y={114} rot={92} size={0.9} />
      <Erabadu x={120} y={110} size={1.15} />
    </g>
  );
}

const ART = {
  'christmas-cake': ChristmasCake,
  'avurudu-cake': AvuruduCake,
  'chocolate-cake': ChocolateCake,
  'butter-cake': ButterCake,
  'ribbon-cake': RibbonCake,
  'wedding-cake': WeddingCake,
  'wedding-cake-structure': WeddingStructure,
  'wedding-cake-pieces': WeddingCakePieces,
  'bento-cake': BentoCake,
  brownies: Brownies,
  cupcakes: Cupcakes,
};

export const artTypes = Object.keys(ART);

export default function CakeArt({ type, title, className }) {
  const Art = ART[type];
  if (!Art) return null;
  const labelled = Boolean(title);
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      {labelled && <title>{title}</title>}
      <Art />
    </svg>
  );
}
