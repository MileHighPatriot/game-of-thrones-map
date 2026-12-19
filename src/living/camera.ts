import * as T from 'three'
import { locations } from '../data/locations'
import { foundation } from './foundations'
import { viewpoint } from './viewpoints'
import { MAP_WIDTH } from '../types'
import { W, D, clamp, ease, depth } from './terrain'
import { bookmark, type Pose } from './view'

export function navigation(
  canvas: HTMLCanvasElement,
  height: (x: number, z: number) => number,
  reduced: boolean,
  interrupt: () => void,
) {
  const camera = new T.PerspectiveCamera(42, 1, 0.8, 16000)
  const focal = () => canvas.clientHeight / (2 * Math.tan((21 * Math.PI) / 180))
  const width = () => canvas.clientWidth
  const sidePanel = () => width() > 900 || (width() >= 600 && canvas.clientHeight <= 560)
  const world = (): Pose => ({
    x: W / 2,
    z: D * 0.56,
    distance: Math.max(1380, (2200 * canvas.clientHeight) / width() + 190),
    angle: 0,
    tilt: width() < 640 ? 0.38 : 0.65,
    altitude: 0,
  })
  const parchment = () => {
    const paper = bookmark.paper
    return paper
      ? {
          x: (paper.lng * W) / MAP_WIDTH,
          z: D - (paper.lat * W) / MAP_WIDTH,
          distance: (focal() * W) / MAP_WIDTH / 2 ** paper.zoom,
          tilt: 0,
          angle: 0,
          altitude: 0,
        }
      : world()
  }
  const start = parchment()
  const current = { ...(bookmark.pose ?? start) }
  let worldDistance = world().distance
  const goal = { ...current }
  let inspection: string | undefined
  let viewAspect = width() / canvas.clientHeight
  let origin = { ...goal },
    duration = 0,
    elapsed = 0,
    arc = 0
  const keys = Object.keys(goal) as (keyof Pose)[]
  function fly(next: Pose, seconds: number, lift = 0) {
    inspection = undefined
    origin = { ...current }
    Object.assign(goal, next)
    goal.angle =
      current.angle + Math.atan2(Math.sin(next.angle - current.angle), Math.cos(next.angle - current.angle))
    duration = reduced ? 0 : seconds
    elapsed = 0
    arc = lift
    if (!duration) Object.assign(current, goal)
  }
  function focus(x: number, z: number, distance = 205, angle = goal.angle, lift = distance < 150 ? 7 : 10) {
    const diff = Math.hypot(current.x - x, current.z - z)
    fly(
      {
        x,
        z,
        distance,
        altitude: Math.max(0, height(x, z)) + lift,
        angle,
        tilt: distance > 400 ? 0.81 : distance < 150 ? 1.355 : 1.24,
      },
      1.15 + Math.min(diff / 595, 1.08),
      Math.min(diff * 0.54, 540),
    )
  }
  function inspect(id: string, resize = false) {
    const { view, place } = viewpoint(id)
    const seat = { x: place.x, z: depth(place.y) }
    const [dx, dz, lift, dist, angle, tilt, fitOverride] = view
    const x = seat.x + dx,
      z = seat.z + dz
    const aspect = width() / canvas.clientHeight
    const fit =
      fitOverride ?? (id === 'winterfell' ? 1.1 : id === 'wf-crypts' ? 0.645 : id === 'wf-yard' ? 0.76 : 0.89)
    const portraitFit = place.id === 'winterfell' ? fit : Math.max(fit, id === place.id ? 1.09 : 1.01)
    const distance = dist * Math.max(1, portraitFit / aspect)
    const pitch = id === 'wf-yard' ? Math.asin(Math.min(0.93, 3.19 / distance)) : tilt
    const diff = Math.hypot(current.x - x, current.z - z)
    fly(
      { x, z, distance, angle, altitude: foundation(place.id, height(seat.x, seat.z)) + lift, tilt: pitch },
      resize ? 0 : 1.25 + Math.min(diff / 555, 1),
      Math.min(540, diff * 0.52),
    )
    inspection = id
    viewAspect = aspect
  }
  function reset() {
    fly(world(), 1.65)
  }
  function frameTrail(points: { x: number; z: number }[]) {
    if (!points.length) return
    const xs = points.map((p) => p.x),
      zs = points.map((p) => p.z)
    const left = Math.min(...xs),
      right = Math.max(...xs),
      north = Math.min(...zs),
      south = Math.max(...zs)
    const available = sidePanel() ? width() - Math.min(width() * 0.46, 460) : width()
    const vertical =
      canvas.clientHeight *
      (sidePanel() ? (canvas.clientHeight <= 560 ? 0.335 : 0.52) : canvas.clientHeight < 750 ? 0.18 : 0.24)
    const distance = Math.max(
      480,
      focal() * Math.max((right - left + 110) / (available * 0.81), (south - north + 85) / vertical),
    )
    fly({ x: (left + right) / 2, z: (south + north) / 2, distance, angle: 0, tilt: 0.27, altitude: 30 }, 1.4)
  }
  if (!bookmark.pose) {
    if (bookmark.paper && start.distance < world().distance * 0.77)
      focus(start.x, start.z, clamp(start.distance * 0.67, 165, 850))
    else fly(world(), 2.6)
  }
  function stop() {
    inspection = undefined
    duration = 0
    Object.assign(goal, current)
    interrupt()
  }
  const nearPlace = (x: number, z: number) =>
    locations.some((p) => Math.abs(p.x - x) < 39 && Math.hypot(p.x - x, depth(p.y) - z) < 39)
  function adjust(zoom: number, rotation = 0, tilt = 0) {
    inspection = undefined
    if (duration) stop()
    else interrupt()
    const close = nearPlace(goal.x, goal.z)
    goal.distance = clamp(goal.distance * zoom, close ? 3.5 : 66, world().distance * 1.15)
    goal.angle += rotation
    goal.tilt = clamp(goal.tilt + tilt, 0.03, 1.43)
  }
  const points = new Map<number, { x: number; y: number }>()
  let dragged = false
  const controller = new AbortController()
  const signal = controller.signal
  function down(e: PointerEvent) {
    stop()
    canvas.setPointerCapture(e.pointerId)
    points.set(e.pointerId, { x: e.clientX, y: e.clientY })
    dragged = points.size > 1
  }
  function move(e: PointerEvent) {
    const prev = points.get(e.pointerId)
    if (!prev) return
    const dx = e.clientX - prev.x,
      dy = e.clientY - prev.y
    if (!dragged && Math.abs(dx) + Math.abs(dy) < 4) return
    dragged = true
    const other = [...points.values()].find((v) => v !== prev)
    if (other) {
      const a = prev.x - other.x,
        b = prev.y - other.y
      const r = Math.atan2(b, a) - Math.atan2(b + dy, a + dx)
      adjust(
        Math.hypot(a, b) / Math.max(1, Math.hypot(a + dx, b + dy)),
        Math.atan2(Math.sin(r), Math.cos(r)),
        dy * 0.002,
      )
    } else if (e.buttons === 2 || e.shiftKey) adjust(1, -dx * 0.006, dy * 0.005)
    else {
      const scale = goal.distance / focal(),
        c = Math.cos(goal.angle),
        s = Math.sin(goal.angle)
      const vertical = dy / Math.cos(goal.tilt)
      goal.x = clamp(goal.x - (dx * c + vertical * s) * scale, 0, W)
      goal.z = clamp(goal.z - (vertical * c - dx * s) * scale, 0, D)
      goal.altitude = Math.max(0, height(goal.x, goal.z))
    }
    points.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }
  canvas.addEventListener('contextmenu', (e) => e.preventDefault(), { signal })
  canvas.addEventListener('pointerdown', down, { signal })
  canvas.addEventListener('pointermove', move, { signal })
  for (const name of ['pointerup', 'pointercancel'] as const)
    canvas.addEventListener(name, (e) => points.delete(e.pointerId), { signal })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      adjust(Math.exp(clamp(e.deltaY * 0.0016, -0.4, 0.4)))
    },
    { signal, passive: false },
  )
  let shiftX = 0,
    shiftY = 0
  function tick(dt: number, panel: boolean, orbit: boolean, trail: boolean) {
    if (!duration && orbit && !reduced) {
      inspection = undefined
      goal.angle += dt * 0.042
    }
    const w = width(),
      h = canvas.clientHeight
    const fitted = world()
    if (worldDistance !== fitted.distance) {
      if (goal.distance === worldDistance) fly(fitted, 0.35)
      worldDistance = fitted.distance
    }
    if (inspection && viewAspect !== w / h) inspect(inspection, true)
    let clearance = 0
    if (duration) {
      elapsed += dt
      const t = ease(elapsed / duration)
      for (const k of keys) current[k] = T.MathUtils.lerp(origin[k], goal[k], t)
      current.distance += arc * 4 * t * (1 - t)
      // Rise over curtain walls when moving between courtyard viewpoints.
      if (inspection && origin.distance < 165 && Math.min(origin.distance, goal.distance) < 69) {
        clearance = Math.min(19, arc * 3) * 4 * t * (1 - t)
      }
      if (elapsed >= duration) duration = 0
    } else for (const k of keys) current[k] = T.MathUtils.damp(current[k], goal[k], reduced ? 10000 : 13, dt)
    const { x, z, altitude, distance, angle, tilt } = current
    const horiz = distance * Math.sin(tilt)
    const a = x + horiz * Math.sin(angle),
      b = z + horiz * Math.cos(angle)
    const local = nearPlace(x, z)
    let eye = Math.max(
      height(a, b) + (local ? Math.min(12, distance * 0.08 + 1) : 12),
      altitude + distance * Math.cos(tilt),
    )
    // Keep the line of sight above intervening ridges as the camera orbits.
    if (tilt > 0.75)
      for (let i = 3; i < 18; i++) {
        const u = i / 18
        const ground = height(x + (a - x) * u, z + (b - z) * u)
        eye = Math.max(eye, altitude + (ground + (local ? Math.min(3, distance * 0.08) : 3) - altitude) / u)
      }
    camera.position.set(a, eye + clearance, b)
    camera.lookAt(x, altitude, z)
    const speed = reduced ? 10000 : 6
    shiftX = T.MathUtils.damp(shiftX, panel && sidePanel() ? Math.min(w * 0.18, 188) : 0, speed, dt)
    shiftY = T.MathUtils.damp(
      shiftY,
      panel && !sidePanel()
        ? h * (inspection && !inspection.startsWith('wf-') && inspection !== 'winterfell' ? 0.104 : 0.14)
        : trail && h <= 560
          ? h * 0.058
          : 0,
      speed,
      dt,
    )
    camera.setViewOffset(w, h, shiftX, shiftY, w, h)
    camera.updateMatrixWorld()
  }
  return {
    camera,
    current,
    inspect,
    tick,
    reset,
    frameTrail,
    focus,
    adjust,
    stop,
    fold: () => fly(parchment(), 0.88),
    dragged: () => dragged,
    dispose: () => controller.abort(),
  }
}
