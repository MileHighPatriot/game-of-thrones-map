import * as T from 'three'
import { locationById } from '../data/locations'
import { depth, random } from './terrain'

const pin = locationById.winterfell
export const seat = { x: pin.x, z: depth(pin.y) }
// The parchment spreads the illustrated site pins apart for legibility.
// These targets are measured on the model relative to the same castle pin.
export const winterViews: Record<
  string,
  [x: number, z: number, lift: number, distance: number, bearing: number, tilt: number]
> = {
  winterfell: [0, 0, 6.3, 83, -0.12, 1.24],
  gate: [0, 15, 2.5, 18, -0.18, 1.38],
  'wf-keep': [11, -4, 11, 29, 0.65, 1.15],
  'wf-godswood': [-22, 0, 4.8, 23, -0.28, 1.19],
  'wf-crypts': [-0.6, -2.46, 1.35, 5.41, 0.09, 1.35],
  'wf-broken-tower': [3, -9, 10.5, 18, -2.76, 1.21],
  'wf-yard': [3.44, 10.54, 0.89, 4.24, 0.04, 1.19],
}
type Point = [number, number, number]
type Plan = [number, number]
const tau = Math.PI * 2
const stone = 0,
  timber = 1,
  slate = 2,
  snow = 3,
  glass = 4,
  iron = 5,
  bark = 6,
  leaf = 7,
  cloth = 8,
  shadow = 9,
  flame = 10,
  target = 11

