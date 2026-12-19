import { battles } from '../data/battles'
import { houseById } from '../data/houses'
import { locationById } from '../data/locations'
import { presenceBySeason } from '../data/presence'
import { regionById } from '../data/regions'
import { routeById } from '../data/routes'
import { siteById } from '../data/sites'
import type { Season, Selection } from '../types'

export const seasons: Season[] = [1, 2, 3, 4, 5, 6, 7, 8]
export function routeFor(id: string, limit: Season) {
  return seasons
    .filter((s) => s <= limit)
    .flatMap((s) => {
      const pin = presenceBySeason[s].find((p) => p.characterId === id)
      const place = pin && locationById[pin.locationId]
      return place ? [{ season: s, place }] : []
    })
}

export function locate(selection: Selection | null, season: Season) {
  if (!selection) return
  const { id, kind } = selection
  if (kind === 'character') return routeFor(id, season).find((p) => p.season === season)?.place
  if (kind === 'location') return locationById[id]
  if (kind === 'site') return siteById[id]
  if (kind === 'battle') return locationById[battles.find((b) => b.id === id)?.locationId ?? '']
  if (kind === 'house') return locationById[houseById[id]?.seatLocationId ?? '']
  const points = routeById[id]?.points
  const xy = kind === 'region' ? regionById[id]?.properties.banner : points?.[Math.floor(points.length / 2)]
  if (xy) return { x: xy[0], y: xy[1] }
}
