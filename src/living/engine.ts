import * as T from 'three'
import { regionFeatures } from '../data/regions'
import { siteById } from '../data/sites'
import { locations, majorLocationIds } from '../data/locations'
import { controlBySeason } from '../data/control'
import { seat, winterfell } from './winterfell'
import { regionPaint, sigilSrc } from '../lib/banners'
import { focusRegionId } from '../lib/focus'
import { prefersReducedMotion } from '../lib/motion'
import type { AtlasContextValue } from '../state/useAtlas'
import { navigation } from './camera'
import { forest, forestVertex, grow } from './forest'
import { standards } from './standards'
import { settlements } from './settlements'
import { W, D, depth, clamp, ease, random, makeTerrain, drawing, cartography } from './terrain'
import * as shaders from './shaders'
import { bookmark, type Lens, type Light, type Quality } from './view'
import { locate } from './history'

export type Settings = {
  atlas: AtlasContextValue
  light: Light
  lens: Lens
  touring: boolean
  overview: number
  paused: boolean
  scenic: boolean
}
const realms = regionFeatures.map((r) => {
  const path = new Path2D()
  const polygons = r.geometry.type === 'Polygon' ? [r.geometry.coordinates] : r.geometry.coordinates
  for (const polygon of polygons)
    for (const ring of polygon) {
      for (const [x, y] of ring) path.lineTo(x, y)
      path.closePath()
    }
  return { path, id: r.properties.id }
})

// Warm and cold parts of the day share the same shader programs.
const lights = {
  Sunrise: [0.91, 0.12, 0.87, 0xf7bf91, 0xffb07a],
  Daylight: [1.12, 0, 0, 0xa1c2cd, 0xffebbd],
  Sunset: [0.86, 0.24, 1, 0xd78e68, 0xff883b],
  Twilight: [0.64, 0.72, 0.6, 0x696485, 0xbe92bc],
  Night: [0.52, 1, 0.17, 0x253958, 0x759fdf],
}
const rgb = (hex: number) => new T.Color(hex).convertLinearToSRGB()
export async function loadMaterials() {
  const files = ['surfaces', 'conifers', 'horizon', 'orbit', 'stark', 'bolton', 'winterfell', 'architecture']
  return Promise.all(
    files.map(async (name) => {
      const image = new Image()
      image.src =
        name === 'stark' || name === 'bolton'
          ? sigilSrc(name)
          : import.meta.env.BASE_URL + 'living/' + name + '.webp'
      await image.decode()
      return image
    }),
  )
}

