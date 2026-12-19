import * as T from 'three'
import { locations, majorLocationIds } from '../data/locations'
import { routes } from '../data/routes'
import { AUTH_HEIGHT, AUTH_WIDTH, MAP_HEIGHT, MAP_WIDTH } from '../types'

export const W = AUTH_WIDTH
export const D = (W * MAP_HEIGHT) / MAP_WIDTH
export const depth = (y: number) => D * (1 - y / AUTH_HEIGHT)
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
export const ease = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v))
export function random(seed: number) {
  return () => ((seed = (Math.imul(1664525, seed) + 1013904223) | 0) >>> 0) / 4294967296
}

const rng = random(813)
const field = Float32Array.from({ length: 65536 }, rng)
export function noise(x: number, y: number) {
  const i = Math.floor(x),
    j = Math.floor(y)
  const u = ease(x - i),
    v = ease(y - j)
  const a = (j & 255) * 256,
    b = ((j + 1) & 255) * 256
  const l = i & 255,
    r = (i + 1) & 255
  return (
    (field[a + l] * (1 - u) + field[a + r] * u) * (1 - v) + (field[b + l] * (1 - u) + field[b + r] * u) * v
  )
}

// Traced in the illustration's authoring coordinates. The simplified political
// polygons extend over water, so they aren't suitable as a height field.
const shores = [
  'M95 836L265 854 429 823 500 831 558 783 516 725 552 677 560 625 517 603 553 579 531 551 574 577 594 521 535 463 478 456 461 432 528 410 511 350 472 333 537 310 557 259 638 218 571 209 535 170 605 121 653 84 555 90 474 46 421 32 358 68 244 43 339 105 326 157 262 209 183 226 179 283 204 326 149 365 168 418 131 456 202 508 159 553 185 574 135 623 162 684 214 694 107 708 149 714 198 754 102 770Z',
  'M802 820L961 851 990 801 1068 812 1107 781 1318 799 1433 759 1452 679 1515 645 1484 601 1557 510 1531 450 1448 391 1498 355 1469 321 1542 239 1474 132 1298 78 1385 172 1328 225 1223 239 1177 280 1148 245 1109 267 1152 184 1098 123 1029 90 1063 141 986 108 928 47 947 147 873 152 860 201 830 258 871 298 903 341 812 380 734 437 729 501 777 554 740 624 807 691 771 725 824 743Z',
  'M344 456Q374 472 367 433Q351 414 344 456Z',
]
export function drawing(scale = 1) {
  const canvas = document.createElement('canvas')
  canvas.width = W * scale
  canvas.height = AUTH_HEIGHT * scale
  const ctx = canvas.getContext('2d')!
  ctx.setTransform(scale, 0, 0, -scale, 0, canvas.height)
  ctx.lineJoin = ctx.lineCap = 'round'
  return ctx
}

function masks() {
  const ctx = drawing()
  ctx.fillStyle = '#f00'
  for (const coast of shores.slice(0, 2)) ctx.fill(new Path2D(coast))
  for (const [x, y, r] of [
    [94, 550, 22],
    [132, 562, 12],
    [102, 635, 17],
    [581, 374, 19],
    [550, 348, 12],
    [592, 248, 14],
    [283, 162, 16],
    [846, 348, 16],
    [783, 410, 17],
    [831, 726, 28],
  ]) {
    ctx.beginPath()
    ctx.ellipse(x, y, r, r * 0.84, 0.4, 0, 7)
    ctx.fill()
  }
  ctx.globalCompositeOperation = 'destination-out'
  ctx.fill(new Path2D(shores[2]))
  ctx.globalCompositeOperation = 'lighter'
  // Several nested strokes give each range a broad foothill and a narrow crest.
  for (const [path, width] of [
    ['M151 817L268 759 343 804 418 775 493 755', 65],
    ['M182 661L232 632 195 568 271 536', 46],
    ['M432 505L492 543 543 519 483 480', 57],
    ['M166 460L233 478 204 421 251 392', 46],
    ['M302 211L377 166 488 199 513 160', 40],
    ['M886 774L993 723 1134 700 1223 744 1377 690 1418 607', 72],
    ['M923 565L1022 525 1189 494 1363 579', 35],
    ['M893 244L971 307 1037 255 1080 186', 54],
    ['M1302 349L1421 306 1463 236', 56],
  ] as const) {
    ctx.strokeStyle = 'rgb(0,32,0)'
    for (let j = 1; j <= 8; j++) {
      ctx.lineWidth = (j * width) / 4
      ctx.stroke(new Path2D(path))
    }
  }
  for (const p of locations) {
    const pad = p.id === 'winterfell' ? 42 : majorLocationIds.has(p.id) || p.id === 'valyria' ? 23 : 10
    const g = ctx.createRadialGradient(p.x, p.y, pad * 0.52, p.x, p.y, pad * 1.55)
    g.addColorStop(0, '#00f')
    g.addColorStop(1, '#0000')
    ctx.fillStyle = g
    ctx.fillRect(p.x - pad * 2, p.y - pad * 2, pad * 4, pad * 4)
  }
  // The forks divert around the foundations at Riverrun and Harrenhal.
  // Their width, bends and tributaries are illustrative.
  const river = drawing()
  const forks = new Path2D(
    'M271 561 C296 546 342 545 342 512 S366 490 372 469 C378 441 430 445 408 410 Q389 392 445 388 T519 394 M342 507 Q344 490 321 473 C306 455 290 457 275 453 M321 473 C303 498 294 486 271 491 M311 272 Q372 281 429 318 T487 324 Q504 317 529 328',
  )
  river.strokeStyle = '#fff'
  river.globalAlpha = 0.125
  river.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 8; i++) {
    river.lineWidth = 7 + i * 2.6
    river.stroke(forks)
  }
  return {
    mask: ctx.getImageData(0, 0, W, AUTH_HEIGHT).data,
    channels: river.getImageData(0, 0, W, AUTH_HEIGHT).data,
  }
}

