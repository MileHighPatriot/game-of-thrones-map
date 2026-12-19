import { useLayoutEffect, useCallback, useMemo, useState, type ReactNode } from 'react'
import { battles } from '../data/battles'
import { bookmark } from '../living/view'
import type { FlyTarget, LayerKey, Season, Selection } from '../types.ts'
import { AtlasContext, type AtlasContextValue, type LayerState } from './useAtlas.ts'

const initialLayers: LayerState = {
  regions: true,
  places: true,
  roads: true,
  banners: true,
  battles: true,
  characters: true,
}

export function AtlasProvider({ children }: { children: ReactNode }) {
  const [season, changeSeason] = useState<Season>(bookmark.season)
  const [selection, setSelection] = useState<Selection | null>(bookmark.selection)
  const [layers, setLayers] = useState<LayerState>(bookmark.layers ?? initialLayers)
  const [zoom, setZoom] = useState(0)
  const [flyTarget, setFlyTarget] = useState<FlyTarget | null>(null)
  const [fitNonce, setFitNonce] = useState(0)
  const [expandedPresence, setExpandedPresence] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)

  useLayoutEffect(() => {
    Object.assign(bookmark, { season, selection, layers })
  }, [season, selection, layers])

  const setSeason = useCallback((next: Season) => {
    changeSeason(next)
    setSelection((current) =>
      current?.kind === 'battle' && battles.find((b) => b.id === current.id)?.season !== next
        ? null
        : current,
    )
  }, [])

  const toggleLayer = useCallback(
    (key: LayerKey) => setLayers((current) => ({ ...current, [key]: !current[key] })),
    [],
  )
  const flyTo = useCallback(
    (x: number, y: number, nextZoom = 1.4, view?: FlyTarget['view']) =>
      setFlyTarget({ x, y, zoom: nextZoom, view }),
    [],
  )
  const fitWorld = useCallback(() => {
    setSelection(null)
    setExpandedPresence(null)
    setFitNonce((count) => count + 1)
  }, [])

  const value = useMemo<AtlasContextValue>(
    () => ({
      season,
      setSeason,
      selection,
      setSelection,
      layers,
      toggleLayer,
      zoom,
      setZoom,
      flyTarget,
      flyTo,
      fitNonce,
      fitWorld,
      expandedPresence,
      setExpandedPresence,
      playing,
      setPlaying,
    }),
    [
      season,
      setSeason,
      selection,
      layers,
      toggleLayer,
      zoom,
      flyTarget,
      flyTo,
      fitNonce,
      fitWorld,
      expandedPresence,
      playing,
    ],
  )

  return <AtlasContext.Provider value={value}>{children}</AtlasContext.Provider>
}
