import type { LayerState } from '../state/useAtlas'
import type { Season, Selection } from '../types'

export type Pose = { x: number; z: number; distance: number; angle: number; tilt: number; altitude: number }
export type Light = 'Sunrise' | 'Daylight' | 'Sunset' | 'Twilight' | 'Night' | 'Automatic'
export type Lens = 'Landscape' | 'Political' | 'History'
export type Quality = 'Balanced' | 'High' | 'Low'

// Keep just a bookmark across hash routes. The renderer and event listeners
// are released every time the reader leaves the map.
export const bookmark: {
  living: boolean
  pose?: Pose
  paper?: { lat: number; lng: number; zoom: number }
  season: Season
  selection: Selection | null
  layers?: LayerState
  hash?: string
  light: Light
  lens: Lens
  quality: Quality
  compare: string
  journey: boolean
  revealFor: string
} = {
  living: false,
  season: 1,
  selection: null,
  light: 'Daylight',
  lens: 'Landscape',
  quality: 'Balanced',
  compare: '',
  journey: true,
  revealFor: '',
}