export function makeTerrain(detail: boolean) {
  const n = detail ? 768 : 432,
    m = (n * 2) / 3,
    stride = n + 1
  const mesh = new T.PlaneGeometry(W, D, n, m)
  mesh.rotateX(-Math.PI / 2)
  mesh.translate(W / 2, 0, D / 2)
  const pos = mesh.attributes.position
  const { mask, channels } = masks()
  const attributes = new Float32Array(pos.count * 4)
  const xz = (x: number, y: number) =>
    4 * (clamp(Math.round(x), 0, W - 1) + W * clamp(Math.round(900 - y), 0, 899))
  for (let k = 0; k < pos.count; k++) {
    const x = pos.getX(k),
      y = 900 - (pos.getZ(k) * 900) / D
    const u = x + (noise(x / 37, y / 37) - 0.5) * 31 + (noise(y / 9, x / 9) - 0.5) * 11
    const v = y + (noise(y / 43, x / 43) - 0.5) * 30 + (noise(x / 11, y / 11) - 0.5) * 10
    const a = xz(u, v),
      b = xz(x, y)
    const pad = mask[b + 2] / 255
    const range = mask[a + 1] / 255
    const land = Math.max(mask[a] / 255, pad)
    let ridges = 0
    for (let s = 38; s >= 3; s *= 0.5) {
      const r = 1 - Math.abs(2 * noise((x + 0.46 * u) / s, (y + 0.46 * v) / s) - 1)
      ridges += r * r * (s / 38) ** 0.8
    }
    const hill = noise(u / 58, v / 58) * 11 + noise(u / 17, v / 17) * 4
    const peaks = range ** 1.38 * (9 + 23 * ridges) * (0.6 + 0.64 * noise(x / 110, y / 110))
    const summit = x > 506 && x < 562 && y > 499 && y < 541 ? 55 : x < 187 && y > 436 && y < 485 ? 37 : 0
    const h = 4 + hill + peaks + noise(x / 4, y / 4) * 1.5
    pos.setY(k, -7 + land * (7 + h * (1 - pad) + (12 + summit) * pad))
    // Cut a narrow channel through the headland under the Titan.
    if (Math.abs(x - 831) < 80 && Math.abs(y - 726) < 70) {
      const offset = x - 831 - (y - 726) * 0.23
      const width = 5 + ease((720 - y) / 28) * 26 + ease((y - 729) / 20) * 12 + noise(x / 9, y / 7) * 2
      const inlet = ease((width + 5 - Math.abs(offset)) / 6) * ease((770 - y) / 18) * ease((y - 656) / 20)
      pos.setY(k, pos.getY(k) * (1 - inlet) - 7 * inlet)
    }
    const water = channels[xz(x + noise(x / 6, y / 6) * 2 - 1, y + noise(y / 8, x / 8) * 2 - 1) + 3] / 255
    if (water > 0) pos.setY(k, pos.getY(k) * (1 - water) - 6 * water)
    // A level shelf under the two wards and the separate godswood.
    if (Math.abs(x - 310) < 41 && Math.abs(y - 599) < 22) {
      const outside = Math.max(Math.abs(x - 308) - 31, Math.abs(y - 599) - 14)
      pos.setY(k, 12 + (pos.getY(k) - 12) * ease(outside / 7))
    }
    attributes[k * 4] = range
    attributes[k * 4 + 1] = pad
    attributes[k * 4 + 2] = noise(u / 63, v / 63) * 0.58 + noise(x / 23, y / 23) * 0.42
  }
  // Smooth sea cliffs into headlands. Blend in both directions to avoid
  // favouring one coast, retaining broken edges and steep inland summits.
  for (let pass = 0; pass < (detail ? 6 : 3); pass++) {
    const step = pass % 2 ? 1 : -1
    const end = pos.count - stride
    for (let k = step > 0 ? stride : end - 1; k >= stride && k < end; k += step) {
      const h = pos.getY(k)
      if (h < 18)
        pos.setY(
          k,
          h * 0.4 + 0.15 * (pos.getY(k - 1) + pos.getY(k + 1) + pos.getY(k - stride) + pos.getY(k + stride)),
        )
    }
  }
  // Soften the terraced mask edges.
  for (let k = stride; k < pos.count - stride; k++) {
    const h = pos.getY(k)
    if (h > 16)
      pos.setY(
        k,
        h * 0.56 + 0.11 * (pos.getY(k - 1) + pos.getY(k + 1) + pos.getY(k - stride) + pos.getY(k + stride)),
      )
  }
  // Local quays, rock stacks and bridge channels are smaller than the
  // shoreline mask. Grade only their immediate surroundings in model units.
  function grade(id: string, radius: number, profile: (x: number, z: number, h: number) => number) {
    const pin = locations.find((p) => p.id === id)!
    const cx = pin.x,
      cz = depth(pin.y)
    for (
      let j = Math.max(0, Math.floor(((cz - radius) * m) / D));
      j <= Math.min(m, Math.ceil(((cz + radius) * m) / D));
      j++
    )
      for (
        let i = Math.max(0, Math.floor(((cx - radius) * n) / W));
        i <= Math.min(n, Math.ceil(((cx + radius) * n) / W));
        i++
      ) {
        const k = j * stride + i,
          dx = pos.getX(k) - cx,
          dz = pos.getZ(k) - cz
        const h = pos.getY(k),
          blend = ease((radius - Math.hypot(dx, dz)) / 6)
        if (blend) pos.setY(k, h + blend * (profile(dx, dz, h) - h))
      }
  }
  // Limit the grade on the approach to a pin. The height field exaggerates
  // mountain relief, and an abrupt lip would bury a smaller outpost.
  for (const p of locations) {
    if (
      [
        'winterfell',
        'the-wall',
        'braavos',
        'the-eyrie',
        'casterly-rock',
        'riverrun',
        'the-twins',
        'blackwater-rush',
        'the-trident',
      ].includes(p.id)
    )
      continue
    const radius = p.id === 'qarth' ? 24 : p.id === 'harrenhal' ? 21 : p.kind === 'city' ? 14 : 10
    grade(p.id, radius + 23, (x, z, h) => {
      const slope = Math.max(0, Math.hypot(x, z) - radius)
      const cap = 12 + 0.43 * slope
      return Math.min(cap, Math.max(12 - 2.2 * slope, h))
    })
  }
  for (const id of ['kings-landing', 'pentos', 'white-harbor']) {
    const capital = id === 'kings-landing'
    grade(id, capital ? 56 : 44, (x, z, h) => {
      const headland = capital ? 19 : 13.1
      const inlet = Math.max(z - headland + 0.061 * x, capital ? (x - 16) * 0.72 : -30)
      const coast = 12 - 19 * ease((inlet + 2) / 4)
      if (capital) {
        const market = 12 - 18 * ease((z - 21) / 6)
        return market + (coast - market) * ease((x + 13) / 13)
      }
      return x > 19 ? h + (coast - h) * ease((26 - x) / 7) : coast
    })
    // Keep the approach navigable past the ends of the piers.
    grade(id, 69, (x, z, h) => {
      const lane = capital ? x - 10 - (z - 27) * 0.41 : x + (z - 18) * 0.68
      const width = capital ? 17 : 13
      return h - (h + 6) * ease((z - (capital ? 19 : 14)) / 6) * ease((width + 8 - Math.abs(lane)) / 8)
    })
  }
  grade('pyke', 29, () => -5)
  grade('valyria', 58, (x, z) => -5 + 7 * noise(x / 6, z / 7))
  grade('volantis', 27, (_x, z, h) => h - (h + 6) * ease((8 - Math.abs(z - 15)) / 4))
  grade('casterly-rock', 35, (x, z, h) => Math.min(h, -6 + 56 * ease((x + 23 - 0.2 * Math.abs(z)) / 10)))
  grade(
    'dragonstone',
    35,
    (x, z) => -6 + 18 * ease((19 - Math.hypot(x, z * 1.1) + noise(x / 5, z / 5) * 3) / 7),
  )
  grade('riverrun', 29, (x, z) => {
    const edge = Math.max(z - 9, Math.abs(x) - 0.66 * (z + 13))
    return 12 - 18 * ease((edge + 1) / 5) + 16 * ease((edge - 8) / 5)
  })
  grade('the-twins', 26, (x, z, h) => -6 + (Math.max(h, 11) + 6) * ease((Math.abs(x + z * 0.08) - 7) / 6))
  grade('castle-black', 26, () => 12)
  grade('the-eyrie', 20, (x, z, h) => Math.min(h, 12 + 55 * ease((13 - Math.hypot(x, z)) / 8)))
  grade('gates-of-the-moon', 12, () => 13)
  grade('harrenhal', 30, (x, z, h) => 12 + (h - 12) * ease(Math.max(Math.abs(x) - 20, Math.abs(z) - 15) / 8))
  grade('qarth', 45, (x, z, h) => 12 + (Math.min(h, 17) - 12) * ease((Math.hypot(x, z) - 24) / 8))
  grade('meereen', 40, (x, z) => 12 + ease((Math.hypot(x, z) - 20) / 7) * noise(x / 7, z / 7))
  grade('sunspear', 31, (x, z, h) => 12 + (h - 12) * ease((Math.hypot(x, z) - 17) / 8))
  grade('the-trident', 15, () => -4)
  grade('blackwater-rush', 15, () => -4)
  // Preserve nearby pins where channels cross the edge of a second site.
  for (const id of ['driftmark', 'griffins-roost', 'bloody-gate', 'lorath', 'castamere', 'blackwater-rush']) {
    grade(id, id === 'blackwater-rush' ? 14 : 19, (x, z, h) => {
      if (id === 'blackwater-rush') return -5
      const r = Math.hypot(x, z)
      return 12 + (Math.min(h, 14) - 12) * ease((r - 10) / 5)
    })
  }
  // Directional occlusion from higher ground to the northwest.
  for (let k = 0; k < pos.count; k++) {
    let occlusion = 0
    for (let i = 1; i <= 32 && i <= k % stride && i * stride <= k; i += i < 5 ? 1 : 3) {
      const dh = pos.getY(k - i - Math.floor(i * 0.65) * stride) - pos.getY(k)
      occlusion = Math.max(occlusion, dh / ((i * W) / n + 3))
    }
    attributes[k * 4 + 3] = clamp(occlusion - 0.28)
  }
  mesh.setAttribute('biome', new T.BufferAttribute(attributes, 4))
  mesh.computeVertexNormals()
  function height(x: number, z: number) {
    const a = clamp((x / W) * n, 0, n - 0.001),
      b = clamp((z / D) * m, 0, m - 0.001)
    const i = Math.floor(a) + Math.floor(b) * stride,
      u = a % 1,
      v = b % 1
    return (
      (1 - v) * ((1 - u) * pos.getY(i) + u * pos.getY(i + 1)) +
      v * ((1 - u) * pos.getY(i + stride) + u * pos.getY(i + stride + 1))
    )
  }
  return { mesh, height }
}

export function cartography() {
  const ctx = drawing(2)
  ctx.globalCompositeOperation = 'lighter'
  for (const r of routes) {
    if (r.kind !== 'road') continue
    ctx.beginPath()
    ctx.strokeStyle = '#f00'
    ctx.lineWidth = 1.04
    ctx.setLineDash([4, 2])
    r.points.forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.stroke()
  }
  ctx.setLineDash([])
  ctx.strokeStyle = '#00f'
  ctx.lineWidth = 2.2
  ctx.stroke(new Path2D('M1054 283Q979 323 1012 425T945 564T1023 656'))
  return new T.CanvasTexture(ctx.canvas)
}
