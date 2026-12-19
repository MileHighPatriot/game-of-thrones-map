import { prefersReducedMotion } from '../lib/motion'
import { bookmark } from '../living/view'
import { Living } from '../living/Living'
import '../living/living.css'
import { useState, useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { locationById } from '../data/locations.ts'
import { parseAtlasFocus, parseHash } from '../lib/hashRoute.ts'
import { AtlasMap } from '../map/AtlasMap.tsx'
import { flyZoomFor } from '../map/zoom.ts'
import { AtlasProvider } from '../state/AtlasContext.tsx'
import { useAtlas } from '../state/useAtlas.ts'
import type { Season } from '../types.ts'
import { Keybinds } from '../ui/Keybinds.tsx'
import { LayerToggles } from '../ui/LayerToggles.tsx'
import { LorePanel } from '../ui/LorePanel.tsx'
import { MapHud } from '../ui/MapHud.tsx'
import { SearchBox } from '../ui/SearchBox.tsx'
import { SeasonSlider } from '../ui/SeasonSlider.tsx'
import { MAIN_ID, SiteNav } from '../ui/SiteNav.tsx'

function HashFocus() {
  const atlas = useAtlas()
  const atlasRef = useRef(atlas)
  useLayoutEffect(() => {
    atlasRef.current = atlas
  })

  useEffect(() => {
    const apply = () => {
      if (parseHash() !== 'atlas' || bookmark.hash === location.hash) return
      bookmark.hash = location.hash
      const { id, season } = parseAtlasFocus()
      if (!id) return
      const { setSelection, flyTo, setExpandedPresence, setSeason } = atlasRef.current
      if (season) setSeason(season as Season)
      const place = locationById[id]
      if (!place) return
      bookmark.pose = undefined
      setSelection({ kind: 'location', id: place.id })
      setExpandedPresence(place.id)
      flyTo(place.x, place.y, flyZoomFor('location'))
    }
    const timer = window.setTimeout(apply, 120)
    window.addEventListener('hashchange', apply)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('hashchange', apply)
    }
  }, [])

  return null
}

function AtlasLore({ living }: { living: boolean }) {
  const { selection } = useAtlas()
  return <LorePanel living={living} key={selection?.kind + '-' + selection?.id} />
}

/** The whole Atlas: its state, the overlay nav, and the map. Loaded as its own chunk. */
export function AtlasPage() {
  const [living, setLiving] = useState(bookmark.living)
  const [folding, setFolding] = useState(false)
  useEffect(() => {
    if (!folding) return
    const timer = window.setTimeout(() => {
      setLiving(false)
      setFolding(false)
    }, 920)
    return () => window.clearTimeout(timer)
  }, [folding])
  const [failed, setFailed] = useState(false)
  const fallback = useCallback(() => {
    bookmark.living = false
    bookmark.pose = undefined
    setLiving(false)
    setFolding(false)
    setFailed(true)
  }, [])
  return (
    <AtlasProvider>
      <SiteNav current="atlas" overlay />
      <HashFocus />
      <Keybinds />
      <main
        id={MAIN_ID}
        tabIndex={-1}
        className={living ? 'map-stage is-living' : 'map-stage'}
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}map/void.jpg)` }}
      >
        <div className="paper-layer" inert={living}>
          <AtlasMap />
        </div>
        {living && <Living fallback={fallback} folding={folding} />}
        {failed && (
          <button className="la-error" role="alert" onClick={() => setFailed(false)}>
            3D is unavailable. The illustrated atlas is still open. ×
          </button>
        )}
        <div className="map-vignette" aria-hidden="true" />
        <div className="chrome-top">
          <SearchBox />
          <button
            type="button"
            className="la-toggle"
            disabled={folding}
            onClick={() => {
              setFailed(false)
              bookmark.pose = undefined
              bookmark.living = !living
              if (living && !prefersReducedMotion()) setFolding(true)
              else setLiving(!living)
            }}
          >
            <svg
              width="26"
              height="21"
              viewBox="0 0 30 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path d="M1 20 10 6l4 6 5-10 10 18H1ZM7 11l3 1 2-2m3 0 3-1 2 3 3-3M10 20l4-8" />
              <circle cx="6" cy="5" r="2" />
            </svg>
            {living ? 'Parchment' : 'The Living Atlas'}
          </button>
        </div>
        <div className="chrome-tools">
          <LayerToggles living={living} />
          <SeasonSlider />
        </div>
        <AtlasLore living={living} />
        {!living && <MapHud />}
      </main>
    </AtlasProvider>
  )
}
