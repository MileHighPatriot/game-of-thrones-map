import * as T from 'three'
import { controlBySeason } from '../data/control'
import { regionPaint, sigilSrc } from '../lib/banners'
import type { Season } from '../types'
import { shields } from './architecture'

// One small texture for the flags on all the keeps. Repaint only when the
// season changes. A missing crest leaves the banner in its house colours.
export function standards() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const ctx = canvas.getContext('2d')!
  const texture = new T.CanvasTexture(canvas)
  const sources = new Map<string, HTMLImageElement>()
  let current: Season | undefined
  function change(season: Season) {
    if (current === season) return
    current = season
    shields.forEach((region, index) => {
      const side = 204
      const x = (index % 5) * side,
        y = Math.floor(index / 5) * side
      const owner =
        region === 'baratheon-ds'
          ? season > 6
            ? 'targaryen'
            : region
          : (controlBySeason[season][region] ?? region)
      ctx.fillStyle = regionPaint(owner).fill
      ctx.fillRect(x, y, side, side)
      let crest = sources.get(owner)
      if (!crest) {
        crest = new Image()
        crest.src = sigilSrc(owner)
        sources.set(owner, crest)
      }
      const image = crest
      image
        .decode()
        .then(() => {
          if (current !== season) return
          ctx.drawImage(image, x + 8, y + 13, 188, 179)
          texture.needsUpdate = true
        })
        .catch(() => {})
    })
    texture.needsUpdate = true
  }
  return {
    texture,
    change,
    dispose() {
      current = undefined
      sources.clear()
    },
  }
}
