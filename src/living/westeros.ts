import { type Works, type Plan, type Point, oak, iron, gold, ivory, dark, tau } from './architecture'
import { arcade, arena, tree, palm, quay, ruins, ship } from './scenery'

function capital(k: Works) {
  const { crag, tower, curtain, manor, gate, drum, dome, ring, box, flag, ground, rng, windowAt } = k
  const red = 0xc28264,
    tile = 0x9e4531,
    sand = 0xd8a584
  // Three stepped wards on Aegon's High Hill. Seven tall keep towers and
  // the narrow corner turrets share the rusty sandstone of the curtain.
  crag(0, 0, -15, 19, 18, 0x81604d, 0.82)
  const walls: Plan[] = [
    [-4, 13],
    [-11, 11],
    [-16, 5],
    [-15, -7],
    [-7, -12],
    [7, -12],
    [15, -7],
    [16, 6],
    [10, 12],
    [4, 13],
  ]
  curtain(walls, -3, 10, 1.28, red, true, false)
  for (const [i, [x, z]] of walls.entries())
    if (i > 0 && i < 9) tower(x, z, -3, 1.66, 12 + (i % 3), red, 0, 12)
  gate(0, 13, 2.7, 1.84, red)
  drum(0, -1, 3, 11.8, 5.35, red, 12)
  curtain(ring(0, -1, 11.5, 12), 7.6, 2.02, 0.57, sand)
  for (const s of [-1, 1]) {
    manor(s * 7.5, 7, 4, 6.6, 3.3, 5.67, sand, tile, s * 0.21)
    manor(s * 10.7, 0, 4, 12, 3.13, 7.3, red, tile, Math.PI / 2)
  }
  for (let i = 0; i < 5; i++) manor(-8 + i * 4, -9, 4, 3.66, 3.11, 5 + rng() * 2, red, tile)
  manor(0, 0.2, 7, 12.5, 7.5, 11.46, red, tile)
  manor(0, 5.53, 7, 9, 3.8, 6.14, sand, tile)
  arcade(k, 0, 7.94, 9, 7, 0.48, sand)
  for (const [x, z, h, r] of [
    [-6, 1, 16, 1.92],
    [-4, -4, 22, 2.12],
    [0.35, -4.3, 26, 2.93],
    [5.25, -3, 19, 1.85],
    [6.45, 1.31, 15, 1.74],
    [-4.6, 5, 12, 1.27],
    [4.75, 5, 13, 1.3],
  ]) {
    tower(x, z, 7, r, h, red, 0, 10)
    drum(x, z, 7 + h, 0.69 * r, 0.93, sand, 10)
    for (const [a, b] of ring(x, z, r * 0.88, 5)) {
      drum(a, b, h + 5.4, 0.32, 2.88, sand, 8)
      k.solid(a, b, h + 8.28, 0.42, 0.035, 1.6, tile, 8, 2)
    }
  }
  for (const s of [-1, 1]) flag(s * 3.18, 7.6, 10, 1.55)
  // The seven-sided sept and the exposed ribs of the Dragonpit.
  const hill = ground(-36, -2)
  drum(-36, -2, hill - 6, 8.15, 10.6, ivory, 14)
  drum(-36, -2, hill + 4.6, 6.95, 2.8, ivory, 28)
  dome(-36, -2, hill + 7.4, 6.49, 5.94, 0xa6885c)
  for (const [i, [x, z]] of ring(-36, -2, 7.4, 7, 1, Math.PI / 7).entries()) {
    tower(x, z, hill - 3, 1.17, 12.53, ivory, 0x907042, 8, 2.42)
    const a = (i * tau) / 7
    for (let j = -1; j <= 1; j++)
      windowAt(
        -36 + 8 * Math.sin(a) + j * 0.87 * Math.cos(a),
        -2 + 8 * Math.cos(a) - j * 0.87 * Math.sin(a),
        hill + 1.43,
        0.42,
        1.87,
        -a,
      )
  }
  arena(k, -18, -27, ground(-18, -27) - 2, 8.34, 0x987960, true)
  // Market lane, worn awnings, trestle counters, crates and baskets.
  for (const s of [-1, 1])
    for (let j = 0; j < 6; j++) {
      const x = -29 + j * 2.32,
        z = 17 + s * 2.36,
        y = ground(x, z)
      const tone = [0x8f4531, 0xdab897, 0x676552, 0xad7841, 0x79433b, 0xc4b193][j]
      for (const u of [-1, 1])
        for (const v of [-1, 1])
          box(x + u * 0.98, z + v * 0.83, y - 0.26, 0.08, 0.08, 2.45 + v * s * 0.17, oak, 0, 3)
      for (let i = 0; i < 7; i++) {
        const p = (t: number, f: number): Point => [
          x - 1.12 + t * 0.32,
          y + 2.14 + f * 0.21 - 0.074 * Math.sin((t * Math.PI) / 7),
          z + f * s * 0.99,
        ]
        k.face(p(i, -1), p(i + 1, -1), p(i + 1, 1), p(i, 1), i % 2 ? tone : ivory, 7)
        const l = p(i, -1),
          r = p(i + 1, -1)
        k.face(l, r, [r[0], r[1] - 0.24, r[2]], [l[0], l[1] - 0.24, l[2]], i % 2 ? tone : ivory, 7)
      }
      box(x, z - 0.52 * s, y, 1.86, 0.58, 0.79, oak, 0, 3)
      for (let i = 0; i < 3; i++) {
        drum(x - 0.64 + i * 0.62, z - 0.52 * s, y + 0.79, 0.26, 0.18, oak, 10, 3)
        k.solid(
          x - 0.64 + i * 0.62,
          z - 0.52 * s,
          y + 0.97,
          0.25,
          0.11,
          0.17,
          [tile, gold, 0x65753c][i],
          8,
          6,
        )
      }
    }
  for (let i = 0; i < 35; i++) {
    box(1.3 - i * 0.38, 20.8, -13, 0.41, 2.39, 2.11 + i * 0.329, red)
    for (const s of [-1, 1]) box(1.3 - i * 0.38, 20.8 + s * 1.14, -10.91 + i * 0.329, 0.43, 0.22, 0.53, sand)
  }
  k.arch(-10.89, 19.71, -0.37, 1.66, 1.98, 1.47, red, true)
  quay(k, 10, 27, -12)
}
function blackFort(k: Works) {
  const { tower, manor, beam, box, block, flag, torch, ground, arch } = k
  const stone = 0x6f6964
  manor(-6.7, 4.9, -1, 10, 4.87, 6.33, stone, iron)
  manor(-6.7, 4.31, 4.95, 9, 3.84, 2.71, oak, iron, 0, true)
  tower(-13, 4.1, -1, 2.22, 12, stone, iron, 8, 0.92)
  tower(12, 3.8, -1, 2.71, 10, stone, 0, 8)
  for (const s of [-1, 1]) {
    manor(s * 12.9, 11.46, -1, 9, 4.13, 4.63, stone, iron, Math.PI / 2)
    manor(s * 8.22, 16.26, -2, 7.35, 3.8, 5.36, oak, iron, 0, true)
    for (let j = 0; j < 5; j++) {
      const x = s * (5.4 + j * 1.48)
      box(x, 14, -1, 0.16, 0.17, 5, oak, 0, 3)
      beam([x, 3.92, 14], [x, 4.72, 16.1], 0.1)
    }
    for (let j = 0; j < 6; j++) {
      const x = s * (16.85 + (j % 2) * 4.5),
        z = j * 3.02
      manor(x, z, ground(x, z) - 1, 3.87, 2.24, 3.34, oak, iron, 0, true)
    }
    torch(s * 2.31, 8.72, 1.29)
  }
  arch(0, -1.03, 0, 1.43, 1.98, 1.77, stone, true)
  flag(-4, 7.43, 2.37, 1.53, 'nightswatch')
  for (let j = 0; j < 8; j++) block(-11 + j * 1.24, 8, 4.31, 0.98, 1.77, 0.12, oak, 3)
  // Braced lift shaft, working platform, pulley and suspended cage.
  for (const s of [-1, 1])
    for (const v of [-1, 1]) block(6 + s * 1.65, 1 + v * 1.21, -1, 0.29, 0.32, 25.1, oak, 3)
  for (let j = 0; j < 9; j++) {
    const y = j * 2.6
    for (const s of [-1, 1]) {
      block(6, 1 + s * 1.21, y, 3.69, 0.25, 0.2, oak, 3)
      beam([6 + s * 1.65, y, -0.22], [6 + s * 1.65, y + 2.61, 2.21], 0.11)
      beam([6 + s * 1.65, y + 2.61, -0.22], [6 + s * 1.65, y, 2.21], 0.1)
    }
  }
  for (const y of [5.4, 8.16]) block(6, 1, y, 2.68, 2.15, 0.22, iron, 5)
  for (const s of [-1, 1]) {
    for (let j = 0; j <= 7; j++) block(4.73 + j * 0.36, 1 + s, 5.41, 0.062, 0.07, 2.87, iron, 5)
    beam([6 + s, 8.36, 1], [6 + s * 0.3, 24.4, 1], 0.049, iron)
  }
  block(6, 0.05, 23.24, 5, 6.1, 0.32, oak, 3)
  manor(6, -1.06, 23.48, 4.8, 3, 2.43, oak, iron, 0, true)
  for (let j = 0; j < 11; j++) {
    const x = -16 + (j % 5) * 4.14,
      z = 30 + Math.floor(j / 5) * 3.46
    manor(x, z, ground(x, z) - 1, 3.65, 2.68, 2.7, oak, iron, j * 0.18, true)
  }
}
function dragonstone(k: Works) {
  const { crag, solid, face, curtain, manor, drum, ring, flag, smoke, windowAt, block, rng } = k
  const basalt = 0x554f4d
  crag(0, 0, -16, 18, 21, 0x534941, 0.84)
  crag(6, -14, -15, 10, 24, 0x49403e)
  // The lip of the volcanic cone slopes down into a dark central vent.
  const rim = (i: number, j: number): Point => {
    const a = (i * tau) / 48,
      f = 0.53 * Math.sin(5 * a) + 0.81 * Math.cos(9 * a) + 0.29 * Math.sin(17 * a)
    const r = [12.6, 8.1, 4.83, 2.43][j] + f * 0.41
    return [6 + r * Math.sin(a), [1, 10, 15.5, 8.9][j] + f * (j === 2 ? 1.36 : 0.5), -14 + Math.cos(a) * r]
  }
  for (let i = 0; i < 48; i++)
    for (let j = 0; j < 3; j++)
      face(rim(i, j), rim(i + 1, j), rim(i + 1, j + 1), rim(i, j + 1), j === 2 ? 0x231f20 : 0x574b45, 4)
  drum(6, -14, 8.99, 2.46, 0.1, 0x30211c, 28, 4)
  for (let i = 0; i < 9; i++) smoke(6 + rng() * 4, 15, -14 + rng() * 4)
  curtain(ring(0, 0, 14, 12, 0.81).slice(1), 1, 7, 1.49, basalt, false, false)
  // Splayed basalt blades and swept parapets follow the island's edge.
  function spines(x: number, z: number, r: number, y: number, h: number, n: number, aspect: number) {
    for (let i = 0; i < n; i++) {
      if (!i && r === 14) continue
      const a = (i * tau) / n
      const p = (t: number, b: number, d: number): Point => [
        x + Math.sin(a + t) * b,
        d,
        z + Math.cos(a + t) * b * aspect,
      ]
      const v = p(0, r * 1.17, y + h),
        l = p(-2.4 / n, r, y + h * 0.7),
        u = p(2.4 / n, r, y + h * 0.7)
      const q = p(0, r * 1.26, y),
        b = p(0, r * 0.76, y + h * 0.58)
      face(q, v, l, p(-2.4 / n, r, y), basalt)
      face(q, v, u, p(2.4 / n, r, y), basalt)
      face(l, v, b, null, basalt)
      face(u, v, b, null, basalt)
    }
  }
  spines(0, 0, 14, 1, 10.3, 12, 0.81)
  for (const [x, z, h, r] of [
    [-6, -2, 14, 3.18],
    [7, -1, 13, 3.24],
    [0, -4, 23, 4.44],
    [-8, 4, 8, 2.27],
    [6, 5, 10, 2.38],
  ]) {
    drum(x, z, 4, r, h, basalt, 8)
    if (h === 23) {
      for (const s of [-1, 1]) {
        const a = x + s * 3.41
        block(a, z, h + 3, 0.87, 5, 2.48, basalt)
        face(
          [a - 0.44, h + 5, z + 2.5],
          [a + 0.44, h + 5, z + 2.5],
          [a + s * 0.31, h + 6.9, z + 2.86],
          null,
          basalt,
        )
      }
      for (let j = -3; j <= 3; j++) windowAt(x + j * 0.73, z + 4.14, h - 0.4, 0.24, 2.93, 0, j % 2 === 0)
    }
    spines(x, z, r, 4, h * 1.13, 8, 1)
    for (let i = -2; i <= 2; i++) windowAt(x + i * 0.53, z + r * 0.93, 1 + h, 0.22, 2.37, 0, i % 2 === 0)
  }
  manor(0, 2.4, 4, 8.11, 6.36, 10, basalt, iron)
  for (let j = -3; j <= 3; j++) solid(j * 1.21, 2.4, 13, 0.49, 0.07, 3.64, iron, 6, 0, 6.9)
  for (const s of [-1, 1]) k.box(s * 5.54, 10.74, 2, 4.3, 1.65, 6, basalt, -s * 0.25)
  k.gate(0, 11.31, 4, 1.31, basalt, 'baratheon-ds')
  for (const s of [-1, 1]) flag(s * 2.35, 5.66, 10, 1.65, 'baratheon-ds')
  for (let j = 0; j < 52; j++) {
    const x = Math.sin(j * 0.12) * 2,
      z = 13 + j * 0.33
    block(x, z, -13, 3.72, 0.68, 17.17 - j * 0.31, basalt)
    for (const s of [-1, 1]) block(x + s * 1.74, z, 4.12 - j * 0.31, 0.31, 0.59, 0.62, basalt)
  }
}
function vale(k: Works) {
  const { crag, tower, curtain, ring, manor, arch, drum, flag, block } = k
  crag(0, 0, -58, 12, 61, 0x807c78)
  drum(0, 0, 2, 9.6, 3.42, ivory)
  curtain(ring(0, 0, 9.48, 14), 4, 3, 0.75, ivory)
  for (const [x, z, r, h] of [
    [0, -3, 2.22, 16],
    [-4, 0, 1.77, 12],
    [4.3, -2, 1.84, 13],
    [-6, -4, 1.29, 9],
    [6, 3, 1.63, 10],
    [2.1, 5, 1.43, 7],
    [-3.9, 5, 1.48, 8],
  ]) {
    tower(x, z, 4, r, h, ivory, 0x72889b, 12, 1.8)
  }
  manor(0, 1, 5, 7, 5, 6, ivory, 0x67788a)
  arcade(k, 0, 4.27, 6, 5, 0.62)
  arch(0, 8.96, 5, 1.07, 1.16, 1.4, ivory, true)
  flag(-2, 9.5, 5.15, 1.02)
  // Cells cut into the cliff below the palisade with no outer walls.
  for (let i = -3; i <= 3; i++) {
    block(i * 1.92, 9.29, -3, 1.86, 0.23, 3.22, dark, 5)
    arch(i * 1.92, 10.14, -3, 0.78, 2.19, 1.94, 0xc9c4b4)
  }
  block(0, 9.14, -3.3, 14, 4.28, 0.41, ivory)
  block(0, 9.14, 0.35, 14, 4.28, 0.33, ivory)
  for (let i = -3; i <= 3; i++) k.beam([i * 1.92, -7, 7.45], [i * 1.92, -3.23, 10.64], 0.31, 0x998b78, 0)
  // A single high span joins the outlying watchtower to the mountain.
  arch(-15.8, 1, -13.5, 5.56, 7, 1.85, ivory)
  for (const s of [-1, 1]) block(-15.8, 1 + s * 0.84, 0.66, 13.6, 0.22, 0.54, ivory)
  crag(-23, 1, -62, 5.13, 54, 0x787168)
  tower(-23, 1, -10, 2, 14, ivory, 0x617991)
}
function rock(k: Works) {
  const { crag, curtain, ring, tower, manor, arch, flag, block, rng } = k
  const col = 0xc5ac8c
  crag(0, -2, -54, 21, 58, 0x8d7965, 0.72)
  for (const [i, r] of [19, 14, 9].entries()) {
    const y = i * 4 + 2
    k.solid(0, -2, y - 6, r * 1.07, r, 7, col, 18, 0, 0.69)
    const ward = ring(0, -2, r, 18, 0.69)
    curtain(ward, y, 2.23, 0.85, col)
    for (const [j, [x, z]] of ward.entries()) if (j % 3 === 0) tower(x, z, y - 2, 1.55, 6, col, 0, 12)
  }
  for (let j = -2; j <= 2; j++) manor(j * 5, -2, 6, 4.3, 8.54, 6 + rng() * 4, col, 0x7f644e, 0)
  tower(-4, -4, 11, 3.71, 10.4, col)
  tower(4, -3, 11, 2.65, 8.55, col)
  manor(0, 3.01, 10, 9.5, 3.56, 5.48, col, 0x815245)
  arcade(k, 0, 5.74, 11, 6, 0.61, col)
  for (const s of [-1, 1]) flag(s * 5, 7.24, 6.52, 1.51)
  // Sea-gate and the vaulted gallery at the foot of the Rock.
  for (const s of [-1, 1]) crag(-17, s * 8, -52, 6.7, 49, 0x857564, 1.08)
  k.rotate(-25, 0, Math.PI / 2, () => {
    arch(-25, 0, -50, 3.49, 6, 4, col)
    block(-25, 0.91, -50, 6.93, 0.4, 10, 0x0e0e10, 5)
    for (const s of [-1, 1]) {
      tower(-25 + s * 4.29, 0.78, -50, 1.14, 13, col, 0, 12)
      flag(-25 + s * 4.29, 2.07, -44, 1.19)
      k.torch(-25 + s * 3.67, 2.19, -45, 0.36)
    }
  })
  ship(k, -34, 3, -49, 0.93, 1.36)
}
function crossing(k: Works) {
  const { tower, manor, arch, block, flag, box, crag, torch } = k
  const c = 0x9b8e7e
  for (const s of [-1, 1]) {
    const x = s * 15
    crag(x, 0, -12, 8, 14, 0x786c5d)
    tower(x, 0, -5, 5.42, 22, c)
    manor(x, 0, 17.23, 5.37, 3.91, 2.32, c, iron)
    for (const f of [-1, 1]) {
      tower(s * 21, f * 4, -4, 2.08, 14, c, 0, 12)
      tower(x + f * 3, 3.98, -4, 1.25, 22, c, 0, 10)
      flag(x + f * 3, 5.3, 10.94, 1.48, 'frey')
    }
    manor(s * 23, 0, -3.4, 7, 6.45, 10, c, iron)
    torch(s * 7, 1.87, 6.72)
  }
  for (let j = -2; j <= 2; j++) arch(j * 4.88, 0, -10.8, 2, 12, 3.2, c)
  block(0, 0, 3.89, 25, 3.27, 0.41, c)
  for (const s of [-1, 1]) {
    block(0, s * 1.54, 4.3, 25, 0.4, 0.68, c)
    for (let j = -10; j <= 10; j++) box(j, s * 1.54, 4.98, 0.5, 0.44, 0.55, c)
  }
  tower(0, 0, 4.21, 1.85, 5.32, c, iron)
  flag(0, 1.98, 5.61, 1.04, 'frey')
}
function riverFort(k: Works) {
  const { curtain, manor, tower, gate, crag, arch, block } = k
  const red = 0xae7760
  const triangle: Plan[] = [
    [-4, 9],
    [-14, 7],
    [0, -13],
    [14, 7],
    [4, 9],
  ]
  crag(0, 0, -14, 12, 15, 0x736554, 0.83)
  curtain(triangle, -13, 18, 0.99, red, true, false)
  for (const [x, z] of triangle.slice(1, -1)) tower(x, z, -13, 2.89, 21, red, iron)
  manor(1, -2, 1, 9, 4.37, 7, red, 0x49484a)
  manor(7, 3.21, 0, 6.37, 3.76, 5.29, red, iron, 0.39)
  tower(0, -6, 1, 2.83, 11, red, iron)
  gate(0, 9, 1, 1.42, red)
  for (const s of [-1, 1]) tower(s * 3.3, 9, -13, 1.66, 18, red, 0, 14)
  arch(0, 9, -13, 1.61, 11.53, 2, red, true)
  for (let j = 0; j < 4; j++)
    k.rotate(0, 12.5 + 4.39 * j, Math.PI / 2, () => arch(0, 12.5 + 4.39 * j, -13, 1.8, 11.64, 3, red))
  block(0, 19, 0.97, 3.14, 18, 0.33, oak, 3)
  tree(k, -6.68, 2.39, 1, 6.82, 0xb12626)
}
export function west(k: Works) {
  const {
    id,
    tower,
    curtain,
    manor,
    gate,
    drum,
    dome,
    ring,
    block,
    box,
    flag,
    rng,
    crag,
    ground,
    torch,
    beam,
    arch,
    solid,
  } = k
  const c = 0x887b72,
    green = 0x457063
  switch (id) {
    case 'kings-landing':
      capital(k)
      break
    case 'castle-black':
      blackFort(k)
      break
    case 'dragonstone':
      dragonstone(k)
      break
    case 'the-eyrie':
      vale(k)
      break
    case 'casterly-rock':
      rock(k)
      break
    case 'the-twins':
      crossing(k)
      break
    case 'riverrun':
      riverFort(k)
      break
    case 'highgarden': {
      crag(0, 0, -7, 22, 10, 0x887c57)
      drum(0, 0, 2, 20.5, 1.16, 0x849245, 48, 6)
      for (const [i, r] of [20, 13, 8].entries()) {
        const y = 3 + i * 3
        const wall = ring(0, 0, r, 24)
        if (i) drum(0, 0, y - 3.01, r, 3.16, ivory)
        curtain(wall, y - 0.61, 2.57, 0.75, ivory, false)
        for (let j = 0; j < 24; j += 4) tower(wall[j][0], wall[j][1], y - 0.66, 1.21, 4.96, ivory, green, 12)
      }
      for (let j = 0; j < 3; j++)
        for (const [i, [a, b]] of ring(0, 0, 14.55 + j * 1.7, 56).entries()) {
          if ((i + j * 3) % 9 === 0 || Math.abs(a) < 2) continue
          box(a, b, 3.14, 2.2, 0.93, 1.21, 0x577027, (-i * tau) / 56, 6)
          if (i % 4 === 0) box(a, b, 3.14, 1.02, 2.6, 1.23, 0x607d30, (-i * tau) / 56, 6)
          if (j === 2 && i % 3 === 0) tree(k, a, b, 3.14, 4.53)
        }
      gate(0, 20, 3, 1.19, ivory, 'reach', green)
      manor(0, -1, 9, 10.41, 5.2, 5.77, ivory, green)
      arcade(k, 0, 2.47, 10, 7, 0.57)
      tower(-3, -3, 11, 2.2, 8.17, ivory, green)
      tower(3, -4, 11, 1.94, 7, ivory, green)
      for (let j = 0; j < 20; j++) block(0, 6 + j * 0.64, 8.86 - j * 0.3, 2.92, 0.69, 0.45, ivory)
      break
    }
    case 'storms-end': {
      crag(0, 0, -16, 17, 18, 0x6c625c)
      const wall = ring(0, 0, 13, 44)
      curtain(wall, -3, 10, 3.4, c)
      tower(-1, -3, -2, 7.36, 24, c, 0, 44)
      drum(-1, -3, 19, 7.72, 1.43, c, 44)
      manor(5, 4, 1, 5.02, 2.82, 3.24, c, iron)
      arch(0, 14.97, 1.4, 1.51, 2.27, 1, c, true)
      for (const s of [-1, 1]) flag(s * 3, 14.55, 2.71, 1.74)
      break
    }
    case 'harrenhal': {
      const burnt = 0x615952
      curtain(
        [
          [-5, 14],
          [-21, 13],
          [-19, -15],
          [20, -16],
          [23, 11],
          [4, 14],
        ],
        -6,
        11,
        1.63,
        burnt,
        true,
        false,
      )
      for (const [x, z, h, r] of [
        [1, -6, 33, 4.38],
        [-9, -9, 25, 3.17],
        [12, -8, 21, 3.72],
        [-13, 4, 17, 3.22],
        [5, 4, 23, 3.41],
      ])
        ruins(k, x, z, -1, h, r, burnt)
      gate(0, 14, 0, 1.87, burnt)
      manor(-5, 5, -2, 7, 4, 7, burnt, dark)
      for (let j = 0; j < 80; j++) {
        const x = rng() * 36 - 18,
          z = rng() * 23 - 11
        solid(x, z, ground(x, z) - 1, 1.28, 0.41, 1 + rng() * 3.2, c, 5, 4)
      }
      for (let j = 0; j < 12; j++) tree(k, 16 + Math.sin(j) * 3.5, 4 + Math.cos(j) * 3, 0, 3 + rng() * 3)
      tree(k, 16, 4, 0, 9, 0xb12626)
      break
    }
    case 'pyke': {
      const stacks = [
        [-19, 9, 4.24],
        [-6, 12, 5.5],
        [7, 8, 4.03],
        [19, 11, 3.66],
      ]
      for (const [i, [x, h, r]] of stacks.entries()) {
        crag(x, 0, -14, r + 1.15, h + 14, 0x584e49)
        tower(x, 0, h - 0.7, r * 0.73, i === 1 ? 13 : 10, c, 0, 12)
        if (i === 1) manor(x, 3, h, 7, 3, 5.57, c, iron)
        if (i === 3) flag(x, 2.83, h + 3, 1.81)
        if (!i) continue
        const [a, b, q] = stacks[i - 1]
        const p = (t: number, side: number, lift: number): Point => [
          a + q * 0.71 + t * (x - a - (r + q) * 0.71),
          b + (h - b) * t - 5 * t * (1 - t) + lift + 0.49,
          side,
        ]
        for (let j = 0; j < 26; j++) {
          const t = j / 26,
            v = (j + 1) / 26
          beam(p(t, 0, 0), p(v, 0, 0), 0.09, oak)
          const [u, y] = p(t, 0, 0)
          block(u, 0, y, 0.28, 1.43, 0.13, oak, 3)
          for (const s of [-0.66, 0.66]) {
            beam(p(t, s, 1), p(v, s, 1), 0.041)
            if (j % 4 === 0) beam(p(t, s, 0), p(t, s, 1.13), 0.066)
          }
        }
      }
      break
    }
    case 'oldtown': {
      crag(0, 0, -15, 9, 18, 0x918678)
      block(0, 0, 1, 11, 10, 5, iron)
      for (let j = 0; j < 6; j++) {
        const y = 6 + j * 5.51,
          r = 5.1 - j * 0.68
        tower(0, 0, y, r, 5.51, ivory, 0, 16)
      }
      torch(0, 0, 39.35, 1.16)
      for (let i = 0; i < 5; i++) k.smoke(rng(), 42, rng())
      manor(-15, -5, ground(-15, -5) - 3, 12, 6.67, 10, ivory, 0x8d5341)
      arcade(k, -15, -0.86, 2, 6, 0.76)
      for (const s of [-1, 1]) tower(-15 + s * 6, -6, -4, 2.11, 15, ivory, green)
      break
    }
    case 'white-harbor': {
      crag(0, 0, -8, 15, 10, 0x817e74)
      curtain(ring(0, -1, 12, 12, 0.79), -3, 7.6, 0.94, ivory)
      manor(0, -2, 2, 13, 6.5, 8.7, ivory, 0x546073)
      for (const [x, z, h] of [
        [-5, -4, 16],
        [6, -3, 11],
        [9, 5, 7],
        [-9, 5, 7],
      ])
        tower(x, z, 1, 2.05, h, ivory, 0x415366)
      gate(0, 8.55, 1, 1.45, ivory)
      quay(k, 0, 19, -12)
      break
    }
    case 'sunspear': {
      const ochre = 0xe4aa6d
      crag(0, 0, -14, 18, 16, 0xaf8555)
      curtain(
        [
          [-4, 12],
          [-14, 11],
          [-16, -2],
          [-10, -11],
          [9, -13],
          [15, -3],
          [14, 11],
          [4, 12],
        ],
        -6,
        12,
        1.45,
        ochre,
        false,
        false,
      )
      for (const s of [-1, 1]) {
        manor(s * 9, -2, -2, 12, 5, 10, ochre, 0x974827, Math.PI / 2)
        arcade(k, s * 8, 9.1, 2, 4, 0.85)
        for (let j = 0; j < 4; j++)
          palm(
            k,
            s * (5 + j * 2.4),
            14 + (j % 2),
            ground(s * (5 + j * 2.4), 14 + (j % 2)),
            4.37 + rng() * 2.1,
          )
      }
      gate(0, 12, 1.5, 1.57, ochre)
      tower(-4, -4, 1, 2.33, 24, ochre)
      dome(-4, -4, 25, 2.82, 4.16, 0xd69b51)
      solid(-4, -4, 28.7, 0.38, 0.014, 3.53, gold, 8, 5)
      tower(4, 1, 1, 4.3, 14, ochre, 0, 16)
      dome(4, 1, 15, 4.95, 5.62, gold)
      for (const [a, b] of ring(4, 1, 4.29, 12)) drum(a, b, 11.56, 0.2, 3.56, ivory, 8)
      break
    }
    default:
      return false
  }
  return true
}
