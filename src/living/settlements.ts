import { architecture, type Point } from './architecture'
import { foundation } from './foundations'
import { west } from './westeros'
import { east } from './essos'
import { outpost } from './outposts'
import * as T from 'three'
import { locations } from '../data/locations'
import { routeById } from '../data/routes'
import { depth, random } from './terrain'

// Batch each location separately so distant detail can be culled.
// Base height lets the masonry rise in courses without separate objects.
export function settlements(height: (x: number, z: number) => number, detail: boolean) {
  // Material indices correspond to townFragment in shaders.ts.
  // -1 ice, 0 masonry, 1 window, 2 roof, 3 wood, 4 rock, 5 metal,
  // 6 greenery, 7 linen, 8 heraldry, 9 flame, 10 leaf spray.
  let rng = random(314)
  const indices: number[] = [],
    fires: number[] = [],
    chimneys: number[] = []
  const positions: number[] = [],
    colours: number[] = [],
    bases: number[] = [],
    centers: number[] = []
  function vertex(px: number, py: number, pz: number, hex: number, shade: number, kind: number) {
    positions.push(x + px, base + py, z + pz)
    colours.push(
      ((hex >> 16) / 255) * shade,
      (((hex >> 8) & 255) / 255) * shade,
      ((hex & 255) / 255) * shade,
      kind,
    )
    bases.push(base)
    centers.push(x, z)
  }
  let x = 0,
    z = 0,
    base = 0
  function solid(
    dx: number,
    dz: number,
    y: number,
    r: number,
    top: number,
    h: number,
    hex: number,
    sides = 8,
    kind = 0,
    aspect = 1,
  ) {
    if (kind === 1) fires.push(x + dx, base + y + h * 0.5, z + dz)
    function point(i: number, upper: boolean, center = false) {
      const a = ((i + 0.5) * Math.PI * 2) / sides
      const radius = center ? 0 : upper ? top : r
      vertex(
        dx + Math.cos(a) * radius,
        y + (upper ? h : 0),
        dz + Math.sin(a) * radius * aspect,
        hex,
        upper ? 1 : 0.78,
        kind,
      )
    }
    const offset = bases.length
    point(0, true, true)
    for (let i = 0; i < sides; i++) {
      point(i, false)
      if (top) point(i, true)
      const left = offset + 1 + i * (top ? 2 : 1)
      const right = offset + 1 + ((i + 1) % sides) * (top ? 2 : 1)
      if (top) indices.push(left, left + 1, right, right, left + 1, right + 1, left + 1, offset, right + 1)
      else indices.push(left, offset, right)
    }
  }
  function block(a: number, b: number, y: number, w: number, d: number, h: number, colour: number, kind = 0) {
    solid(a, b, y, w * 0.7071, w * 0.7071, h, colour, 4, kind, d / w)
  }
  function hall(
    a: number,
    b: number,
    y: number,
    w: number,
    d: number,
    h: number,
    colour: number,
    roof: number,
  ) {
    block(a, b, y, w, d, h, colour)
    // A timber gable with overhanging slates and capped chimney stacks.
    const peak = y + h + d * 0.46
    // A toe of rubble masonry ties dwellings on steep quays to the cliff.
    const foot =
      Math.min(
        ...[-1, 1].flatMap((u) => [-1, 1].map((v) => height(x + a + u * w * 0.61, z + b + v * d * 0.61))),
      ) - base
    if (foot < y) block(a, b, foot - 1, w + 0.12, d + 0.12, y - foot + 1.08, 0x726354, 4)
    if (w > 2.4 && Math.sin(a * 75 + b * 13) > 0.67)
      chimneys.push(x + a + w * 0.31, base + peak + 0.86, z + b)
    const start = bases.length
    const tile = (u: number, v: number, ridge = false) =>
      vertex(
        a + (w * 0.5 + 0.21) * u,
        ridge ? peak : y + h,
        b + v * (d * 0.5 + 0.18),
        roof,
        ridge ? 1 : 0.78,
        2,
      )
    for (const sign of [-1, 1]) {
      tile(-1, sign)
      tile(1, sign)
      tile(1, 0, true)
      tile(-1, sign)
      tile(1, 0, true)
      tile(-1, 0, true)
      tile(sign, 1)
      tile(sign, -1)
      tile(sign, 0, true)
    }
    for (let i = 0; i < 18; i++) indices.push(start + i)
    if (Math.sin(a * 75 + b * 13) > 0.06) {
      block(a + w * 0.31, b, peak - 1.1, 0.36, 0.41, 1.63, colour)
      block(a + w * 0.31, b, peak + 0.48, 0.48, 0.5, 0.14, roof)
    }
    for (let i = 0.54; i < w - 0.23; i += 1.12)
      for (let j = h - 1.35; j > 0.25; j -= 2.6) {
        block(a + i - w * 0.5, b + d * 0.5, y + j, 0.29, 0.14, 0.72, 0x241e19, 1)
      }
  }
  // Build directly into the shared buffers, then orient all the parts around
  // their common pivot, including the chimney smoke and window lights.
  function rotate(a: number, b: number, angle: number, build: () => void, vertical = false) {
    const buffers = [positions, chimneys, fires]
    const starts = buffers.map((buf) => buf.length)
    build()
    const c = Math.cos(angle),
      s = Math.sin(angle)
    buffers.forEach((buf, index) => {
      for (let i = starts[index]; i < buf.length; i += 3) {
        const j = i + (vertical ? 1 : 2)
        const u = buf[i] - x - a,
          v = buf[j] - (vertical ? base : z) - b
        buf[i] += u * (c - 1) - v * s
        buf[j] += u * s + v * (c - 1)
      }
    })
  }
  function district(port: boolean) {
    const pick = (options: number[]) => options[Math.floor(rng() * options.length)]
    const tiles = port
      ? [0x504542, 0x485455, 0x765443, 0x477770]
      : [0x994d34, 0x783828, 0x8e5743, 0xb0643d, 0x644439, 0x683c30]
    const plaster = port ? [0xb9aa94, 0xb7ad94, 0x919181] : [0xb79e82, 0xc8a887, 0xb48562, 0x9a7966]
    const spacing = detail ? 2.55 : 3.35
    for (let j = -53; j < 55; j += spacing) {
      const bend = 2.6 * Math.sin(j * 0.125)
      for (let i = -61; i < (port ? 54 : 14); i += spacing) {
        const a = i + bend + rng() * 0.41,
          b = j + Math.sin(i * 0.18) * 1.52
        const r = Math.hypot(a, b)
        if (
          r > (port ? 49 : 58) ||
          r < (port ? 16 : 19) ||
          rng() < 0.08 ||
          Math.abs(i + 24) < 1.6 ||
          Math.abs(j + 17) < 1.4
        )
          continue
        if (
          !port &&
          (Math.hypot(a + 36, b + 2) < 9 ||
            Math.hypot(a + 18, b + 27) < 9.5 ||
            Math.hypot(a + 23, b - 17) < 6)
        )
          continue
        if (port && Math.abs(Math.abs(a) - 22) < 10 && Math.abs(b + 8) < 10) continue
        if (!port && (b > 18 || (b > 14 && a > -15))) continue
        const y = height(x + a, z + b)
        if (
          y < 8 ||
          y > 25 ||
          Math.abs(height(x + a, z + b + 1.4) - height(x + a, z + b - 1.4)) > 2.96 ||
          Math.abs(height(x + a + 1, z + b) - height(x + a - 1, z + b)) > 2.6
        )
          continue
        const width = spacing * (0.61 + rng() * 0.27),
          h = 2.3 + rng() ** 1.5 * 3.8
        const dir = 0.29 * Math.cos(j * 0.125) + (rng() > 0.65 ? 1.57 : 0)
        const col = pick(plaster)
        rotate(a, b, dir, () => {
          hall(a, b, y - base - 1.48, width, spacing * 0.66, h, col, pick(tiles))
          if (h > 4) block(a, b, y - base + h - 1.83, width + 0.16, spacing * 0.66 + 0.17, 0.15, 0x655541)
        })
      }
    }
  }

  function face(a: Point, b: Point, c: Point, d: Point | null, color: number, kind = 0) {
    const start = bases.length
    vertex(...a, color, 1, kind)
    vertex(...b, color, 1, kind)
    vertex(...c, color, 1, kind)
    indices.push(start, start + 1, start + 2)
    if (d) {
      vertex(...d, color, 1, kind)
      indices.push(start, start + 2, start + 3)
    }
    if (kind === 10) {
      for (let j = 0; j < 4; j++) {
        const at = (start + j) * 4
        colours[at] = Number(j === 1 || j === 2)
        colours[at + 1] = Number(j >= 2)
        colours[at + 2] = color === 0xb12626 ? 1 : color === 0x3e5448 ? 0.5 : 0
      }
    }
  }
  function cloth(
    a: Point,
    b: Point,
    c: Point,
    d: Point,
    index: number,
    u: number,
    v: number,
    cols: number,
    rows: number,
  ) {
    const start = colours.length
    face(a, b, c, d, 0, 8)
    for (let j = 0; j < 4; j++) {
      colours[start + 4 * j] = (u + Number(j === 1 || j === 2)) / cols
      colours[start + 4 * j + 1] = (v + Number(j >= 2)) / rows
      colours[start + 4 * j + 2] = index
    }
  }
  const meshes: { geo: T.BufferGeometry; id: string; x: number; z: number }[] = []
  const effects = new Map<string, { lights: [number, number]; smoke: [number, number] }>()
  let firstLight = 0,
    firstSmoke = 0
  function markEffects(id: string) {
    effects.set(id, {
      lights: [firstLight, fires.length / 3 - firstLight],
      smoke: [firstSmoke, chimneys.length / 3 - firstSmoke],
    })
    firstLight = fires.length / 3
    firstSmoke = chimneys.length / 3
  }
  function finish(id: string) {
    if (!bases.length) return
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    geo.setAttribute('pigment', new T.Float32BufferAttribute(colours, 4))
    geo.setAttribute('anchor', new T.Float32BufferAttribute(centers, 2))
    geo.setAttribute('base', new T.Float32BufferAttribute(bases, 1))
    geo.setIndex(indices)
    meshes.push({ geo, id, x, z })
    markEffects(id)
    positions.length = colours.length = centers.length = bases.length = indices.length = 0
  }
  const wall = routeById['the-wall-line'].points
  for (let i = 1; i < wall.length; i++) {
    const [a, b] = wall[i - 1],
      [c, d] = wall[i]
    for (x = a; x < c; x += 2) {
      z = depth(b + ((d - b) * (x - a)) / (c - a)) - 5
      const top = 35.2 + rng() * 0.21
      block(0, 0, -1, 2.12, 5.17, top + 1, 0xd8e5ee, -1)
      block(0, 0, top, 2.16, 5.48, 0.35, 0xe1edf2, -1)
      for (const side of [-1, 1]) {
        block(0, side * 2.57, top + 0.27, 2.19, 0.36, 0.48, 0xdfebf4, -1)
        const cleft = Math.abs(x - 352) < 4
        solid(
          0,
          side * 2.28,
          0,
          cleft ? 1.21 : 2.16 + rng(),
          0.32 + rng(),
          top - 0.27 - rng() * 3,
          0xa9d1e0,
          6,
          -1,
          0.69,
        )
        if (!cleft)
          for (let j = 0; j < 3; j++)
            solid(
              rng() * 2,
              side * (3.32 + 2 * rng()),
              1,
              2 + rng() * 1.3,
              0.28,
              13 + rng() * 10,
              0xaacce1,
              6,
              -1,
            )
      }
    }
  }
  finish('the-wall')
  for (const place of locations) {
    x = place.x
    z = depth(place.y)
    base = height(x, z)
    const id = place.id

    if (id === 'winterfell' || id === 'the-wall') continue
    base = foundation(id, base)
    rng = random(314 + x + Math.floor(z))
    const kit = architecture(
      id,
      place.regionId,
      detail,
      (a, b) => height(x + a, z + b) - base,
      solid,
      block,
      rotate,
      face,
      cloth,
      (a, y, b) => chimneys.push(x + a, base + y, z + b),
      (a, y, b) => fires.push(x + a, base + y, z + b),
    )
    if (id === 'kings-landing') district(false)
    // Terraced mud-brick districts cut by avenues, with smaller pyramids and
    // a procession of columns along the front of the Great Pyramid.
    if (id === 'meereen' || id === 'sunspear') {
      const spacing = detail ? 3.5 : 4.9
      for (let u = -48; u <= 48; u += spacing)
        for (let v = -44; v < 44; v += spacing) {
          const r = Math.hypot(u, v)
          if (r > 49 || Math.min(Math.abs(u), Math.abs(v)) < 1.6 || rng() < 0.18) continue
          if (
            id === 'meereen'
              ? Math.max(Math.abs(u), Math.abs(v)) < 19 ||
                Math.hypot(u + 25, v - 13) < 11 ||
                Math.hypot(Math.abs(u) - 27, v + 15) < 10
              : r < 19
          )
            continue
          if ((id === 'meereen' && u < -35) || (v > 14 && Math.abs(u) < 8)) continue
          const ground = height(x + u, z + v)
          if (
            ground < 8 ||
            ground > 20 ||
            Math.abs(height(x + u, z + v + 1.8) - height(x + u, z + v - 1.8)) > 3.41
          )
            continue
          const h = 1.45 + rng() * 2.93
          const ochre = rng() > 0.5 ? 0xcb9e6b : 0xe9c798
          block(u, v, ground - base - 2, spacing * 0.86, spacing * 0.84, h + 2, ochre)
          block(u, v, ground - base + h, spacing * 0.9, spacing * 0.88, 0.21, 0xe6c58b)
          if (rng() > 0.57) block(u + 0.32, v, ground - base + h, 1.8, 1.9, 1.34, ochre)
          block(u, v + spacing * 0.42, ground - base + h - 1, 0.37, 0.21, 0.62, 0x573821, 1)
        }
    }
    if (id === 'braavos') {
      district(true)
      const bronze = 0x668178,
        patina = 0x465c54,
        gilt = 0xb4975f
      // Two separate rock piers support a striding guard over the channel.
      for (const sign of [-1, 1]) {
        const a = sign * 10
        for (let i = 0; i < 48; i++) {
          const u = a + sign * rng() * 7 - 2 * sign,
            v = rng() * 14 - 7
          solid(u, v, -2, 2.5 + rng() * 2, rng() * 1.9, 10 + rng() * 8, 0x605e56, 6)
        }
        solid(a, 0, 12, 4.1, 3, 3, patina, 16, 0, 1.38)
        solid(a, 1, 14, 2.2, 1.62, 1.72, bronze, 14, 0, 1.76)
        rotate(
          a,
          15,
          sign * 0.335,
          () => {
            solid(a, 0, 14, 1.52, 1.93, 6, patina, 14)
            solid(a, 0, 19, 1.93, 1.56, 3, bronze, 14)
            solid(a, 0, 21.6, 1.77, 1.82, 1.3, gilt, 14)
            solid(a, 0, 22.5, 1.9, 2.67, 8, bronze, 16)
            solid(a, 0.84, 21, 1.27, 0.86, 2.7, patina, 14)
          },
          true,
        )
      }
      solid(0, 0, 27, 7, 4.16, 6, patina, 20, 0, 0.57)
      for (let j = 0; j < 31; j++) {
        const a = (j * 6.283) / 31
        rotate(
          0,
          33,
          Math.sin(a) * 0.38,
          () => solid(4.52 * Math.sin(a), 2.89 * Math.cos(a), 27.4, 0.68, 0.4, 5.6, bronze, 7),
          true,
        )
      }
      for (const [y, r, t, h, col] of [
        [32, 4.7, 4.58, 1, gilt],
        [33, 4.4, 5.2, 4, bronze],
        [37, 5.2, 6.7, 3, bronze],
        [40, 6.7, 5.7, 2, bronze],
        [42, 5.7, 2.15, 1.45, patina],
        [43, 1.75, 1.83, 2.1, bronze],
        [44, 1.94, 2.35, 3.52, bronze],
        [47, 2.74, 2.15, 1.85, patina],
        [48.8, 2.2, 0.1, 1.38, patina],
      ]) {
        solid(0, 0, y, r, t, h, col, 20, 0, y >= 43 ? 1 : 0.62)
      }
      for (const s of [-1, 1]) {
        block(s * 0.86, 2.07, 46, 0.7, 0.23, 0.21, 0xffab40, 1)
        block(s * 1.63, 1.38, 44, 0.66, 1.08, 3.4, patina)
        solid(s * 2.86, 1.5, 37, 2.35, 2.26, 3.8, bronze, 16, 0, 0.95)
        solid(s * 6, 0, 39, 2.34, 2.1, 2.9, patina, 14)
      }
      block(0, 2.31, 45, 0.42, 0.32, 2.26, patina)
      solid(0, 0, 46.92, 2.86, 2.83, 0.43, gilt, 20)
      block(0, -0.5, 49, 0.54, 4.73, 1.8, 0x623d2b)
      rotate(
        -6,
        40,
        0.96,
        () => {
          solid(-6, 0, 40, 1.9, 1.34, 7, bronze, 14)
          solid(-6, 0, 46, 1.6, 1.03, 6, patina, 14)
          solid(-6, 0, 51, 1.27, 1.32, 2, gilt, 14)
          solid(-6, 0, 53, 1.4, 1.21, 1.9, bronze, 12)
        },
        true,
      )
      rotate(
        -17.4,
        48,
        0.34,
        () => {
          solid(-17.4, 0, 44, 0.4, 0.4, 6, gilt)
          block(-17.4, 0, 49.46, 5, 0.8, 0.46, gilt)
          solid(-17.4, 0, 50, 1.06, 0.69, 7, 0x9b9f91, 4, 0, 0.46)
          solid(-17.4, 0, 57, 0.69, 0, 2, 0x9b9f91, 4, 0, 0.46)
        },
        true,
      )
      solid(7, 0, 33, 1.38, 2.13, 7, bronze, 12)
      // Riveted convex shield, turned to face the harbor.
      for (let j = 0; j < 50; j++) {
        const a = (j * Math.PI) / 25
        const u = 7 + 6 * Math.cos(a),
          v = 35 + 6 * Math.sin(a)
        solid(u, 3, v, 0.22, 0.22, 0.4, gilt)
        const start = positions.length
        for (const r of [0, 1.8, 5.85, 6.24]) {
          for (const t of [a, a + Math.PI / 25])
            vertex(
              7 + r * Math.cos(t),
              35 + r * Math.sin(t),
              4.7 - r * r * 0.054,
              r === 6.24 ? gilt : patina,
              1,
              0,
            )
        }
        for (let i = start / 3; i < start / 3 + 6; i += 2) indices.push(i, i + 1, i + 2, i + 1, i + 3, i + 2)
      }
    }

    if (place.kind === 'city' && !['braavos', 'meereen', 'kings-landing', 'vaes-dothrak'].includes(id)) {
      const inner = id === 'qarth' ? 24 : ['pentos', 'oldtown', 'white-harbor'].includes(id) ? 16 : 11
      for (let j = 0; j < 360; j++) {
        const a = j * 2.4,
          r = inner + Math.sqrt(j) * 0.77,
          dx = r * Math.sin(a),
          dz = r * Math.cos(a)
        if (
          (id === 'qarth' && dz > 0 && Math.abs(dx) < 12) ||
          Math.abs(dx) < 1.75 ||
          Math.abs(dz) < 1.3 ||
          (!detail && j % 3 === 0)
        )
          continue
        if (
          (id === 'oldtown' && dx < -8 && dz < 2 && dz > -11) ||
          (id === 'volantis' && dz > 8) ||
          (id === 'white-harbor' && dx > 17) ||
          (id === 'yunkai' && dx > 16)
        )
          continue
        const floor = height(x + dx, z + dz)
        if (
          floor < 8 ||
          floor > 23 ||
          Math.abs(height(x + dx + 1.31, z + dz) - height(x + dx - 1.31, z + dz)) > 2.83 ||
          Math.abs(height(x + dx, z + dz + 1.29) - height(x + dx, z + dz - 1.29)) > 2.89
        )
          continue
        const cityStone =
          id === 'astapor'
            ? 0xb15d3a
            : id === 'yunkai'
              ? 0xdab667
              : id === 'white-harbor'
                ? 0xcad0c9
                : 0xc4ad8d
        if (id === 'qarth' || id === 'astapor' || id === 'yunkai')
          block(dx, dz, floor - base - 1.7, 2.21, 2.27, 3.33 + rng() * 3, cityStone)
        else
          rotate(dx, dz, -a, () =>
            hall(
              dx,
              dz,
              floor - base - 1.66,
              1.89 + rng() * 0.69,
              1.87,
              3 + rng() * 2.67,
              cityStone,
              z < 490 ? 0x54565a : 0x985539,
            ),
          )
      }
    }
    if (!west(kit) && !east(kit)) outpost(kit, place.kind === 'city')
    finish(id)
  }
  return { meshes, fires, chimneys, effects, markEffects }
}
