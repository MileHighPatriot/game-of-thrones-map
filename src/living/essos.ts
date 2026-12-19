import { type Works, type Point, oak, ivory, gold, iron, tau } from './architecture'
import { arcade, arena, palm, quay, ruins, ship } from './scenery'

function pyramid(k: Works, x: number, z: number, y: number, r: number, h: number, col: number) {
  const { solid, block, beam, torch } = k
  const n = k.detail ? 42 : 24
  for (let j = 0; j < n; j++) {
    const w = r * (1 - (0.904 * j) / n)
    solid(x, z, y + (h * j) / n, w * Math.SQRT2, (w - (r * 0.82) / n) * Math.SQRT2, h / n + 0.012, col, 4)
    if (j % 6 === 0) block(x, z, y + (h * j) / n, w * 2 + 0.18, w * 2 + 0.18, 0.18, 0xb18050)
  }
  for (const d of [-1, 1]) {
    for (const s of [-1, 1]) {
      beam([x + s * r, y, z + d * r], [x + s * 0.096 * r, y + h, z + d * 0.096 * r], 0.21, 0xe2bd89, 0)
      beam(
        [x + s * 0.108 * r, y, z + d * r],
        [x + s * 0.108 * r, y + h, z + d * 0.096 * r],
        0.21,
        0x855638,
        0,
      )
    }
    for (let i = 0; i < n * 2; i++)
      block(
        x,
        z + d * r * (1 - (0.904 * i) / (2 * n)),
        y + (i * h) / (2 * n),
        r * 0.21,
        r * 0.048,
        h / (2 * n) + 0.07,
        0xe3c693,
      )
  }
  block(x, z, y + h, 0.28 * r, 0.28 * r, 0.44, gold, 5)
  for (const s of [-1, 1]) torch(x + s * 0.119 * r, z + 0.097 * r, y + h + 1.16, r * 0.016)
}
export function east(k: Works) {
  const {
    id,
    tower,
    manor,
    solid,
    flag,
    gate,
    block,
    box,
    arch,
    ring,
    rng,
    curtain,
    crag,
    smoke,
    torch,
    beam,
    dome,
    ground,
    drum,
  } = k
  const ochre = 0xcb955b,
    bronze = 0x628477
  switch (id) {
    case 'braavos': {
      // The canal separates the black and white door from the counting house.
      ship(k, 0, 10, 0, 1.51, 0.16)
      ship(k, -6, 23, 0, 0.87, 1.5, 0xb0633f)
      ship(k, -3, 16, 0, 0.73, 0.88)
      for (const s of [-1, 1]) {
        const x = s * 22
        crag(x, -8, -1, 9, 14, 0x656052)
        if (s === 1) {
          block(x, -8, 11, 14, 8, 9, ivory)
          for (let j = 0; j < 9; j++) {
            drum(x - 6.44 + 1.61 * j, -3, 13, 0.36, 7.3, ivory, 10)
            drum(x - 6.44 + 1.61 * j, -3, 19.92, 0.52, 0.47, gold, 10, 5)
          }
          block(x, -7, 20.3, 14.74, 10.01, 0.77, ivory)
          for (let j = 0; j < 13; j++) block(x, -2 + j * 0.45, 13.42 - 0.42 * j, 14, 0.61, 0.44, ivory)
          flag(x, -1.89, 16.23, 2.6)
        } else {
          block(x, -8, 12, 12, 10, 10, 0x626464)
          block(x, -8, 21.82, 12.64, 10.64, 0.69, iron)
          arch(x, -2.58, 13, 2.13, 3.92, 1.27, 0x928671, true)
          for (const d of [-1, 1]) {
            block(x + d, -2.31, 13, 1.99, 0.42, 4.39, d > 0 ? ivory : 0x241f1d, 3)
            drum(x + d * 4.92, -3, 11, 1.28, 13, 0x6d6865)
            torch(x + d * 2.93, -1.74, 15.24)
          }
        }
      }
      // Reinforced bronze greaves, helmet, raised sword and boss of the shield.
      for (const s of [-1, 1]) {
        for (let j = 0; j < 3; j++)
          solid(s * (9.8 - j * 0.8), 0, 15.8 + j * 2.34, 1.93, 1.93, 0.27, gold, 16, 5)
        beam([s * 9.94, 15.11, 1.65], [s * 7.62, 21.61, 1.91], 0.28, bronze, 5)
        beam([s * 0.18, 46.62, 2.24], [s * 1.83, 46.97, 1.89], 0.18, bronze, 5)
        beam([s * 1.91, 46.29, 1.5], [s * 1.36, 43.39, 1.98], 0.23, bronze, 5)
        for (let j = 0; j < 7; j++) {
          beam([s * 1.83, 45.03, 1.31 - j * 0.37], [s * 2.71, 41.5, 1.78 - j * 0.52], 0.27, 0x4b655b, 5)
        }
      }
      // Overlapping shoulder plates and bands of relief on the cuirass.
      for (const s of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          solid(6.22 * s, 0, 39.28 + i * 0.58, 2.58 - i * 0.24, 2.36 - i * 0.23, 0.62, bronze, 20, 5)
          drum(6.22 * s, 0, 39.28 + i * 0.58, 2.59 - i * 0.24, 0.12, gold, 20, 5)
        }
        for (let i = 0; i < 3; i++) solid(s * 1.42, 2.65, 34 + i, 1.62, 1.49, 0.88, bronze, 16, 5, 0.47)
        for (let i = 0; i < 6; i++) {
          beam(
            [s * (0.19 + i * 0.41), 39.16 + i * 0.19, 4.07],
            [s * (1.26 + i * 0.52), 40.4 + i * 0.28, 3.38],
            0.074,
            gold,
            5,
          )
        }
        beam([s * 0.29, 46.19, 2.42], [s * 1.62, 46.44, 1.97], 0.082, gold, 5)
      }
      for (let i = 0; i < 27; i++) {
        const a = (i * tau) / 27
        drum(Math.sin(a) * 4.73, Math.cos(a) * 2.94, 32.28, 0.124, 0.24, gold, 7, 5)
      }
      for (let i = 0; i < 26; i++) {
        const a = (i * tau) / 26
        beam(
          [7 + 1.43 * Math.cos(a), 35 + 1.43 * Math.sin(a), 4.64],
          [7 + 5.61 * Math.cos(a), 35 + 5.61 * Math.sin(a), 3.07],
          0.052,
          gold,
          5,
        )
      }
      for (let j = 0; j < 10; j++) {
        const r = 1.43 * Math.sin((Math.PI * (j + 0.5)) / 10)
        solid(7, 4.51, 33.54 + 0.29 * j, r, r, 0.31, bronze, 24, 5, 0.89)
      }
      break
    }
    case 'meereen': {
      pyramid(k, 0, 0, -0.54, 16.77, 31, ochre)
      for (const s of [-1, 1]) {
        const x = s * 27
        pyramid(k, x, -15, ground(x, -15) - 1, 8.1, 14, 0xaa7240)
        arcade(k, s * 9.18, 17.35, 0, 7, 0.81, 0xe0bd8d)
        flag(s * 3.06, 17.3, 1.41, 1.67)
        for (let i = 0; i < 5; i++)
          palm(k, s * (6 + i * 1.91), 20.64, ground(s * (6 + i * 1.91), 20.64), 3.5 + rng() * 2)
      }
      arena(k, -25, 13, ground(-25, 13) - 2.53, 9.91, 0xb88961)
      solid(0, 0, 30.76, 1.8, 0.22, 2.7, gold, 4, 5)
      break
    }
    case 'valyria': {
      // Split volcanic shore with drowned arcades and glowing fissures.
      for (const [x, z, h, r] of [
        [-10, -7, 30, 3.3],
        [-17, 3, 16, 2.43],
        [7, -3, 21, 3.8],
        [16, -10, 27, 2.83],
        [19, 3, 12, 2.55],
      ]) {
        crag(x, z, -2, r * 1.86, 8, 0x393438)
        ruins(k, x, z, 5, h, r, 0x4c4444)
        for (let j = 0; j < 3; j++) smoke(x + rng() * 3, 6 + rng() * 9, z)
      }
      for (let j = 0; j < 6; j++) if (j !== 2) arch(-14 + 5.86 * j, 5, -2, 2.4, 9, 2.67, 0x524541)
      for (let j = 0; j < 122; j++) {
        const x = rng() * 56 - 28,
          z = rng() * 43 - 24
        if (Math.abs(x) < 4) continue
        solid(x, z, -2, rng() * 2.92, 0.28, 2 + rng() * 6, 0x3d3936, 6, 4)
        if (j % 9 === 0) torch(x, z, 4, 0.38)
      }
      break
    }
    case 'qarth': {
      for (const [i, r] of [13, 18, 23].entries()) {
        const c = [0xf3d68b, 0xb98a60, 0xdeaf76][i]
        const path = ring(0, 0, r, 32, 0.78)
        curtain(path.slice(2, -1), -7, 17 - i * 2, 1.41, c, true, false)
        const z = path[2][1],
          w = path[2][0]
        gate(0, z, 0, 1.59, c)
        for (const s of [-1, 1]) {
          block(s * (w + 3) * 0.5, z, -4, w - 3, 1.49, 14 - i * 2, c)
          for (let j = 0; j < 3; j++) box(s * (5 + j * 1.21), z + 0.72, -1, 0.59, 0.97, 6.92, c)
        }
      }
      tower(-5, -3, 0, 3.73, 19, 0x544f56, 0, 16)
      for (const [a, b] of ring(-5, -3, 3.81, 10)) solid(a, b, 0, 0.64, 0.17, 20.32, 0x434049, 6)
      dome(4, -2, 11, 4, 5.34, gold)
      drum(4, -2, 0, 3.94, 11, ivory)
      break
    }
    case 'pentos': {
      crag(0, 0, -13, 16, 15, 0xab865d)
      manor(0, -3, 1, 15, 7.5, 7, ivory, 0xb16341)
      for (const s of [-1, 1]) {
        drum(s * 8, -2, 1, 2.53, 8.35, ivory)
        dome(s * 8, -2, 9.35, 2.91, 3.61, 0x718574)
        for (let j = 0; j < 4; j++) palm(k, s * (6.86 + j), 4.1 + j, 2, 5 + rng() * 3.53)
      }
      arcade(k, 0, 2.35, 2, 7, 0.8)
      flag(0, 2.91, 3.19, 1.44)
      block(0, 7, 2.11, 5.68, 7.13, 0.14, 0x498d90, 5)
      quay(k, 0, 20, -12)
      break
    }
    case 'vaes-dothrak': {
      drum(0, -4, -1, 6.71, 6.73, oak, 16, 3)
      solid(0, -4, 5.71, 7.51, 1.4, 4.68, 0xa37950, 16, 7)
      solid(0, -4, 10.39, 1.81, 0.16, 2.01, oak, 12, 7)
      for (const [x, z] of ring(0, -4, 6.87, 24)) beam([x, 0, z], [x, 6.31, z], 0.19, oak)
      flag(0, 3.21, 1.22, 1.73)
      for (const s of [-1, 1]) {
        const x = s * 4.61
        drum(x, 11.23, -1, 1.84, 2.66, 0x7a634a)
        const pt = (u: number, y: number, z = 0): Point => [x + s * u, y, 11.23 + z]
        for (const f of [-1, 1]) {
          beam(pt(0.26, 1.43, 0.35 * f), pt(0.22, 3.83, 0.35 * f), 0.24, bronze, 5, 0.35)
          beam(pt(0.03, 5.29, 0.34 * f), pt(-1.52, 5.15, 0.34 * f), 0.24, bronze, 5, 0.14)
          beam(pt(-1.52, 5.15, 0.34 * f), pt(-1.84, 4.4, 0.34 * f), 0.14, bronze, 5)
        }
        beam(pt(0.41, 3.51), pt(-0.4, 5.71), 0.73, bronze, 5, 0.67)
        beam(pt(-0.4, 5.58), pt(-0.16, 7.37), 0.59, bronze, 5, 0.41)
        beam(pt(-0.16, 7.37), pt(-1.5, 6.62), 0.46, bronze, 5, 0.29)
      }
      for (let j = 0; j < 131; j++) {
        const a = j * 2.4,
          r = 12 + 24 * rng(),
          x = Math.sin(a) * r,
          z = Math.cos(a) * r
        if (Math.abs(x) < 6 && z > 0) continue
        const y = ground(x, z),
          col = j % 2 ? 0x997549 : 0xb99068
        drum(x, z, y - 0.58, 1.63, 2.13, col, 9, 7)
        solid(x, z, y + 1.55, 1.76, 0.28, 1.32, col, 9, 7)
      }
      break
    }
    case 'astapor':
    case 'yunkai': {
      const c = id === 'astapor' ? 0xb55337 : 0xdbaf54
      pyramid(k, 0, -2, 0, 7.8, 13.11, c)
      curtain(ring(0, 0, 11, 12), -3, 6, 1, c)
      gate(0, 11, 0, 1.16, c)
      break
    }
    case 'volantis': {
      curtain(ring(0, -2, 13, 18), -5, 11, 1.84, iron)
      for (const s of [-1, 1]) tower(s * 4, -1, 0, 2, 14, 0xa04a37, 0xb0532c)
      for (let j = 0; j < 7; j++) {
        arch((j - 3) * 5.86, 15, -13, 2.4, 13, 4.27, 0x8d725f)
        manor((j - 3) * 5.86, 14, 3.22, 4.28, 2.03, 3.4, ivory, 0x914e37)
      }
      break
    }
    default:
      return false
  }
  return true
}
