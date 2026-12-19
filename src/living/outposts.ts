import { type Works, oak, ivory, iron, gold, tau } from './architecture'
import { arcade, palm, ruins, tree, ship } from './scenery'

// Plan, outer wall stone, roof and height of each smaller seat.
const seats: Record<string, [number, number, number, number]> = {
  'last-hearth': [6, 0x807978, iron, 14],
  dreadfort: [7, 0x9b958d, 0, 16],
  karhold: [5, 0x847c71, 0x494252, 15],
  'bear-island': [5, 0x80725a, iron, 8],
  'deepwood-motte': [8, 0x86654c, iron, 10],
  'torrhens-square': [4, ivory, 0, 11],
  runestone: [6, 0x978570, 0, 13],
  driftmark: [8, 0xb9ad91, 0x557077, 11],
  'horn-hill': [4, 0xc6a57a, 0x8c4833, 9],
  'the-arbor': [5, 0xdabd8a, 0x884e33, 10],
  'griffins-roost': [6, 0xaf6246, 0x593437, 15],
  tarth: [7, 0xb59d88, 0, 13],
  starfall: [8, ivory, 0x83817d, 17],
}
export function outpost(k: Works, city: boolean) {
  const {
    id,
    rng,
    ground,
    tower,
    solid,
    block,
    gate,
    ring,
    curtain,
    manor,
    arch,
    crag,
    beam,
    torch,
    dome,
    flag,
  } = k
  const stone = 0x82786c
  if (seats[id]) {
    const [n, c, roof, h] = seats[id]
    const path = ring(0, 0, 8, n, 0.86, Math.PI / n)
    crag(0, 0, -12, 9, 13, 0x70604e)
    curtain(path, -3, 6.81, 1, c)
    for (const [i, [x, z]] of path.entries()) tower(x, z, -2, 1.19, 7 + (i % 3), c, roof, 10)
    tower(-1.41, -2.48, 1, 2.42, h, c, roof, id === 'torrhens-square' ? 4 : 12)
    manor(1, 0.9, 0.93, 7.89, 3.97, h * 0.43, c, roof || iron, 0, id === 'deepwood-motte')
    if (id === 'dreadfort') flag(0, 6.96, 1.27, 1.42, 'bolton')
    else arch(0, path[0][1] + 0.55, 1, 1.01, 1.45, 0.84, stone, true)
    if (id === 'starfall' || id === 'horn-hill') arcade(k, 0.5, 3.49, 1, 5, 0.61)
    return
  }
  switch (id) {
    case 'eastwatch':
    case 'nightfort':
      if (id === 'eastwatch') {
        tower(-5, 3, -2, 2.94, 14, stone, iron, 8)
        manor(2, 4, -1, 8, 4, 6, stone, iron)
        flag(1, 6.12, 2.01, 1.58, 'nightswatch')
      } else {
        ruins(k, -5, 5, -2, 11, 2.3, stone)
        ruins(k, 5, 3, -2, 8, 1.9, stone)
        arch(0, 3, 0, 1.88, 2.2, 2, stone, true)
      }
      break
    case 'queenscrown':
    case 'tower-of-joy':
      crag(0, 0, -9, 6, 10, 0x735442)
      tower(0, 0, 1, 3.27, 11, id === 'tower-of-joy' ? 0xad6543 : stone, 0, id === 'tower-of-joy' ? 4 : 18)
      arch(0, 3.42, 1, 1.04, 1.69, 0.63, stone, true)
      break
    case 'moat-cailin':
    case 'summerhall':
    case 'castamere':
      for (const [x, z, h] of [
        [-5, 3, 10],
        [1, -4, 14],
        [6, 2, 7],
      ])
        ruins(k, x, z, -3, h, 2.45, stone)
      for (let i = 0; i < 32; i++)
        solid(rng() * 18 - 9, rng() * 12 - 6, -2, 1.36, 0.7, 2 + rng() * 3, stone, 6, 4)
      if (id === 'summerhall') for (let i = -2; i <= 2; i++) arch(i * 2.44, 5, 0, 1, 2.53, 1, stone)
      break
    case 'bloody-gate':
    case 'gates-of-the-moon':
    case 'golden-tooth':
      for (const s of [-1, 1]) {
        crag(s * 11, 0, -9, 5.3, 22, stone)
        tower(s * 5, 0, -3, 2.54, 14, 0xb39a77)
        block(s * 6, 0, -3, 8.8, 2.8, 10, 0xb39a77)
      }
      gate(0, 1, 0, 1.51, id === 'bloody-gate' ? stone : 0xc9b695)
      break
    case 'ten-towers':
      for (let i = 0; i < 10; i++) {
        const u = (i % 5) * 5 - 10,
          v = i < 5 ? 4 : -4
        tower(u, v, -5, 1.83, 12 + rng() * 7, stone, iron, 10)
        if (i % 5) arch(u - 2.5, v, -3, 2.05, 6, 1.5, stone)
      }
      break
    case 'water-gardens':
      manor(0, -4, -2, 14, 4, 7, ivory, 0x8e4927)
      arcade(k, 0, -1.41, 0, 8, 0.73)
      block(0, 3, 0.22, 6.48, 7.12, 0.15, 0x438c93, 5)
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) palm(k, s * 5, 1 + i * 2.01, 0, 5 + rng() * 2)
      break
    case 'crasters-keep':
    case 'hardhome':
    case 'thenn':
      manor(0, 0, -1, 8.54, 4.68, 4.12, oak, iron, 0, true)
      for (const [x, z] of ring(0, 0, 7.63, 9)) {
        if (id !== 'crasters-keep') manor(x, z, ground(x, z) - 1, 3.64, 2.48, 2.88, oak, iron, x, true)
      }
      for (const [x, z] of ring(0, 0, id === 'crasters-keep' ? 6.41 : 10.21, 102)) {
        if (z > 0 && Math.abs(x) < 1.6) continue
        solid(x, z, ground(x, z) - 0.78, 0.33, 0.17, 3.38 + rng() * 0.67, oak, 6, 3)
      }
      torch(0, 3.41, 1.13, 0.33)
      break
    case 'fist':
      crag(0, 0, -11, 14, 15, stone)
      curtain(ring(0, 0, 10, 22), 3, 2.4, 0.94, stone, false)
      for (const [x, z] of ring(0, 0, 6, 8)) solid(x, z, 4, 1.57, 0.16, 2.47, oak, 7, 7)
      torch(0, 0, 4.4, 0.53)
      break
    case 'raven-cave':
      crag(0, -2, -6, 11, 13, stone)
      tree(k, 0, -1, 7, 9, 0xb12626)
      for (let j = 0; j < 12; j++) beam([0, 8, 0], [rng() * 13 - 6, 0, rng() * 3 + 5], 0.41, ivory, 3, 0.13)
      arch(0, 8.2, 0, 1.56, 1.36, 1.72, stone, true)
      break
    case 'haunted-forest':
    case 'whispering-wood':
      for (let j = 0; j < 64; j++) {
        const x = rng() * 25 - 12,
          z = rng() * 24 - 12
        tree(k, x, z, ground(x, z), 3.55 + rng() * 3, id === 'haunted-forest' ? 0x3e5448 : 0x3b5629)
      }
      if (id === 'haunted-forest') tree(k, 0, 4, 0, 11, 0xb12626)
      break
    case 'frostfangs':
    case 'always-winter':
    case 'red-waste':
      for (let i = 0; i < 46; i++) {
        const x = rng() * 38 - 19,
          z = rng() * 23 - 18,
          sand = id === 'red-waste'
        solid(
          x,
          z,
          ground(x, z) - 3,
          4 + rng() * 4,
          0.17,
          sand ? 4 + rng() * 4 : 8 + rng() * 18,
          sand ? 0xdf995c : 0xcadce2,
          8,
          sand ? 4 : -1,
          sand ? 0.46 : 1,
        )
      }
      break
    case 'the-trident':
    case 'blackwater-rush':
      for (const [x, z, s] of [
        [0, 0, 0.89],
        [6, 1, 0.64],
        [-7, 0, 0.77],
      ])
        ship(k, x, z, 0, s, 1.26)
      break
    default:
      if (!city) throw Error('Missing landmark ' + id)
      const c = id === 'qohor' ? 0x6b5c4f : id === 'tyrosh' ? 0xba8464 : ivory
      curtain(ring(0, 0, 9, 12), -5, 8, 0.85, c)
      manor(0, -1, -2, 8.8, 4.6, 8.42, c, 0x98563e)
      for (const s of [-1, 1]) {
        const x = s * 4.55
        tower(x, -2, -1, 1.85, 10 + s, c, id === 'norvos' || id === 'qohor' ? iron : 0, 12)
        if (id !== 'norvos' && id !== 'qohor') dome(x, -2, 9 + s, 2.21, 2.37, id === 'lys' ? gold : 0x4b8277)
      }
      if (id === 'norvos')
        for (const [j, [x, z]] of ring(0, 0, 5.92, 3).entries()) tower(x, z, -3, 1.66, 13 + j * 2, c, iron)
      if (id === 'lorath')
        for (let i = 0; i < 3; i++) curtain(ring(0, 1, 5 + i, 16).slice(i + 1), 0, 1.1, 0.39, c, false, false)
      if (id === 'tyrosh') for (let j = 0; j < 6; j++) palm(k, 6 * Math.sin((j * tau) / 6), 5, 0, 4)
      arch(0, 9.44, 0, 1.12, 1.46, 0.8, c, true)
  }
}
