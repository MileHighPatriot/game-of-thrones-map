import { random } from './terrain'

// Each builder writes directly into its settlement's indexed geometry. Points
// use XYZ, while plans use XZ. A course's height is relative to the local pin.
export type Point = [number, number, number]
export type Plan = [number, number]
export const tau = Math.PI * 2
export const oak = 0x73513e,
  dark = 0x312c2b,
  iron = 0x393338,
  gold = 0xd8ac5a,
  ivory = 0xe1d4bb
export const shields = [
  'north',
  'vale',
  'riverlands',
  'westerlands',
  'iron-islands',
  'crownlands',
  'reach',
  'stormlands',
  'dorne',
  'slavers-bay',
  'dothraki-sea',
  'nightswatch',
  'frey',
  'bolton',
  'baratheon-ds',
  'targaryen',
  'braavos',
  'pentos',
  'qarth',
]
export type Works = ReturnType<typeof architecture>
export function architecture(
  id: string,
  region: string,
  detail: boolean,
  ground: (x: number, z: number) => number,
  solid: (
    x: number,
    z: number,
    y: number,
    r: number,
    top: number,
    h: number,
    c: number,
    n?: number,
    kind?: number,
    aspect?: number,
  ) => void,
  block: (x: number, z: number, y: number, w: number, d: number, h: number, c: number, kind?: number) => void,
  rotate: (x: number, z: number, angle: number, build: () => void, vertical?: boolean) => void,
  face: (a: Point, b: Point, c: Point, d: Point | null, color: number, kind?: number) => void,
  flagFace: (
    a: Point,
    b: Point,
    c: Point,
    d: Point,
    index: number,
    u: number,
    v: number,
    cols: number,
    rows: number,
  ) => void,
  smoke: (x: number, y: number, z: number) => void,
  glow: (x: number, y: number, z: number) => void,
) {
  const rng = random([...id].reduce((s, c) => (s * 31 + c.charCodeAt(0)) | 0, 71))
  const sides = detail ? 24 : 16
  function box(
    x: number,
    z: number,
    y: number,
    w: number,
    d: number,
    h: number,
    col: number,
    angle = 0,
    kind = 0,
  ) {
    if (angle) rotate(x, z, angle, () => block(x, z, y, w, d, h, col, kind))
    else block(x, z, y, w, d, h, col, kind)
  }
  function beam(a: Point, b: Point, r: number, col = oak, kind = 3, tip = r) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2],
      len = Math.hypot(dx, dy, dz)
    const axis = Math.hypot(dx, dz)
    const u = axis ? dz / axis : 1,
      v = axis ? -dx / axis : 0
    const p = (o: Point, i: number, t: number): Point => {
      const s = i < 2 ? -t : t,
        f = i === 0 || i === 3 ? -t : t
      return [o[0] + s * u + (f * dy * v) / len, o[1] + (f * axis) / len, o[2] + s * v - (f * dy * u) / len]
    }
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      face(p(a, i, r), p(a, j, r), p(b, j, tip), p(b, i, tip), col, kind)
    }
    face(p(b, 0, tip), p(b, 1, tip), p(b, 2, tip), p(b, 3, tip), col, kind)
  }
  function flag(x: number, z: number, y: number, w = 1.52, house = region, angle = 0) {
    const index = shields.indexOf(house)
    if (index < 0) return
    const cols = detail ? 12 : 6,
      rows = detail ? 9 : 4
    rotate(x, z, angle, () => {
      block(x, z, y + w * 1.55, w + 0.38, 0.12, 0.11, oak, 3)
      const p = (i: number, j: number): Point => [
        x + (i / cols - 0.5) * w,
        y + w * ((j / rows) * 1.57 + 0.19 * Math.abs((2 * i) / cols - 1) * (1 - j / rows)),
        z + 0.07,
      ]
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++)
          flagFace(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), index, i, j, cols, rows)
    })
  }
  function torch(x: number, z: number, y: number, r = 0.21) {
    solid(x, z, y - r * 4, r * 0.3, r * 0.25, r * 4, iron, 7, 5)
    solid(x, z, y - r, r * 0.52, r, r, iron, 9, 5)
    solid(x, z, y, r * 0.88, 0.01, 2.5 * r, 0xffac3f, 8, 9)
    glow(x, y + r, z)
  }
  function windowAt(x: number, z: number, y: number, w: number, h: number, a = 0, lit = true) {
    const c = Math.cos(a),
      s = Math.sin(a)
    const p = (u: number, v: number): Point => [x + u * c, y + v, z + u * s]
    const col = lit ? 0xf9b45c : 0x1e1919,
      kind = lit ? 1 : 5
    face(p(-w / 2, 0), p(w / 2, 0), p(w / 2, h * 0.84), p(-w / 2, h * 0.84), col, kind)
    face(p(-w / 2, h * 0.84), p(w / 2, h * 0.84), p(0, h), null, col, kind)
    if (lit) glow(x - 0.06 * s, y + h * 0.48, z + 0.06 * c)
    if (detail && w > 0.36) {
      box(x, z, y - 0.08, w + 0.22, 0.26, 0.095, 0xa59a89, a)
      box(x - 0.03 * s, z + 0.03 * c, y, 0.033, 0.05, h * 0.93, iron, a, 5)
      box(x - 0.03 * s, z + 0.03 * c, y + h * 0.62, w, 0.05, 0.036, iron, a, 5)
    }
  }
  function drum(x: number, z: number, y: number, r: number, h: number, c: number, n = sides, kind = 0) {
    solid(x, z, y, r, r, h, c, n, kind)
  }
  function dome(x: number, z: number, y: number, r: number, h: number, c: number, kind = 5) {
    const steps = detail ? 10 : 6
    for (let i = 0; i < steps; i++) {
      const a = (i * Math.PI) / 2 / steps,
        b = ((i + 1) * Math.PI) / 2 / steps
      solid(
        x,
        z,
        y + Math.sin(a) * h,
        Math.cos(a) * r,
        Math.cos(b) * r,
        (Math.sin(b) - Math.sin(a)) * h,
        c,
        sides,
        kind,
      )
    }
    solid(x, z, y + h - 0.1, 0.13, 0.02, 0.45 + r * 0.36, gold, 7, 5)
  }
  function tower(
    x: number,
    z: number,
    y: number,
    r: number,
    h: number,
    c: number,
    roof = 0,
    n = sides,
    cap = 1.24,
  ) {
    const t = y + h
    drum(x, z, y, r, h, c, n)
    solid(x, z, y, r * 1.14, r, 0.21 * h, c, n)
    for (const [dy, rad, height] of [
      [-1.34, 1.09, 0.17],
      [-0.46, 1.08, 0.33],
      [-0.14, 1.17, 0.18],
    ])
      drum(x, z, t + dy, r * rad, height, c, n)
    const slots = Math.max(5, Math.floor(r * 3.7))
    for (let i = 0; i < slots; i++) {
      const a = (tau * i) / slots,
        dx = Math.sin(a),
        dz = Math.cos(a)
      if (!roof)
        box(
          x + r * dx,
          z + r * dz,
          t,
          Math.min(0.84, r * 0.8),
          Math.min(0.62, r * 0.51),
          Math.min(0.8, r * 0.52),
          c,
          -a,
        )
      if (detail && r > 1.45) box(x + r * dx, z + r * dz, t - 0.81, 0.21, 0.33, 0.52, c, -a)
      if (i % 2 === 0 || detail)
        for (let k = t - 2.98; k > Math.max(y + 0.7, t - 14); k -= detail ? 2.67 : 4.8) {
          windowAt(
            x + (r + 0.029) * dx,
            z + (r + 0.029) * dz,
            k,
            Math.min(0.38, r * 0.21),
            Math.min(1.1, r * 0.6),
            -a,
            rng() > 0.53,
          )
        }
    }
    if (roof) {
      solid(x, z, t, r * 1.23, r * 0.83, r * cap * 0.18, roof, n, 2)
      solid(x, z, t + r * cap * 0.18, r * 0.83, 0.04, r * cap * 0.82, roof, n, 2)
      solid(x, z, t + r * cap - 0.08, 0.091, 0.026, r * 0.28 + 0.3, gold, 6, 5)
    } else drum(x, z, t + 0.05, r * 0.83, 0.025, dark, n, 5)
  }
  function curtain(
    points: Plan[],
    y: number,
    h: number,
    d: number,
    col: number,
    crenels = true,
    closed = true,
  ) {
    for (let i = 0; i < points.length - (closed ? 0 : 1); i++) {
      const [a, b] = points[i],
        [c, f] = points[(i + 1) % points.length]
      const w = Math.hypot(c - a, f - b),
        angle = Math.atan2(f - b, c - a),
        n = Math.max(1, Math.round(w / 1.04))
      const x = (a + c) / 2,
        z = (b + f) / 2
      box(x, z, y, w + 0.23, d, h, col, angle)
      box(x, z, y + h - 0.42, w + 0.25, d + 0.27, 0.25, col, angle)
      box(x, z, y + h - 0.13, w + 0.28, d + 0.15, 0.17, col, angle)
      if (crenels)
        for (let j = 0; j < n; j++) {
          const u = (j + 0.5) / n
          box(a + (c - a) * u, b + (f - b) * u, y + h, 0.57, Math.min(0.61, d), 0.59, col, angle)
          if (j % 4 === 1 && h > 4)
            box(a + (c - a) * u, b + (f - b) * u, y, d + 0.15, d + 0.57, h - 0.39, col, angle)
        }
    }
  }
  function ring(x: number, z: number, r: number, n = 16, aspect = 1, angle = 0): Plan[] {
    return Array.from({ length: n }, (_, i) => [
      x + Math.sin((tau * i) / n + angle) * r,
      z + Math.cos((tau * i) / n + angle) * r * aspect,
    ])
  }
  // The voussoirs span an actual opening. Bridges and entrances share the
  // same arch profile, with optional recessed ironwork for a closed gate.
  function arch(
    x: number,
    z: number,
    y: number,
    r: number,
    spring: number,
    d: number,
    c: number,
    closed = false,
  ) {
    const n = detail ? 17 : 11,
      top = y + spring + r * 1.26
    const p = (i: number, k: number, side: number): Point => [
      x - Math.cos((i * Math.PI) / n) * r * k,
      y + spring + Math.sin((i * Math.PI) / n) * r * k,
      z + (side * d) / 2,
    ]
    for (let i = 0; i < n; i++) {
      face(p(i, 1, -1), p(i, 1, 1), p(i + 1, 1, 1), p(i + 1, 1, -1), c)
      for (const s of [-1, 1]) {
        const a = p(i, 1.22, s),
          b = p(i + 1, 1.22, s)
        face(a, b, [b[0], top, b[2]], [a[0], top, a[2]], c)
        face(p(i, 1, s), p(i + 1, 1, s), b, a, i % 2 ? c : 0xbba991)
      }
    }
    for (const s of [-1, 1]) block(x + s * r * 1.11, z, y, r * 0.22, d, spring, c)
    block(x, z, top, 2.46 * r, d, 0.21, c)
    if (closed) {
      block(x, z, y, 2 * r, 0.14, spring + r, dark, 3)
      for (let j = -4; j <= 4; j++)
        block(x + j * r * 0.21, z + 0.1, y, 0.054, 0.12, spring + r * 0.96, iron, 5)
      for (let j = 1; j < 4; j++) block(x, z + 0.12, y + (j * spring) / 3, 2 * r, 0.12, 0.097, iron, 5)
    }
  }
  function gate(x: number, z: number, y: number, r: number, c: number, house = region, roof = 0) {
    arch(x, z, y, r, 1.36 * r, 2.38 * r, c, true)
    for (const s of [-1, 1]) {
      const a = x + s * r * 2.02
      tower(a, z, y - 0.56, r * 1.03, 4.6 * r + 0.56, c, roof, 12)
      flag(a, z + r * 1.07, y + r * 1.52, r * 0.97, house)
      torch(x + s * r * 1.17, z + r * 1.27, y + r * 1.43, 0.15 * r)
    }
  }
  function manor(
    x: number,
    z: number,
    y: number,
    w: number,
    d: number,
    h: number,
    c: number,
    roof: number,
    angle = 0,
    wood = false,
  ) {
    rotate(x, z, angle, () => {
      block(x, z, y, w, d, h, c, wood ? 3 : 0)
      const top = y + h,
        peak = top + d * 0.44
      for (const s of [-1, 1]) {
        const end = x + (s * w) / 2
        face([end, top, z - d / 2], [end, top, z + d / 2], [end, peak, z], null, c, wood ? 3 : 0)
        const e = z + s * (d / 2 + 0.26),
          l = x - w / 2 - 0.2,
          r = x + w / 2 + 0.2
        face([l, top, e], [r, top, e], [r, peak, z], [l, peak, z], roof, 2)
        block(x, e, top - 0.14, w + 0.44, 0.14, 0.21, oak, 3)
        for (let j = 0; j < Math.floor(w / 1.52); j++) {
          const u = x + (j - (Math.floor(w / 1.52) - 1) / 2) * 1.52
          windowAt(u, z + s * (d / 2 + 0.02), top - 1.61, 0.46, 1.17, s < 0 ? Math.PI : 0, rng() > 0.36)
          if (h > 4) box(u - 0.75, z + (s * d) / 2, y, 0.19, 0.32, h - 0.13, wood ? oak : c, 0, wood ? 3 : 0)
        }
      }
      block(x, z, peak - 0.04, w + 0.51, 0.15, 0.13, roof, 2)
      block(x + w * 0.31, z, peak - d * 0.5, 0.55, 0.64, d * 0.5 + 0.82, c)
      block(x + w * 0.31, z, peak + 0.73, 0.71, 0.78, 0.19, iron, 5)
      smoke(x + w * 0.31, peak + 0.96, z)
    })
  }
  function crag(x: number, z: number, y: number, r: number, h: number, c: number, aspect = 1) {
    // Strata share their ridges across levels. Varying the run of each
    // ledge breaks up the vertical outline without moving the building pad.
    const n = detail ? 56 : 28,
      levels = detail ? 11 : 6
    const strata = random(Math.floor((x + 200) * 71 + (z + 200) * 311 + r * 77))
    const ribs = Array.from({ length: n }, () => strata() - 0.5)
    const rows: Point[][] = []
    for (let j = 0; j <= levels; j++) {
      const layer: Point[] = []
      const t = j / levels
      for (let i = 0; i < n; i++) {
        const a = (tau * i) / n
        const ridge =
          ribs[i] * 0.17 + 0.068 * Math.cos(7 * a) + 0.054 * Math.cos(3 * a + t * 2) + 0.071 * strata()
        const radius = r * (0.81 + 0.41 * (1 - t) ** 1.7 + ridge * (1.31 - 0.75 * t))
        const b = a + 0.054 * Math.cos(a * 4 + t * 2)
        layer.push([
          x + Math.sin(b) * radius,
          y + h * t + (j && j < levels ? (((strata() - 0.5) * h) / levels) * 0.84 : 0),
          z + Math.cos(b) * radius * aspect,
        ])
      }
      rows.push(layer)
    }
    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n
      for (let j = 0; j < levels; j++) {
        const a = rows[j],
          b = rows[j + 1]
        face(a[i], a[next], b[next], b[i], c, 4)
      }
      face(rows[levels][i], rows[levels][next], [x, y + h, z], null, c, 4)
    }
  }
  return {
    id,
    region,
    detail,
    rng,
    ground,
    solid,
    block,
    rotate,
    face,
    smoke,
    glow,
    box,
    beam,
    flag,
    torch,
    windowAt,
    drum,
    dome,
    tower,
    curtain,
    ring,
    arch,
    gate,
    manor,
    crag,
  }
}