// Local coordinates follow the existing keep portrait, looking in from the
// gate. Each section goes into one indexed mesh, including the cloth panels.
export function winterfell(ground: number, detail: boolean) {
  const rng = random(712)
  const positions: number[] = [],
    materials: number[] = [],
    indices: number[] = []
  const fires: number[] = [],
    chimneys: number[] = []
  const world = (x: number, y: number, z: number) => [seat.x + x, ground + y, seat.z + z]
  function face(a: Point, b: Point, c: Point, d: Point | null, kind: number, brightness = 1, u = 1, v = 1) {
    const i = positions.length / 3
    const add = (p: Point, s: number, t: number) => {
      positions.push(seat.x + p[0], ground + p[1], seat.z + p[2])
      materials.push(kind, brightness, s, t)
    }
    add(a, 0, 0)
    add(b, u, 0)
    add(c, u, v)
    indices.push(i, i + 1, i + 2)
    if (d) {
      add(d, 0, v)
      indices.push(i, i + 2, i + 3)
    }
  }
  function block(
    x: number,
    z: number,
    y: number,
    w: number,
    d: number,
    h: number,
    kind = stone,
    angle = 0,
    tone = 1,
  ) {
    const s = Math.sin(angle),
      c = Math.cos(angle)
    const corner = (i: number): Point => {
      const a = (i === 0 || i === 3 ? -w : w) / 2,
        b = (i < 2 ? -d : d) / 2
      return [x + a * c - b * s, y, z + b * c + a * s]
    }
    const top = (p: Point): Point => [p[0], p[1] + h, p[2]]
    const corners = [0, 1, 2, 3].map(corner)
    for (let i = 0; i < 4; i++) {
      const a = corners[i],
        b = corners[(i + 1) % 4]
      face(a, b, top(b), top(a), kind, tone, i % 2 ? d : w, h)
    }
    const [a, b, c1, d1] = corners.map(top)
    face(a, b, c1, d1, kind, tone, w, d)
    if (kind === timber || kind === iron)
      face(...(corners as [Point, Point, Point, Point]), kind, tone * 0.52, w, d)
  }
  function round(
    x: number,
    z: number,
    y: number,
    r: number,
    top: number,
    h: number,
    kind = stone,
    n = detail ? 40 : 24,
    tone = 1,
    hollow = 0,
  ) {
    const point = (i: number, radius: number, level: number): Point => [
      x + Math.cos((i * tau) / n) * radius,
      level,
      z + Math.sin((i * tau) / n) * radius,
    ]
    for (let i = 0; i < n; i++) {
      const a = point(i, top, y + h),
        b = point(i + 1, top, y + h)
      face(point(i, r, y), point(i + 1, r, y), b, a, kind, tone, (r * tau) / n, h)
      if (hollow) {
        face(a, b, point(i + 1, hollow, y + h), point(i, hollow, y + h), kind, tone)
        face(
          point(i, hollow, y),
          point(i + 1, hollow, y),
          point(i + 1, hollow, y + h),
          point(i, hollow, y + h),
          kind,
          0.48,
        )
      } else face(a, b, [x, y + h, z], null, kind, tone)
    }
  }
  function slit(x: number, z: number, y: number, angle: number, w = 0.19, h = 0.65, lit = true) {
    const nx = -Math.sin(angle),
      nz = Math.cos(angle)
    block(x, z, y, w + 0.13, 0.055, h + 0.11, shadow, angle)
    if (lit) {
      block(x + nx * 0.04, z + nz * 0.04, y + 0.06, w, 0.04, h, glass, angle, 0.6 + rng() * 0.4)
      fires.push(...world(x + nx * 0.08, y + h * 0.55, z + nz * 0.08))
    }
    if (detail) {
      block(x, z, y - 0.05, w + 0.25, 0.19, 0.08, stone, angle, 1.32)
      block(x, z, y + h + 0.1, w + 0.23, 0.19, 0.08, stone, angle, 1.28)
      if (w > 0.24) {
        block(x + nx * 0.07, z + nz * 0.07, y, 0.026, 0.045, h + 0.1, iron, angle)
        block(x + nx * 0.07, z + nz * 0.07, y + h * 0.61, w, 0.045, 0.033, iron, angle)
      }
    }
  }
  function flag(x: number, z: number, y: number, w: number, h: number) {
    block(x, z, y + h, w + 0.34, 0.11, 0.11, timber)
    // A row of cloth strips gives the shader enough vertices for a loose hem.
    const cols = detail ? 32 : 16,
      rows = detail ? 24 : 12
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const v = (u: number, t: number): Point => [x + (u / cols - 0.5) * w, y + (t * h) / rows, z + 0.04]
        const k = materials.length
        face(v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1), cloth)
        for (let a = k; a < materials.length; a += 4) {
          materials[a + 2] = (i + materials[a + 2]) / cols
          materials[a + 3] = (j + materials[a + 3]) / rows
        }
      }
  }
  function torch(x: number, z: number, y: number) {
    block(x, z, y - 0.8, 0.09, 0.1, 0.86, iron)
    round(x, z, y - 0.2, 0.06, 0.15, 0.2, iron, 7)
    round(x, z, y - 0.05, 0.168, 0.16, 0.066, iron, 10)
    for (let j = 0; j < 6; j++) {
      const a = (tau * j) / 6
      block(x + 0.145 * Math.cos(a), z + 0.145 * Math.sin(a), y - 0.08, 0.026, 0.023, 0.21, iron, a)
    }
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3,
        c = 0.23 * Math.cos(a),
        s = 0.23 * Math.sin(a)
      face([x - c, y, z - s], [x + c, y, z + s], [x + c, y + 0.63, z + s], [x - c, y + 0.63, z - s], flame)
    }
    fires.push(...world(x, y + 0.11, z))
  }
  function rampart([x, z]: Plan, [u, v]: Plan, h: number, w = 0.82, base = -1.6) {
    const l = Math.hypot(u - x, v - z),
      angle = Math.atan2(v - z, u - x)
    const run = (
      t: number,
      y: number,
      length: number,
      width: number,
      height: number,
      kind = stone,
      tone = 1,
    ) => block(x + (u - x) * t, z + (v - z) * t, y, length, width, height, kind, angle, tone)
    run(0.5, base, l + 0.06, w, h - base, stone, 0.88)
    run(0.5, h - 0.46, l + 0.09, w + 0.24, 0.15, stone, 1.2)
    run(0.5, h, l + 0.08, w + 0.08, 0.075, snow)
    const count = Math.ceil(l / 0.74)
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count
      run(t, h, 0.43, w * 0.92, 0.41)
      run(t, h + 0.41, 0.46, w * 0.94, 0.065, snow)
      if (i % 4 === 1) run(t, base, 0.37, w + 0.42, h - base - 0.47, stone, 0.9)
      if (detail) run(t, h - 0.71, 0.15, w + 0.21, 0.29, stone, 0.77)
    }
  }
  function wall(nodes: Plan[], h: number, w?: number, base?: number) {
    for (let i = 1; i < nodes.length; i++) rampart(nodes[i - 1], nodes[i], h, w, base)
  }
  function battlements(x: number, z: number, h: number, r: number, broken = false) {
    round(x, z, h - 0.11, r, r + 0.12, 0.26, stone, 24, 0.96, r - 0.37)
    const n = Math.round((tau * r) / 0.76)
    for (let j = 0; j < n; j++) {
      const a = (tau * j) / n,
        dx = x + (r - 0.13) * Math.cos(a),
        dz = z + (r - 0.13) * Math.sin(a)
      if (broken && j < n * 0.35) continue
      const v = broken ? 0.14 + rng() * 0.67 : 0.44
      block(dx, dz, h, 0.5, 0.46, v, stone, a + Math.PI / 2)
      block(dx, dz, h + v, 0.52, 0.5, 0.085, snow, a + Math.PI / 2)
    }
  }
  // Open circular roof lanterns, with projecting timber hoardings on corbels.
  function tier(x: number, z: number, h: number, r: number, top: number, pitch: number) {
    const eave = r + 0.44
    round(x, z, h - 0.51, r - 0.14, eave - 0.14, 0.43, timber, 32, 0.83)
    round(x, z, h - 0.12, eave, eave, 0.16, slate)
    round(x, z, h + 0.04, eave, top, pitch, snow, 40, 0.93)
    const n = Math.ceil(r * 6.1)
    if (detail)
      for (let i = 0; i < n * 3; i++) {
        const a = (tau * i) / (n * 3)
        if (Math.sin(a * 9 + x) < -0.62) continue
        const dx = x + Math.cos(a) * (eave - 0.025),
          dz = z + Math.sin(a) * (eave - 0.025)
        const frost = 0.09 + 0.31 * (Math.sin(i * 72.61 + x) * 0.5 + 0.5) ** 3
        round(dx, dz, h - frost, 0.004, 0.047, frost + 0.065, snow, 4, 0.86)
      }
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n,
        c = Math.cos(a),
        s = Math.sin(a)
      block(x + c * r, z + s * r, h - 0.7, 0.71, 0.14, 0.63, timber, a, 0.8)
      if (detail) {
        block(x + c * (r + 0.24), z + s * (r + 0.24), h - 0.22, 0.3, 0.17, 0.14, snow, a)
        block(x + c * (r + 0.16), z + s * (r + 0.16), h - 0.59, 0.48, 0.17, 0.11, iron, a)
      }
    }
  }
  function tower(x: number, z: number, h: number, r: number, roof = true, start = -1.6, broken = false) {
    round(x, z, start, r * 1.12, r, Math.min(2, h - start), stone, 32, 0.82)
    const full = h - start - 2
    if (full > 0) round(x, z, start + 2, r, r, full, stone, detail ? 40 : 24, 0.89 + rng() * 0.14)
    round(x, z, h - 0.98, r + 0.01, r + 0.1, 0.19, stone)
    round(x, z, h - 0.82, r + 0.08, r + 0.09, 0.13, stone, 24, 0.74)
    for (let j = 0; j < Math.floor((h - Math.max(0, start) - 0.1) / 2.19); j++) {
      const n = Math.max(5, Math.floor(r * 3.55))
      for (let i = 0; i < n; i++) {
        const a = ((i + (j % 2) * 0.5) * tau) / n
        slit(
          x + r * Math.cos(a),
          z + r * Math.sin(a),
          h - 1.99 - 2.19 * j,
          a - Math.PI / 2,
          0.13,
          0.52,
          rng() > 0.53,
        )
      }
    }
    if (!roof) {
      round(x, z, h - 0.015, r - 0.1, r - 0.1, 0.04, broken ? shadow : snow, 24)
      battlements(x, z, h, r, broken)
      return
    }
    const crown = r * 0.64
    tier(x, z, h, r, crown, 0.72)
    round(x, z, h + 0.72, crown, crown, 0.91, timber, 32)
    const n = Math.floor(r * 6)
    for (let j = 0; j < n; j++) {
      const a = (j * tau) / n
      block(
        x + crown * Math.cos(a),
        z + crown * Math.sin(a),
        h + 0.83,
        0.12,
        0.24,
        0.66,
        j % 5 ? shadow : glass,
        a,
      )
    }
    round(x, z, h + 1.62, crown + 0.35, crown + 0.33, 0.13, slate, 32, 1, crown * 0.67)
    round(x, z, h + 1.75, crown + 0.37, crown * 0.8, 0.18, snow, 32, 1, crown * 0.67)
    round(x, z, h + 1.63, crown * 0.66, crown * 0.66, 0.013, shadow, 28)
    for (let j = -2; j <= 2; j++) {
      const offset = j * crown * 0.23
      const width = Math.sqrt((crown * 0.69) ** 2 - offset ** 2) * 2
      block(x + offset, z, h + 1.686, 0.058, width, 0.058, timber)
      block(x, z + offset, h + 1.724, width, 0.053, 0.051, iron)
    }
  }
  function bastion(x: number, z: number, h: number, w: number) {
    block(x, z, -1, w, w, h + 1)
    block(x, z, h - 0.84, w + 0.19, w + 0.19, 0.17, stone, 0, 1.16)
    block(x, z, h - 0.63, w + 0.15, w + 0.15, 0.44, stone, 0, 0.8)
    block(x, z, h, w, w, 0.075, snow)
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const t = ((i - 1.5) * (w - 0.4)) / 3
        for (const [a, b] of [
          [t, (s * (w - 0.35)) / 2],
          [(s * (w - 0.35)) / 2, t],
        ]) {
          block(x + a, z + b, h, 0.43, 0.43, 0.5)
          block(x + a, z + b, h + 0.5, 0.46, 0.46, 0.083, snow)
        }
      }
      slit(x + s * 0.6, z + w / 2, h - 1.97, 0, 0.12, 0.59, s > 0)
      slit(x + w / 2, z + s * 0.6, h - 1.97, -Math.PI / 2, 0.12, 0.59, s < 0)
    }
  }
  function lodge(x: number, z: number, w: number, d: number, h: number, angle = 0, y = 0) {
    const c = Math.cos(angle),
      s = Math.sin(angle)
    const pt = (a: number, b: number, t: number): Point => [x + c * a - s * b, t + y, z + s * a + c * b]
    function beam(a: number, b: number, t: number, u: number, v: number, l: number, kind: number) {
      const [px, py, pz] = pt(a, b, t)
      block(px, pz, py, u, v, l, kind, angle)
    }
    beam(0, 0, -0.64, w, d, h + 0.64, stone)
    beam(0, 0, h - 0.56, w + 0.07, d + 0.08, 0.57, timber)
    const ridge = h + d * 0.44
    for (const side of [-1, 1]) {
      const b = side * (d / 2 + 0.22),
        a = w / 2 + 0.17
      face(pt(-a, b, h), pt(a, b, h), pt(a, 0, ridge), pt(-a, 0, ridge), snow, 0.92, w, d * 0.68)
      face(
        pt((side * w) / 2, -d / 2, h),
        pt((side * w) / 2, d / 2, h),
        pt((side * w) / 2, 0, ridge),
        null,
        timber,
      )
      beam(0, b, h - 0.09, w + 0.37, 0.15, 0.14, slate)
      for (let j = -w * 0.4; j < w * 0.48; j += 1.15) {
        const [px, py, pz] = pt(j, side * d * 0.5, h - 1.31)
        slit(px, pz, py, angle + (side < 0 ? Math.PI : 0), 0.31, 0.55, rng() > 0.33)
        if (detail) beam(j - 0.43, side * 0.5 * d, 0, 0.1, 0.12, h, timber)
      }
    }
    beam(0, 0, ridge - 0.08, w + 0.45, 0.16, 0.15, slate)
    beam(w * 0.28, 0.32, ridge - 0.91, 0.36, 0.38, 1.63, stone)
    beam(w * 0.28, 0.32, ridge + 0.67, 0.5, 0.52, 0.14, slate)
    chimneys.push(...world(...pt(w * 0.28, 0.32, ridge + 0.8)))
  }
  // A vaulted passage with a raised iron grille and individual arch stones.
  function gate(x: number, z: number) {
    for (const sign of [-1, 1]) {
      bastion(x + sign * 2.4, z, 5.12, 2.78)
      flag(x + sign * 2.4, z + 1.51, 1.42, 1.34, 2.48)
      block(x + sign * 1.16, z + 1.53, 1.12, 0.13, 0.49, 0.12, iron)
      block(x + sign * 1.12, z, -1, 0.36, 2.2, 3.03)
      torch(x + sign * 1.16, z + 1.7, 1.58)
    }
    const n = 17
    for (let i = 0; i < n; i++) {
      const pt = (j: number, r: number, b: number, cap = false): Point => [
        x + Math.cos((j * Math.PI) / n) * r,
        cap ? 4.06 : 1.93 + r * Math.sin((j * Math.PI) / n),
        z + b,
      ]
      for (const s of [-1, 1]) {
        const v = 1.22 * s
        face(
          pt(i, 0.95, v),
          pt(i + 1, 0.95, v),
          pt(i + 1, 1.24, v),
          pt(i, 1.24, v),
          stone,
          i === 8 ? 1.48 : 1.02 + rng() * 0.32,
        )
        face(pt(i, 1.24, v), pt(i + 1, 1.24, v), pt(i + 1, 1.24, v, true), pt(i, 1.24, v, true), stone)
      }
      face(pt(i, 0.95, -1.22), pt(i + 1, 0.95, -1.22), pt(i + 1, 0.95, 1.22), pt(i, 0.95, 1.22), stone, 0.49)
    }
    for (let i = -4; i <= 4; i++) block(x + i * 0.2, z + 0.94, 2.16, 0.055, 0.075, 0.96, iron)
    for (let i = 0; i < 3; i++) block(x, z + 0.94, 2.32 + i * 0.24, 1.95, 0.08, 0.06, iron)
    rampart([x - 1.32, z], [x + 1.32, z], 4.24, 2.32, 3.76)
    block(x, z + 1.24, 3.24, 0.5, 0.19, 0.51, stone, 0, 1.21)
  }
  // Uneven perimeter, and the second wall behind the gate yard.
  const perimeter: Plan[] = [
    [-2, 15],
    [-10, 15],
    [-11, 9],
    [-14, 5],
    [-14, -7],
    [-9, -14],
    [3, -15],
    [13, -14],
    [22, -12],
    [26, -7],
    [27, 5],
    [24, 11],
    [15, 11],
    [11, 15],
    [2, 15],
  ]
  wall(perimeter, 2.36)
  for (const i of [1, 2, 3, 4, 6, 8, 10, 11, 12]) {
    const [x, z] = perimeter[i]
    if (i === 1 || i === 12) bastion(x, z, 3.32, 1.93)
    else tower(x, z, 3.42, 1.08, i !== 4)
  }
  gate(0, 15)
  wall(
    [
      [-10, 4],
      [-8, 6],
      [-1.1, 6],
    ],
    5.1,
  )
  wall(
    [
      [1.1, 6],
      [7, 6],
      [10, 3],
      [17, 3],
      [22, -2],
      [21, -9],
      [16, -12],
      [6, -12],
    ],
    5.1,
  )
  block(0, 6, 2.66, 2.8, 1.04, 2.45)
  for (const s of [-1, 1]) {
    block(s * 1.05, 6, 0, 0.35, 1.04, 2.7)
    torch(s * 1.19, 6.62, 1.62)
  }
  // Raised keep and the dominant, staggered, three-tiered drum.
  block(13, -4, 0, 11.3, 13.9, 6.35)
  block(13, -4, 6.35, 11.6, 14.17, 0.22, snow)
  for (let i = 0; i < 6; i++) {
    const x = 8.5 + i * 1.82
    block(x, 3, 0, 0.48, 0.74, 6.37, stone, 0, 0.9)
    if (i < 5) slit(x + 0.89, 3, 4.76, 0, 0.27, 0.91)
  }
  tower(19, -2, 8.8, 2.68, false)
  tower(19.2, -8.5, 9.98, 2.42)
  tower(8.83, 1.9, 8.28, 1.86)
  round(11.3, -5.3, 6.4, 4.69, 4.69, 3.25, stone)
  tier(11.3, -5.3, 9.65, 4.82, 3.57, 1.09)
  round(10.91, -5.42, 10.5, 3.51, 3.51, 2.63, stone)
  tier(10.91, -5.42, 13.13, 3.61, 2.46, 0.92)
  tower(10.87, -5.58, 15.47, 2.22, true, 13.9)
  for (let i = 0; i < 24; i++) {
    const a = (i * tau) / 24
    for (const [x, z, y, r] of [
      [11.3, -5.3, 7.68, 4.69],
      [10.91, -5.42, 11.21, 3.51],
    ]) {
      slit(x + r * Math.cos(a), z + r * Math.sin(a), y, a - Math.PI / 2, 0.26, 0.94, rng() > 0.45)
    }
  }
  // The faceted hall on the upper terrace and the covered galleries.
  round(14.8, 0.05, 6.5, 2.52, 2.52, 3.38, stone, 8)
  round(14.8, 0.05, 9.84, 2.89, 0.3, 1.73, snow, 8)
  for (let j = 0; j < 8; j++) {
    const a = (tau * j) / 8,
      c = Math.cos(a),
      s = Math.sin(a)
    block(14.8 + c * 2.42, 0.05 + s * 2.42, 6.47, 0.46, 0.58, 3.48, stone, a)
    slit(
      14.8 + 2.33 * Math.cos(a + tau / 16),
      0.05 + 2.33 * Math.sin(a + tau / 16),
      7.45,
      a + tau / 16 - Math.PI / 2,
      0.53,
      1.48,
    )
  }
  tower(-5.74, 0.04, 8.42, 2.48)
  tower(-3.7, 5.8, 7.58, 1.8, false)
  tower(4.12, 6.02, 6.6, 2.28)
  tower(3.06, -9, 12.64, 2.13, false, -1.4, true)
  tower(-8.55, -10.5, 6.92, 1.79, false)
  lodge(-1, -4.95, 9, 4.2, 6.4)
  lodge(-10.5, -2.47, 7.35, 3.1, 3.76, Math.PI / 2)
  lodge(-4.06, -10.68, 5.84, 3, 3.45)
  lodge(5.37, -2, 5.4, 2.93, 4.89, Math.PI / 2)
  for (const [x, z, w, d, h, a] of [
    [8.64, 11, 4.22, 2.88, 2.67, 0],
    [12, 6.6, 4.45, 2.93, 2.64, 0],
    [16.55, 7.4, 3.66, 3.62, 2.76, 0],
    [21.28, 7.82, 4.59, 2.65, 2.38, 0],
    [23.6, 2, 6.4, 3.08, 3.45, 1.57],
    [23.5, -5.57, 5.82, 2.86, 4, 1.57],
    [-7.35, 10, 4.81, 2.62, 2.62, 1.57],
    [-3.71, 10.8, 2.51, 2.82, 2.48, 0],
  ])
    lodge(x, z, w, d, h, a)
  // Archery butts on oak trestles. Circular rope-bound straw faces are
  // cut from the material sheet, with depth supplied by the timber supports.
  for (let j = 0; j < 3; j++) {
    const a = 2.17 + j * 1.27
    for (const s of [-1, 1]) {
      block(a + s * 0.21, 10.16, 0, 0.1, 0.17, 1.34, timber)
      block(a + s * 0.21, 10.14, 0.018, 0.17, 0.83, 0.1, timber)
    }
    block(a, 10.16, 0.7, 1, 0.2, 0.25, timber)
    const rim = (i: number, z: number): Point => [
      a + 0.48 * Math.cos((i * tau) / 40),
      0.96 + 0.48 * Math.sin((i * tau) / 40),
      z,
    ]
    for (let i = 0; i < 40; i++) {
      face(rim(i, 10.23), rim(i + 1, 10.23), rim(i + 1, 10.48), rim(i, 10.48), timber, 1.25, 0.075, 0.25)
      face(rim(i, 10.23), rim(i + 1, 10.23), [a, 0.96, 10.23], null, timber)
    }
    face(
      [a - 0.55, 0.41, 10.49],
      [a + 0.55, 0.41, 10.49],
      [a + 0.55, 1.51, 10.49],
      [a - 0.55, 1.51, 10.49],
      target,
      1.2,
    )
    for (let i = 0; i < 2; i++) {
      const u = a + 0.24 * rng() - 0.12,
        y = 0.81 + 0.28 * rng()
      block(u, 10.83, y, 0.019, 0.69, 0.019, timber, i * 0.08)
      block(u, 11.12, y, 0.026, 0.11, 0.055, iron)
    }
  }
  for (let i = 0; i < 9; i++) {
    block(6.01, 8.47 + i * 0.65, 0, 0.11, 0.11, 0.97, timber)
  }
  block(6.01, 11.08, 0.69, 0.13, 5.32, 0.12, timber)
  // Recess the crypt portal against the south wall of the great hall.
  const cx = -0.6
  for (const s of [-1, 1]) {
    for (let k = 0; k < 7; k++)
      block(cx + s * 0.87, -2.69, k * 0.231, 0.37, 0.54, 0.224, stone, 0, 0.94 + rng() * 0.43)
    block(cx + s * 0.9, -2.62, 1.61, 0.53, 0.62, 0.13, stone)
    block(cx + s * 1.22, -2.51, 1.35, 0.11, 0.67, 0.13, iron)
    torch(cx + s * 1.22, -2.22, 1.87)
  }
  const arch = (i: number, r: number, z: number): Point => [
    cx + Math.cos((i * Math.PI) / 13) * r,
    1.72 + Math.sin((i * Math.PI) / 13) * r,
    z,
  ]
  for (let i = 0; i < 13; i++) {
    const r = i === 6 ? 1.19 : 1.07
    face(
      arch(i, 0.675, -2.42),
      arch(i + 1, 0.675, -2.42),
      arch(i + 1, r, -2.42),
      arch(i, r, -2.42),
      stone,
      0.88 + rng() * 0.47,
    )
    face(
      arch(i, 0.675, -2.42),
      arch(i + 1, 0.675, -2.42),
      arch(i + 1, 0.675, -2.87),
      arch(i, 0.675, -2.87),
      stone,
      0.46,
    )
    face(arch(i, 0.675, -2.78), arch(i + 1, 0.675, -2.78), [cx, 1.72, -2.78], null, timber, 0.74)
  }
  block(cx, -2.79, 0.01, 1.4, 0.12, 1.72, timber)
  for (let j = 0; j < 4; j++) {
    block(cx, -2.69, 0.29 + j * 0.44, 1.34, 0.08, 0.09, iron)
    for (let k = 0; k < 6; k++)
      block(cx - 0.51 + k * 0.2, -2.64, 0.32 + j * 0.44, 0.04, 0.045, 0.044, iron, 0, 2.5)
  }
  block(cx, -2.71, 0, 0.05, 0.05, 2.36, iron)
  for (let j = 0; j < 4; j++) block(cx, -2.43 + j * 0.32, -0.09, 1.86, 0.33, 0.48 - j * 0.094, stone)
  for (let i = 0; i < 15; i++) {
    const a = (tau * i) / 15
    block(cx + 0.155 * Math.cos(a), -2.58, 1.16 + 0.155 * Math.sin(a), 0.069, 0.063, 0.074, iron, 0, 1.89)
  }
  // The separate low stone enclosure around the godswood.
  const grove: Plan[] = [
    [-14, -7],
    [-20, -10],
    [-27, -8],
    [-31, -3],
    [-31, 3],
    [-26, 7],
    [-19, 8],
    [-14, 5],
  ]
  wall(grove, 1.59, 0.55)
  for (const [a, b] of grove.slice(1, -1)) round(a, b, -1, 0.77, 0.7, 3.17, stone, 10)
  // Grow tapering white limbs between rings normal to each branch.
  function branch(root: Point, tip: Point, width: number, order: number) {
    const start = new T.Vector3(...root),
      end = new T.Vector3(...tip)
    const axis = end.clone().sub(start).normalize()
    const side = axis
      .clone()
      .cross(new T.Vector3(0, 0, 1))
      .normalize()
    const up = axis.clone().cross(side)
    const ring = (at: T.Vector3, i: number, r: number): Point =>
      at
        .clone()
        .addScaledVector(side, Math.cos((i * tau) / 6) * r)
        .addScaledVector(up, Math.sin((i * tau) / 6) * r)
        .toArray()
    if (order === 3) {
      // Twist the flutes around the heart tree and flare them into the roots.
      const trunk = (i: number, j: number): Point => {
        const t = j / 16,
          angle = (i * tau) / 36 + t * 0.48
        const r =
          width *
          (1.04 -
            0.39 * t +
            0.73 * Math.exp(-12 * t) +
            0.12 * Math.sin(7 * angle + t * 3) +
            0.08 * Math.sin(11 * angle))
        return [
          root[0] - 0.25 * t + 0.1 * Math.sin(t * tau) + r * Math.cos(angle),
          tip[1] * t,
          0.12 - 0.04 * t + r * Math.sin(angle),
        ]
      }
      for (let i = 0; i < 36; i++)
        for (let j = 0; j < 16; j++) {
          face(trunk(i, j), trunk(i + 1, j), trunk(i + 1, j + 1), trunk(i, j + 1), bark)
        }
    } else {
      for (let i = 0; i < 6; i++)
        face(
          ring(start, i, width),
          ring(start, i + 1, width),
          ring(end, i + 1, width * 0.67),
          ring(end, i, width * 0.67),
          bark,
        )
    }
    if (order < 0) return
    if (order > 0) {
      for (let j = 0; j < (order === 3 ? 7 : 3); j++) {
        const a = (j + rng() * 0.91) * 2.4,
          r = order * (0.38 + rng() * 0.57)
        branch(
          tip,
          [tip[0] + Math.cos(a) * r, tip[1] + order * (0.11 + rng() * 0.94), tip[2] + Math.sin(a) * r],
          width * (order === 3 ? 0.46 : 0.58),
          order - 1,
        )
      }
    } else {
      for (let i = 0; i < (detail ? 15 : 9); i++) {
        const a = rng() * tau,
          r = Math.sqrt(rng()) * 1.25
        const x = tip[0] + Math.sin(a) * r,
          z = tip[2] + Math.cos(a) * r,
          y = tip[1] + rng() - 0.58 - 0.26 * r
        const l = 0.64 + rng() * 0.67
        const c = Math.cos(a) * l,
          s = Math.sin(a) * l
        const skew = 0.4 + rng() * 1.24
        face(
          [x - c, y, z - s],
          [x + c, y, z + s],
          [x + c + s * skew, y + 1.54 * l, z + s - c * skew],
          [x - c + s * skew, y + 1.54 * l, z - s - c * skew],
          leaf,
          0.67 + rng() * 0.43,
        )
      }
    }
  }
  branch([-22, 0, 0.12], [-22.25, 3.53, 0.08], 0.61, 3)
  for (let j = 0; j < 9; j++) {
    const a = (j * tau) / 9,
      r = 1.24 + rng() * 0.91
    const bend: Point = [-22 + 0.9 * Math.cos(a), 0.15 + rng() * 0.17, 0.1 + 0.9 * Math.sin(a)]
    branch([-22, 0.83, 0.1], bend, 0.24, -1)
    branch(bend, [-22 + Math.cos(a + 0.25) * r, -0.07, Math.sin(a + 0.25) * r], 0.16, -1)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('finish', new T.Float32BufferAttribute(materials, 4))
  geo.setIndex(indices)
  return { geo, chimneys, fires }
}