export function createEngine(
  root: HTMLDivElement,
  quality: Quality,
  initial: Settings,
  images: HTMLImageElement[],
  interrupt: () => void,
  fail: () => void,
) {
  const canvas = root.querySelector('canvas')!
  const gl = canvas.getContext('webgl2', { antialias: quality !== 'Low', alpha: false })
  if (!gl) throw Error('WebGL 2 unavailable')
  const renderer = new T.WebGLRenderer({ canvas, context: gl })
  renderer.debug.onShaderError = fail
  const scene = new T.Scene()
  const reduced = prefersReducedMotion()
  const detail = quality === 'High' || (quality === 'Balanced' && canvas.clientWidth > 760)
  const { mesh, height } = makeTerrain(detail)
  const nav = navigation(canvas, height, reduced, interrupt)
  const { camera, current } = nav
  const rng = random(42)
  const grain = new T.DataTexture(
    Uint8Array.from({ length: 65536 }, () => rng() * 256),
    256,
    256,
    T.RedFormat,
  )
  grain.wrapS = grain.wrapT = T.RepeatWrapping
  grain.minFilter = grain.magFilter = T.LinearFilter
  grain.needsUpdate = true
  const paper = new T.Texture(document.querySelector('.leaflet-image-layer')!)
  // Leaflet changes the element's display dimensions on zoom. Only the
  // intrinsic resolution is valid for GPU texture allocation.
  paper.generateMipmaps = false
  paper.minFilter = T.LinearFilter
  paper.needsUpdate = true
  const coastData = new Uint8Array(mesh.attributes.position.count)
  const count = mesh.parameters.widthSegments + 1
  for (let i = 0; i < coastData.length; i++) {
    if (mesh.attributes.position.getY(i) <= 0) continue
    for (let j = -3; j <= 3; j++)
      for (let k = -3; k <= 3; k++) {
        const idx = i + count * j + k
        coastData[idx] = Math.max(coastData[idx], 255 - Math.sqrt(j * j + k * k) * 68)
      }
  }
  const coast = new T.DataTexture(coastData, count, mesh.parameters.heightSegments + 1, T.RedFormat)
  coast.magFilter = coast.minFilter = T.LinearFilter
  coast.needsUpdate = true
  const domains = drawing(),
    old = drawing()
  // Bake one orthographic sun projection for static scenery. The red channel
  // contains the highest caster, in map units, along each ray of light.
  const size = detail ? 3072 : 1536
  const shadow = new T.WebGLRenderTarget(size, (size * 2) / 3, { format: T.RedFormat })
  const [surfaces, conifers, horizon, orbit, stark, bolton, stonework, architecture] = images.map((image) => {
    const tex = new T.Texture(image)
    tex.anisotropy = detail ? 4 : 2
    tex.needsUpdate = true
    return tex
  })
  horizon.wrapS = T.MirroredRepeatWrapping
  const ground = height(seat.x, seat.z)
  const atlasKeep = winterfell(ground, detail)
  const keepSize = detail ? 1024 : 512
  const keepDepth = new T.WebGLRenderTarget(keepSize, keepSize, { format: T.RedFormat })
  const banners = standards()
  const streetDepth = new T.WebGLRenderTarget(keepSize, keepSize, { format: T.RedFormat })
  const uniforms = {
    banners: { value: banners.texture },
    architecture: { value: architecture },
    streetDepth: { value: streetDepth.texture },
    streetOrigin: { value: new T.Vector2(-300, -300) },
    winterOrigin: { value: new T.Vector3(seat.x, ground, seat.z) },
    stonework: { value: stonework },
    heraldry: { value: stark },
    keepDepth: { value: keepDepth.texture },
    center: { value: new T.Vector2() },
    viewport: { value: 0 },
    orbit: { value: orbit },
    surfaces: { value: surfaces },
    conifers: { value: conifers },
    horizon: { value: horizon },
    shadowField: { value: shadow.texture },
    dry: { value: 0 },
    valley: { value: 0 },
    alpine: { value: 0 },
    rise: { value: 0 },
    time: { value: 0 },
    grain: { value: grain },
    coast: { value: coast },
    parchment: { value: paper },
    lines: { value: cartography() },
    domains: { value: new T.CanvasTexture(domains.canvas) },
    oldDomains: { value: new T.CanvasTexture(old.canvas) },
    shift: { value: 1 },
    roads: { value: 0 },
    night: { value: 0 },
    lightLevel: { value: 1 },
    dusk: { value: 0 },
    cold: { value: 0 },
    range: { value: 0 },
    sun: { value: rgb(0xffebbd) },
    haze: { value: rgb(0xa1c2cd) },
  }
  function surface(geometry: T.BufferGeometry, vertexShader: string, fragmentShader: string) {
    const object = new T.Mesh(
      geometry,
      new T.ShaderMaterial({ uniforms, vertexShader, fragmentShader, side: T.DoubleSide }),
    )
    scene.add(object)
    return object
  }
  const castle = surface(atlasKeep.geo, shaders.winterVertex, shaders.winterFragment)
  // Bake a local height texture once. It lets courtyard edges, stonework and
  // snow receive contact shading even below world shadow-map resolution.
  const overhead = new T.ShaderMaterial({
    uniforms,
    side: T.DoubleSide,
    vertexShader: `uniform vec3 winterOrigin;
    void main(){
      gl_Position=vec4((position.xz-winterOrigin.xz)/40.,1.-position.y/24.,1.);
    }`,
    fragmentShader: `void main(){gl_FragColor=vec4(1.-gl_FragCoord.z,0.,0.,1.);}`,
  })
  const localCamera = new T.OrthographicCamera(-40, 40, 40, -40, 0, 100)
  localCamera.position.set(seat.x, 80, seat.z)
  localCamera.lookAt(seat.x, 0, seat.z)
  scene.overrideMaterial = overhead
  renderer.setRenderTarget(keepDepth)
  renderer.render(scene, localCamera)
  renderer.setRenderTarget(null)
  scene.overrideMaterial = null
  overhead.dispose()
  surface(mesh, shaders.groundVertex, shaders.groundFragment)
  const buildings = settlements(height, detail)
  buildings.fires.push(...atlasKeep.fires)
  buildings.chimneys.push(...atlasKeep.chimneys)
  buildings.markEffects('winterfell')
  const towns = buildings.meshes.map(({ geo, ...entry }) => ({
    ...entry,
    model: surface(geo, shaders.townVertex, shaders.townFragment),
  }))
  // Only the nearest town needs a fine-scale occlusion map. Reuse a single
  // render target and refresh it on arrival, never during normal orbit.
  const survey = new T.ShaderMaterial({
    uniforms,
    side: T.DoubleSide,
    vertexShader: `uniform vec2 streetOrigin;
      void main(){gl_Position=vec4((position.xz-streetOrigin)/54.,1.-position.y/64.,1.);}`,
    fragmentShader: `void main(){gl_FragColor=vec4(1.-gl_FragCoord.z,0.,0.,1.);}`,
  })
  const sample = new T.Mesh(new T.BufferGeometry(), survey)
  sample.frustumCulled = false
  const surveyScene = new T.Scene()
  surveyScene.add(sample)
  let surveyed = ''
  function streets(x: number, z: number, distance: number) {
    let nearest,
      limit = 54
    const selected = state.atlas.selection
    const focus =
      selected?.kind === 'site'
        ? siteById[selected.id]?.parentId
        : selected?.kind === 'location'
          ? selected.id
          : undefined
    const active = focus && towns.find((t) => t.id === focus)
    // Models are larger than their footprints at continental scale. Inside
    // a selected city, cull neighbours that could intersect its courtyards.
    const local =
      active && focus !== 'the-wall' && distance < 240 && Math.hypot(active.x - x, active.z - z) < 52
    const fx =
      focus &&
      distance < 240 &&
      (local || (focus === 'winterfell' && Math.hypot(x - seat.x, z - seat.z) < 38))
        ? buildings.effects.get(focus)
        : undefined
    lightsAtNight.geometry.setDrawRange(fx?.lights[0] ?? 0, fx?.lights[1] ?? Infinity)
    smoke.geometry.setDrawRange(fx?.smoke[0] ?? 0, fx?.smoke[1] ?? Infinity)
    for (const town of towns) {
      const delta = Math.hypot(town.x - x, town.z - z)
      const wall = town.id === 'the-wall'
      const other = local && town !== active && !wall && Math.hypot(town.x - active.x, town.z - active.z) < 83
      town.model.visible =
        !other && uniforms.rise.value > 0.3 && (wall || delta < Math.max(135, distance * 1.85 + 70))
      if (town.model.visible && distance < 295 && !wall && delta < limit) {
        nearest = town
        limit = delta
      }
    }
    if (!nearest || nearest.id === surveyed) return
    surveyed = nearest.id
    uniforms.streetOrigin.value.set(nearest.x, nearest.z)
    sample.geometry = nearest.model.geometry
    renderer.setRenderTarget(streetDepth)
    renderer.render(surveyScene, localCamera)
    renderer.setRenderTarget(null)
  }
  const woods = surface(forest(height, detail), forestVertex, shaders.forestFragment)
  woods.frustumCulled = false
  const shadowMaterial = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms,
    vertexShader: `
      ${grow}
      void main(){
        vec3 q=position;
        if(tree.w>0.)q=growTree(position,uv);
        vec2 uv=(q.xz+q.y*vec2(1.22,.78))/vec2(1600.,1066.66667);
        gl_Position=vec4(uv*2.-1.,1.-q.y/110.,1.);
      }`,
    fragmentShader: `void main(){gl_FragColor=vec4((1.-gl_FragCoord.z)*220./255.,0.,0.,1.);}`,
  })
  shadowMaterial.defaultAttributeValues = {
    ...shadowMaterial.defaultAttributeValues,
    tree: [0, 0, 0, 0],
  } as typeof shadowMaterial.defaultAttributeValues
  scene.overrideMaterial = shadowMaterial
  renderer.setRenderTarget(shadow)
  const sunCamera = new T.OrthographicCamera(-2000, 2000, 2000, -2000, 0, 5000)
  sunCamera.position.set(800, 1800, D / 2)
  sunCamera.lookAt(800, 0, D / 2)
  renderer.render(scene, sunCamera)
  renderer.setRenderTarget(null)
  scene.overrideMaterial = null
  shadowMaterial.dispose()
  const ocean = surface(
    new T.PlaneGeometry(19000, 19000).rotateX(-Math.PI / 2),
    shaders.simpleVertex,
    shaders.oceanFragment,
  )
  ocean.material.transparent = true
  ocean.material.forceSinglePass = true
  const sky = surface(new T.SphereGeometry(13000, 24, 16), shaders.simpleVertex, shaders.skyFragment)
  sky.material.side = T.BackSide
  const mist = surface(
    new T.PlaneGeometry(4300, 3200).rotateX(-Math.PI / 2).translate(800, 91, D / 2),
    shaders.simpleVertex,
    shaders.cloudFragment,
  )
  mist.material.transparent = true
  mist.material.depthWrite = false
  function motes(points: number[], smoke: boolean) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    const particles = new T.Points(
      geo,
      new T.ShaderMaterial({
        uniforms,
        defines: smoke ? { SMOKE: 1 } : {},
        vertexShader: shaders.hearthVertex,
        fragmentShader: shaders.hearthFragment,
        transparent: true,
        depthWrite: false,
        blending: smoke ? T.NormalBlending : T.AdditiveBlending,
      }),
    )
    scene.add(particles)
    return particles
  }
  const lightsAtNight = motes(buildings.fires, false)
  const smoke = motes(buildings.chimneys, true)
  const snowGeo = new T.BufferGeometry()
  snowGeo.setAttribute(
    'position',
    new T.Float32BufferAttribute(Array.from({ length: detail ? 2700 : 1050 }, rng), 3),
  )
  const snow = new T.Points(
    snowGeo,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
      uniform float time,cold;
      varying float opacity;
      void main(){
        float wind=time*.018+sin(time*.23)*(.05+.64*smoothstep(.8,1.35,cold));
        vec3 v=fract(position+vec3(wind+sin(time+position.z*40.)*.008,-time*.092,0.));
        gl_Position=vec4(v.xy*2.-1.,0.,1.);
        gl_PointSize=1.+position.z*2.6;
        opacity=smoothstep(position.z*.76,position.z*.76+.3,cold)*.78;
      }`,
      fragmentShader: `varying float opacity;void main(){gl_FragColor=vec4(.91,.96,1.,opacity*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5))));}`,
    }),
  )
  snow.frustumCulled = false
  scene.add(snow)
  let state = initial,
    hover = '',
    previous = '',
    age = 0,
    frame = 0,
    disposed = false,
    foldAt = -1
  function paint() {
    const { season, layers, selection } = state.atlas
    const focus = focusRegionId(selection, season)
    const key = [season, layers.regions, focus, selection?.kind, state.lens, hover, state.scenic].join()
    if (key === previous) return
    previous = key
    old.save()
    old.resetTransform()
    old.clearRect(0, 0, W, 900)
    old.drawImage(domains.canvas, 0, 0)
    old.restore()
    domains.clearRect(0, 0, W, 900)
    if (layers.regions && !state.scenic)
      for (const { id, path } of realms) {
        const on = id === focus || id === hover
        if (
          state.lens !== 'Political' &&
          id !== hover &&
          (!on ||
            (state.lens === 'Landscape' &&
              selection?.kind !== 'region' &&
              selection?.kind !== 'battle' &&
              selection?.kind !== 'house'))
        )
          continue
        const paint = regionPaint(controlBySeason[season][id])
        domains.fillStyle = paint.fill
        domains.strokeStyle = on ? '#ffda7f' : paint.stroke
        domains.lineWidth = on ? 3 : 2
        domains.globalAlpha = state.lens === 'Political' ? (on ? 0.44 : 0.29) : id === hover ? 0.12 : 0.055
        domains.fill(path)
        domains.globalAlpha = id === hover ? 0.38 : on ? 0.85 : 0.7
        domains.stroke(path)
      }
    uniforms.shift.value = reduced ? 1 : 0
    uniforms.domains.value.needsUpdate = uniforms.oldDomains.value.needsUpdate = true
  }
  const point = new T.Vector3()
  const ray = new T.Raycaster()
  function regionAt(e: MouseEvent) {
    const box = canvas.getBoundingClientRect()
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - box.left) / box.width) * 2 - 1,
        1 - ((e.clientY - box.top) / box.height) * 2,
      ),
      camera,
    )
    if (ray.ray.direction.y >= 0) return ''
    let h = 0
    for (let j = 0; j < 5; j++) {
      ray.ray.at((h - camera.position.y) / ray.ray.direction.y, point)
      h = height(point.x, point.z)
    }
    if (h < 0) return ''
    return realms.find((r) => domains.isPointInPath(r.path, point.x, (point.z * 900) / D))?.id ?? ''
  }
  const listeners = new AbortController()
  const signal = listeners.signal
  canvas.addEventListener('webglcontextlost', fail, { signal })
  canvas.addEventListener(
    'pointermove',
    (e) => {
      const id = state.scenic || e.buttons || e.pointerType === 'touch' ? '' : regionAt(e)
      if (hover !== id) {
        hover = id
        paint()
      }
    },
    { signal },
  )
  canvas.addEventListener(
    'pointerleave',
    () => {
      hover = ''
      paint()
    },
    { signal },
  )
  canvas.addEventListener(
    'click',
    (e) => {
      if (nav.dragged() || state.scenic) return
      if (state.atlas.layers.places && !state.touring) {
        const box = canvas.getBoundingClientRect()
        // Use the projected footprint so the masonry itself can be tapped.
        const selected = locations.find((p) => {
          if (p.id !== 'winterfell' && !towns.find((t) => t.id === p.id)?.model.visible) return false
          if (current.distance > 500 && !majorLocationIds.has(p.id) && p.id !== 'valyria') return false
          const z = depth(p.y)
          point.set(p.x, height(p.x, z) + 8, z)
          const size = clamp((12 * box.height) / camera.position.distanceTo(point), 9, 85)
          point.project(camera)
          const dx = e.clientX - box.left - ((point.x + 1) * box.width) / 2
          const dy = e.clientY - box.top - ((1 - point.y) * box.height) / 2
          return point.z < 1 && Math.hypot(dx, dy) < size
        })
        if (selected) {
          state.atlas.setSelection({ kind: 'location', id: selected.id })
          state.atlas.flyTo(selected.x, selected.y, 1.5)
          return
        }
      }
      const id = regionAt(e)
      state.atlas.setSelection(id ? { kind: 'region', id } : null)
      state.atlas.setExpandedPresence(null)
    },
    { signal },
  )
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        quality === 'Low' ? 0.78 : quality === 'High' ? 1.8 : 1.25,
        Math.sqrt(2800000 / (w * h)),
      ),
    )
    renderer.setSize(w, h, false)
    uniforms.viewport.value = canvas.height
  }
  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  let labels: HTMLElement[] = [],
    paths: SVGPathElement[] = []
  let layoutKey = ''
  function update(next: Settings, first = false) {
    if (foldAt >= 0) return
    layoutKey = ''
    const { atlas } = next
    banners.change(atlas.season)
    uniforms.heraldry.value = controlBySeason[atlas.season].north === 'bolton' ? bolton : stark
    const last = state.atlas
    const target = locate(atlas.selection, atlas.season)
    const changed =
      atlas.selection !== last.selection ||
      (atlas.selection?.kind === 'character' && atlas.season !== last.season)
    paths = Array.from(root.querySelectorAll<SVGPathElement>('[data-trail]'))
    if (next.overview !== state.overview) {
      nav.frameTrail(paths.flatMap((el) => trailPoints(el)).map(([x, y]) => ({ x, z: depth(y) })))
    } else if (atlas.fitNonce !== last.fitNonce) nav.reset()
    else if (target && (changed || atlas.flyTarget !== last.flyTarget || (first && !bookmark.pose))) {
      const selection = atlas.selection
      if (selection?.kind === 'site' || selection?.kind === 'location') {
        const detail =
          selection.kind === 'location' &&
          atlas.flyTarget !== last.flyTarget &&
          atlas.flyTarget?.view === 'detail'
        nav.inspect(selection.id + (detail ? ':detail' : ''))
      } else {
        const phone = canvas.clientWidth < 670
        const placeDistance = phone ? 210 : 159
        const d =
          atlas.selection?.kind === 'region'
            ? 540
            : atlas.selection?.kind === 'character'
              ? 330
              : atlas.selection?.kind === 'route'
                ? 415
                : placeDistance
        const bearing: Record<string, number> = {
          'kings-landing': 0.21,
          'the-eyrie': -0.32,
          meereen: 0.49,
          braavos: -0.23,
          sunspear: -0.3,
          'castle-black': -0.33,
          'the-wall': 0.46,
          'casterly-rock': -0.49,
          'the-twins': 0.24,
          riverrun: -0.59,
          dragonstone: 0.4,
        }
        nav.focus(
          target.x,
          depth(target.y),
          d,
          ('id' in target ? bearing[target.id] : undefined) ??
            (next.touring ? -0.47 + (target.x % 13) * 0.07 : undefined),
          'id' in target && target.id === 'braavos'
            ? 27
            : 'id' in target && target.id === 'the-twins'
              ? 18
              : undefined,
        )
      }
    } else if (!target && atlas.flyTarget && atlas.flyTarget !== last.flyTarget && !atlas.selection)
      nav.focus(atlas.flyTarget.x, depth(atlas.flyTarget.y))
    state = next
    paint()
    labels = Array.from(root.querySelectorAll<HTMLElement>('[data-map-x]'))
  }
  function trailPoints(el: SVGPathElement) {
    return (el.dataset.trail ?? '')
      .split(' ')
      .filter(Boolean)
      .map((pair) => pair.split(',').map(Number))
  }
  update(initial, true)
  const chart = root.querySelector<HTMLElement>('.la-chart')!
  const needle = root.querySelector<HTMLElement>('.la-needle')!
  const overlay = root.querySelector<HTMLElement>('.la-pins')!
  function layout() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    const key = [w, h, ...camera.matrixWorld.elements, ...camera.projectionMatrix.elements]
      .map((n) => n.toFixed(5))
      .join()
    if (key === layoutKey) return
    layoutKey = key
    const taken: number[][] = []
    const project = (x: number, y: number, lift: number) => {
      const z = depth(y)
      point.set(x, Math.max(height(x, z), 0) + lift, z).project(camera)
      return [Math.round((1 + point.x) * w * 0.5), Math.round((1 - point.y) * h * 0.5), point.z]
    }
    chart.hidden =
      h < 560 ||
      state.touring ||
      !!state.atlas.selection ||
      current.distance < 1250 ||
      Math.abs(current.angle) > 0.2 ||
      Math.abs(current.x - 800) > 100
    if (!chart.hidden) {
      const [left, top] = project(340, 851, 58)
      const [right] = project(1110, 851, 58)
      chart.style.top = Math.max(w < 640 ? 200 : 100, top - 36) + 'px'
      chart.style.left = left + 'px'
      chart.style.width = right - left + 'px'
    }
    for (const el of labels) {
      const data = el.dataset
      const px = Number(data.mapX),
        py = Number(data.mapY)
      const [x, y, z] = project(px, py, Number(data.lift ?? 3))
      const separation = Math.hypot(px - current.x, depth(py) - current.z)
      const far =
        separation > current.distance * 0.84 ||
        (!!state.atlas.selection && current.distance < 270 && separation > 12)
      const half = w < 640 && el.classList.contains('la-stop') ? 15 : Number(data.width ?? 60)
      const near = ease((640 - current.distance) / 400)
      const top = y + Number(data.offset ?? 0) + near * Number(data.close ?? 0)
      const hide =
        current.distance < 39 ||
        (current.distance < 139 && state.atlas.selection?.kind === 'site') ||
        (far && !paths.length && current.distance < 680) ||
        z > 1 ||
        z < 0 ||
        x < half ||
        x > w - half ||
        top < (w < 600 ? (h < 750 ? 136 : 190) : h < 560 ? 92 : 102) ||
        top > h - (h < 560 ? 36 : 70) ||
        current.distance > Number(data.max ?? 10000) ||
        taken.some(
          ([a, b, r]) =>
            Math.abs(x - a) < half + r && Math.abs(top - b) < (state.lens === 'Political' ? 36 : 29),
        )
      if (el.hidden !== hide) el.hidden = hide
      if (hide) continue
      taken.push([x, top, half])
      el.style.transform = 'translate3d(' + x + 'px,' + top + 'px,0) translate(-50%,-50%)'
    }
    for (const el of paths) {
      const pts = trailPoints(el).map(([x, y]) => {
        return project(x, y, 6)
      })
      el.setAttribute(
        'd',
        pts
          .map(([x, y, z], i) => (i === 0 || z > 1 || pts[i - 1][2] > 1 ? 'M' : 'L') + x + ',' + y)
          .join(' '),
      )
    }
    needle.style.transform = 'rotate(' + current.angle + 'rad)'
  }

  const resume = !!bookmark.pose
  let last = performance.now()
  function render(now: number) {
    if (disposed) return
    frame = requestAnimationFrame(render)
    const delta = (now - last) / 1000
    if (delta < 1 / (quality === 'Low' ? 32 : 65)) return
    last = now
    const dt = Math.min(delta, 0.32)
    age += dt
    const folding = foldAt >= 0
    nav.tick(
      dt,
      !!state.atlas.selection && !state.touring && !folding && !state.scenic,
      state.touring && !state.paused && !folding,
      paths.length > 0 && !folding && !state.scenic,
    )
    const { distance, x, z } = current
    const u = uniforms
    u.range.value = distance
    u.center.value.set(x, z)
    u.rise.value = folding ? 1 - ease((age - foldAt) / 0.88) : reduced || resume ? 1 : ease(age / 2.45)
    canvas.style.opacity = String(ease(u.rise.value * 3))
    overlay.style.opacity = String(ease((u.rise.value - 0.66) * 3))
    const hidePins = u.rise.value < 0.8 || folding || state.scenic
    if (overlay.inert !== hidePins) overlay.inert = hidePins
    woods.visible = u.rise.value > 0.22 && distance < 1480
    streets(x, z, distance)
    castle.visible = u.rise.value > 0.3
    smoke.visible = quality !== 'Low' && distance < 360 && u.rise.value > 0.98
    lightsAtNight.visible = distance < 480 && u.rise.value > 0.98
    ocean.visible = u.rise.value > 0.025
    mist.visible = quality !== 'Low' && distance > 280
    u.roads.value = state.atlas.layers.roads && !state.scenic ? ease((1150 - distance) / 500) : 0
    u.time.value = reduced ? 0 : age
    u.shift.value = clamp(u.shift.value + dt * 1.55)
    const local = ease((1050 - distance) / 620)
    const winter = local * ease((657 - x) / 125) * ease((440 - z) / 270)
    const blizzard = ease((244 - z) / 75) * ease((Math.sin(age * 0.47) - 0.2) * 1.4)
    u.cold.value = winter * (reduced ? 0.7 : 0.88 + 0.19 * Math.sin(age * 0.46) + 0.52 * blizzard)
    snow.visible = !reduced && u.cold.value > 0.04
    const dry = local * ease((z - 775) / 145) * ease((680 - x) / 150)
    u.dry.value = dry
    const regional = (cx: number, cy: number, r: number) =>
      local * ease(1 - Math.hypot(cx - x, depth(cy) - z) / r)
    const west = regional(175, 455, 164)
    const reach = regional(290, 295, 182)
    u.alpine.value = Math.max(winter, regional(540, 520, 136), west * 0.6)
    u.valley.value = regional(345, 466, 154)
    const light =
      state.light === 'Automatic' ? Object.values(lights)[Math.floor(age / 12) % 5] : lights[state.light]
    const rate = age < 0.14 || reduced ? 1 : 1 - Math.exp(-dt * 2.1)
    u.lightLevel.value = T.MathUtils.lerp(u.lightLevel.value, light[0] * (1 - 0.21 * winter), rate)
    u.night.value = T.MathUtils.lerp(u.night.value, light[1], rate)
    u.dusk.value = T.MathUtils.lerp(u.dusk.value, light[2], rate)
    u.haze.value.lerp(
      rgb(light[3])
        .lerp(rgb(0x90a9be), winter * 0.64 * (1 - light[1]))
        .lerp(rgb(0xf9c990), dry * 0.6 * (1 - light[1])),
      rate,
    )
    u.sun.value.lerp(
      rgb(light[4])
        .lerp(rgb(0xb4d6ff), winter * 0.84)
        .lerp(rgb(0xffbe76), dry * 0.71 + west * 0.78 + reach * 0.36),
      rate,
    )
    renderer.render(scene, camera)
    layout()
  }
  frame = requestAnimationFrame(render)
  return {
    update,
    adjust: nav.adjust,
    stop: nav.stop,
    fold() {
      foldAt = age
      nav.fold()
    },
    dispose() {
      disposed = true
      if (bookmark.living) bookmark.pose = { ...current }
      cancelAnimationFrame(frame)
      listeners.abort()
      observer.disconnect()
      nav.dispose()
      scene.children.forEach((item) => {
        if (item instanceof T.Mesh || item instanceof T.Points) {
          item.geometry.dispose()
          item.material.dispose()
        }
      })
      for (const u of Object.values(uniforms))
        if (u.value instanceof T.Texture && !u.value.isRenderTargetTexture && u !== uniforms.heraldry)
          u.value.dispose()
      streetDepth.dispose()
      survey.dispose()
      banners.dispose()
      keepDepth.dispose()
      stark.dispose()
      bolton.dispose()
      shadow.dispose()
      renderer.dispose()
      // The host unmounts this canvas on exit and on a quality change.
      renderer.forceContextLoss()
    },
  }
}
