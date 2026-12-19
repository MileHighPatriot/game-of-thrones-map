import { useMemo, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { battles } from '../data/battles.ts'
import { characters } from '../data/characters.ts'
import { houses } from '../data/houses.ts'
import { locationById, locations } from '../data/locations.ts'
import { presenceBySeason } from '../data/presence.ts'
import { regionFeatures } from '../data/regions.ts'
import { routes } from '../data/routes.ts'
import { sites } from '../data/sites.ts'
import { characterMatchesQuery, initials } from '../lib/people.ts'
import { flyZoomFor } from '../map/zoom.ts'
import { useAtlas } from '../state/useAtlas.ts'
import type { Selection } from '../types.ts'

type Hit = {
  id: string
  label: string
  kind: Selection['kind']
  x: number
  y: number
  portrait?: string | null
  score?: number
  blurb?: string
}

export function SearchBox() {
  const { season, setSeason, setSelection, flyTo, setExpandedPresence } = useAtlas()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(true)
  const listRef = useRef<HTMLUListElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const hits = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (needle.length < 2) return []

    const results: Hit[] = []

    for (const region of regionFeatures) {
      if (region.properties.name.toLowerCase().includes(needle)) {
        results.push({
          id: region.properties.id,
          label: region.properties.name,
          kind: 'region',
          x: region.properties.banner[0],
          y: region.properties.banner[1],
        })
      }
    }

    for (const place of locations) {
      if (place.name.toLowerCase().includes(needle)) {
        results.push({
          id: place.id,
          label: place.name,
          kind: 'location',
          x: place.x,
          y: place.y,
        })
      }
    }

    for (const site of sites) {
      if (site.name.toLowerCase().includes(needle)) {
        results.push({
          id: site.id,
          label: site.name,
          kind: 'site',
          x: site.x,
          y: site.y,
        })
      }
    }

    for (const route of routes) {
      if (route.name.toLowerCase().includes(needle)) {
        const mid = route.points[Math.floor(route.points.length / 2)]
        results.push({
          id: route.id,
          label: route.name,
          kind: 'route',
          x: mid?.[0] ?? 800,
          y: mid?.[1] ?? 450,
        })
      }
    }

    for (const house of houses) {
      if (
        house.name.toLowerCase().includes(needle) ||
        house.shortName.toLowerCase().includes(needle)
      ) {
        const seat = house.seatLocationId ? locationById[house.seatLocationId] : undefined
        results.push({
          id: house.id,
          label: house.name,
          kind: 'house',
          x: seat?.x ?? 800,
          y: seat?.y ?? 450,
        })
      }
    }

    for (const character of characters) {
      if (characterMatchesQuery(character, needle)) {
        const pin = presenceBySeason[season].find((item) => item.characterId === character.id)
        const place = pin ? locationById[pin.locationId] : undefined
        results.push({
          id: character.id,
          label: character.name,
          kind: 'character',
          x: place?.x ?? 800,
          y: place?.y ?? 450,
          portrait: character.portrait,
          score: character.score,
          blurb: character.lore,
        })
      }
    }

    for (const battle of battles) {
      if (battle.name.toLowerCase().includes(needle)) {
        const place = locationById[battle.locationId]
        results.push({
          id: battle.id,
          label: `${battle.name} (S${battle.season})`,
          kind: 'battle',
          x: place?.x ?? 800,
          y: place?.y ?? 450,
        })
      }
    }

    results.sort((a, b) => {
      const rank = (hit: Hit) => {
        const label = hit.label.toLowerCase()
        if (label === needle) return 0
        if (hit.kind === 'character' && label.startsWith(needle)) return 1
        if (hit.kind === 'character') return 2
        if (label.startsWith(needle)) return 3
        return 4
      }
      return rank(a) - rank(b)
    })

    return results.slice(0, 10)
  }, [query, season])

  const pick = (hit: Hit) => {
    if (hit.kind === 'battle') {
      const battle = battles.find(b => b.id === hit.id)
      if (battle) setSeason(battle.season)
    }
    setSelection({ kind: hit.kind, id: hit.id })
    if (hit.kind === 'character') {
      const pin = presenceBySeason[season].find((item) => item.characterId === hit.id)
      setExpandedPresence(pin?.locationId ?? null)
    } else if (hit.kind === 'location') {
      setExpandedPresence(hit.id)
    } else {
      setExpandedPresence(null)
    }
    flyTo(hit.x, hit.y, flyZoomFor(hit.kind))
    setQuery('')
  }

  const resultButtons = () => [...(listRef.current?.querySelectorAll('button') ?? [])]

  /** Up and down walk the results; Enter takes the focused one (or the first from the box). */
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      if (!query) return
      event.stopPropagation()
      setQuery('')
      inputRef.current?.focus()
      return
    }
    if (event.key === 'Enter' && event.target === inputRef.current && hits[0]) {
      event.preventDefault()
      pick(hits[0])
      return
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const buttons = resultButtons()
    if (buttons.length === 0) return
    event.preventDefault()
    event.stopPropagation()
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement)
    if (event.key === 'ArrowDown') {
      buttons[Math.min(at + 1, buttons.length - 1)]?.focus()
    } else if (at <= 0) {
      inputRef.current?.focus()
    } else {
      buttons[at - 1]?.focus()
    }
  }

  // The list closes when focus leaves the search box, and comes back when it returns.
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return
    setOpen(false)
  }

  const showList = open && hits.length > 0

  return (
    <div className="search" onKeyDown={onKeyDown} onBlur={onBlur} onFocus={() => setOpen(true)}>
      <input
        ref={inputRef}
        type="search"
        placeholder="Search…"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        aria-label="Search the atlas"
        aria-expanded={showList}
        aria-controls="atlas-search-results"
      />
      {showList && (
        // Mouse presses keep focus in the box, so a click on a result is never lost to blur.
        <ul id="atlas-search-results" ref={listRef} onMouseDown={(event) => event.preventDefault()}>
          {hits.map((hit) => (
            <li key={`${hit.kind}-${hit.id}`}>
              <button type="button" onClick={() => pick(hit)}>
                {hit.kind === 'character' ? (
                  <span className="search-bio">
                    {hit.portrait ? (
                      <img src={hit.portrait} alt="" decoding="async" />
                    ) : (
                      <span className="search-face">{initials(hit.label)}</span>
                    )}
                    <span className="search-bio-copy">
                      <span className="search-bio-top">
                        <em>{hit.kind}</em>
                        <strong>{hit.label}</strong>
                        {hit.score != null && (
                          <span className="search-score">{hit.score}</span>
                        )}
                      </span>
                      {hit.blurb && <span className="search-blurb">{hit.blurb}</span>}
                    </span>
                  </span>
                ) : (
                  <>
                    <em>{hit.kind}</em>
                    {hit.label}
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
