import { type Works, type Point, tau, oak, ivory, gold, iron } from './architecture'

export function tree(k: Works, x: number, z: number, y: number, h: number, leaf = 0x5f742d) {
  const { beam, rng, face } = k
  const white = leaf === 0xb12626
  const p: Point = [x - 0.06 * h, y + h * 0.57, z]
  beam([x, y, z], p, 0.084 * h, white ? ivory : oak, 3, 0.045 * h)
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4,
      r = 0.22 * h * Math.sqrt(rng()),
      t = h * (0.7 + rng() * 0.27)
    const u = p[0] + r * Math.sin(a),
      v = z + r * Math.cos(a)
    if (i < 5) beam(p, [u, y + t * 0.93, v], h * 0.03, white ? ivory : oak, 3, h * 0.01)
    // Intersecting sprays retain translucent spaces between real leaves.
    const count = white ? (k.detail ? 65 : 36) : k.detail ? 19 : 10
    for (let j = 0; j < count; j++) {
      const b = j * 2.4 + a,
        size = h * (0.091 + rng() * 0.101),
        dx = Math.cos(b) * size,
        dz = Math.sin(b) * size
      const l = u + h * (rng() - 0.5) * 0.24,
        d = v + h * (rng() - 0.5) * 0.23,
        low = y + t * 0.76 + h * (rng() - 0.5) * 0.19
      const tilt = 0.3 + rng() * 1.16
      face(
        [l - dx, low, d - dz],
        [l + dx, low, d + dz],
        [l + dx + dz * tilt, low + 1.5 * size, d + dz - dx * tilt],
        [l - dx + dz * tilt, low + 1.5 * size, d - dz - dx * tilt],
        leaf,
        10,
      )
    }
  }
}
export function palm(k: Works, x: number, z: number, y: number, h: number) {
  const { beam, face } = k
  const end: Point = [x + h * 0.08, y + h, z]
  beam([x, y, z], end, 0.16, oak, 3, 0.105)
  for (let j = 0; j < 15; j++) {
    const t = j * 2.4,
      s = Math.sin(t),
      c = Math.cos(t)
    const p = (u: number, v: number, l: number): Point => [
      end[0] + s * u + c * v,
      end[1] + l,
      end[2] + c * u - s * v,
    ]
    const r = h * (0.27 + 0.15 * (j % 3)),
      a = p(r * 0.45, 0.23, 0.49),
      b = p(r * 0.45, -0.23, 0.49)
    face(end, a, p(r, 0, 0.21 - r * 0.43), b, j % 2 ? 0x577531 : 0x87943b, 6)
  }
}
export function ship(k: Works, x: number, z: number, y: number, s: number, angle: number, sail = 0xddd3b7) {
  const { solid, rotate, beam, face, block } = k
  rotate(x, z, angle, () => {
    solid(x, z, y - 0.3 * s, 0.67 * s, 1.04 * s, 1.05 * s, oak, 12, 3, 3.6)
    block(x, z, y + 0.69 * s, 1.45 * s, 4.57 * s, 0.1 * s, 0xa47852, 3)
    for (const f of [-1, 1])
      beam([x, y + 0.3 * s, z + 2.67 * f * s], [x, y + 1.32 * s, z + 3.82 * f * s], 0.13 * s, oak)
    beam([x, y, z], [x, y + 6.56 * s, z], 0.102 * s, oak, 3, 0.065 * s)
    beam([x - 1.87 * s, y + 5.92 * s, z], [x + 1.87 * s, y + 5.92 * s, z], 0.067 * s)
    for (let i = 0; i < 8; i++) {
      const p = (t: number, f: number): Point => [
        x + f * s * (1.79 - 0.19 * t),
        y + s * (5.89 - 4.11 * t),
        z + s * (0.06 + 0.85 * Math.sin(Math.PI * t)),
      ]
      face(p(i / 8, 1), p(i / 8, -1), p((i + 1) / 8, -1), p((i + 1) / 8, 1), sail, 7)
    }
    for (const f of [-1, 1]) beam([x, y + 6.2 * s, z], [x, y + s, z + f * 3.35 * s], 0.026 * s, iron)
    face(
      [x, y + 6.52 * s, z],
      [x, y + 6.18 * s, z],
      [x + 1.73 * s, y + 6.37 * s, z + 0.25 * s],
      null,
      0x9a2823,
      7,
    )
  })
}
// Fronts face out to sea (+Z), with the quays driven into the shelf behind.
export function quay(k: Works, x: number, z: number, y: number) {
  const { block, drum, torch } = k
  for (let i = -1; i <= 1; i++) {
    const u = x + i * 8
    block(u, z, y + 0.89, 2.4, 13, 0.39, oak, 3)
    for (let j = -2; j <= 2; j++)
      for (const f of [-1, 1]) {
        drum(u + f * 1.12, z + j * 3, y - 1, 0.16, 2.94, oak, 7, 3)
        if (j === 2) torch(u + f * 1.12, z + j * 3, y + 2.41, 0.13)
      }
    ship(k, u + 3.44, z + i * 2, y, 0.81 + i * 0.16, 0.03, i === 0 ? 0x9b4534 : ivory)
  }
  ship(k, x - 8, z + 12, y, 1.23, 1.18)
}
export function ruins(k: Works, x: number, z: number, y: number, h: number, r: number, col: number) {
  const { solid, windowAt, rng, detail, face } = k
  const n = detail ? 32 : 18
  solid(x, z, y, r * 1.24, r, h, col, n)
  for (let i = 0; i < 3; i++)
    solid(x, z, y + h * (0.16 + 0.24 * i), r * (1.24 - 0.055 * i), r * (1.24 - 0.055 * i), 0.28, col, n)
  const rim = Array.from({ length: n }, (_, i) => h * (1 + Math.sin((i * tau) / n) * 0.14 + rng() * 0.14))
  const p = (i: number, inside: boolean, top: boolean): Point => {
    const a = (i * tau) / n,
      t = top ? rim[i % n] : h * 0.69
    const rad = (inside ? 0.79 : 1) * (1.24 - (0.24 * t) / h) * r
    return [x + rad * Math.sin(a) + 0.12 * (t - h * 0.69), y + t, z + rad * Math.cos(a)]
  }
  for (let i = 0; i < n; i++) {
    for (const inner of [true, false])
      face(
        p(i, inner, false),
        p(i + 1, inner, false),
        p(i + 1, inner, true),
        p(i, inner, true),
        inner ? 0x201f1e : col,
      )
    face(p(i, false, true), p(i + 1, false, true), p(i + 1, true, true), p(i, true, true), col)
    if (i % 3 === 0)
      for (let j = 0; j < 3; j++) {
        const a = (i * tau) / n,
          t = 0.19 + j * 0.22
        windowAt(
          x + r * (1.244 - 0.24 * t) * Math.sin(a),
          z + r * (1.244 - 0.24 * t) * Math.cos(a),
          y + h * t,
          r * 0.18,
          h * 0.095,
          -a,
          false,
        )
      }
  }
}
export function arena(k: Works, x: number, z: number, y: number, r: number, col: number, broken = false) {
  const { rng, ring, box, drum, solid } = k
  drum(x, z, y - 6, r, 6.12, 0xb48c61, 36)
  for (let i = 0; i < 9; i++)
    solid(x, z, y + i * 0.28, r * (1 - i * 0.044), r * (1 - i * 0.044), 0.32, i === 8 ? 0xd0a46c : col, 36)
  // Raised seating terraces surround a recessed sandy fighting floor.
  for (let i = 0; i < 8; i++)
    for (const [j, [a, b]] of ring(x, z, r * (0.56 + i * 0.058), 36).entries()) {
      if (j % 9 === 0) continue
      box(a, b, y + 2.49, r * (0.107 + i * 0.01), r * 0.075, 0.29 + i * 0.32, col, (-j * tau) / 36)
    }
  for (const [j, [a, b]] of ring(x, z, r, 36).entries()) {
    if (broken && j % 7 < 2) continue
    const h = broken ? 3 + rng() * 6 : 5.6
    box(a, b, y, r * 0.12, 0.85, h, col, (-j * tau) / 36)
    box(a, b, y + h - 0.33, r * 0.187, 1.04, 0.48, col, (-j * tau) / 36)
    if (broken && j % 3 === 0)
      k.beam([a, y + h, b], [x + (a - x) * 0.68, y + h + 2.2, z + (b - z) * 0.68], 0.38, col, 0)
  }
}
export function arcade(k: Works, x: number, z: number, y: number, count: number, r: number, col = ivory) {
  const { arch, drum, block } = k
  for (let j = 0; j < count; j++) {
    const a = x + (j - (count - 1) / 2) * r * 2.44
    arch(a, z, y, r, r * 2.6, 0.72, col)
    for (const s of [-1, 1]) {
      drum(a + s * 1.11 * r, z, y, 0.17 * r, 2.61 * r, col, 9)
      drum(a + s * 1.11 * r, z, y + 2.39 * r, 0.25 * r, 0.21 * r, gold, 9, 5)
    }
  }
  block(x, z, y + r * 3.86 + 0.14, 2.44 * r * count + 0.39, 1.09, 0.24, col)
}
