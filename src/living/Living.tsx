import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useAtlas } from '../state/useAtlas'
import { locationById, locations, majorLocationIds } from '../data/locations'
import { battles } from '../data/battles'
import { characterById, characters } from '../data/characters'
import { controlBySeason } from '../data/control'
import { houseById } from '../data/houses'
import { regionFeatures } from '../data/regions'
import { presenceBySeason } from '../data/presence'
import { SEASON_META } from '../data/seasons'
import { sigilSrc } from '../lib/banners'
import { bookmark, type Light, type Quality, type Lens } from './view'
import { routeFor, locate } from './history'
import type { createEngine, Settings } from './engine'

const tour = [
  'castle-black',
  'winterfell',
  'the-eyrie',
  'kings-landing',
  'highgarden',
  'sunspear',
  'valyria',
  'meereen',
  'braavos',
  'dragonstone',
]
const capitals = [
  'winterfell',
  'kings-landing',
  'braavos',
  'meereen',
  'sunspear',
  'casterly-rock',
  'the-eyrie',
  'castle-black',
  'highgarden',
  'valyria',
  'qarth',
  'vaes-dothrak',
  'pentos',
]
const ordered = [...locations].sort((a, b) => rank(a.id) - rank(b.id))
function rank(id: string) {
  const index = capitals.indexOf(id)
  return index < 0 ? (majorLocationIds.has(id) ? 20 : 30) : index
}
type Engine = ReturnType<typeof createEngine>

export function Living({ fallback, folding }: { fallback: () => void; folding: boolean }) {
  const atlas = useAtlas()
  const { selection, setSelection, season, layers, setPlaying, fitWorld } = atlas
  const root = useRef<HTMLDivElement>(null)
  const engine = useRef<Engine | null>(null)
  const [ready, setReady] = useState(false)
  const [quality, setQuality] = useState(bookmark.quality)
  const [light, setLight] = useState(bookmark.light)
  const [lens, setLens] = useState(bookmark.lens)
  const [compare, setCompare] = useState(bookmark.compare)
  const [journey, setJourney] = useState(bookmark.journey)
  const [revealFor, setRevealFor] = useState(bookmark.revealFor)
  const [overview, setOverview] = useState(0)
  const [stop, setStop] = useState(-1)
  const [paused, setPaused] = useState(false)
  const [options, setOptions] = useState(false)
  const [scenic, setScenic] = useState(false)
  useEffect(() => {
    function toggle(e: KeyboardEvent) {
      if (e.metaKey || e.altKey || e.ctrlKey || e.repeat || e.defaultPrevented) return
      if (
        e.target instanceof HTMLElement &&
        (e.target.matches('input,textarea,select') || e.target.isContentEditable)
      )
        return
      if (e.key.toLowerCase() === 'h' || (scenic && e.key === 'Escape')) {
        e.stopPropagation()
        setOptions(false)
        setScenic(!scenic)
      }
    }
    window.addEventListener('keydown', toggle, true)
    return () => window.removeEventListener('keydown', toggle, true)
  }, [scenic])
  const touring = stop >= 0
  const place = touring ? locationById[tour[stop]] : null
  const selected = locate(selection, season)
  const person = selection?.kind === 'character' ? selection.id : ''
  const travelling = person && layers.characters
  const settings = useRef<Settings>({ atlas, light, lens, touring, overview, paused, scenic })
  useLayoutEffect(() => {
    Object.assign(bookmark, { quality, light, lens, journey, compare, revealFor })
    settings.current = { atlas, light, lens, touring, overview, paused, scenic }
    engine.current?.update(settings.current)
  })
  useEffect(() => {
    let cancelled = false
    void import('./engine')
      .then(async ({ createEngine, loadMaterials }) => {
        const paper = document.querySelector<HTMLImageElement>('.leaflet-image-layer')
        const [images] = await Promise.all([loadMaterials(), paper?.decode()])
        if (cancelled || !root.current) return
        engine.current = createEngine(
          root.current,
          quality,
          settings.current,
          images,
          () => {
            setPaused(true)
            settings.current.atlas.setPlaying(false)
          },
          fallback,
        )
        setReady(true)
      })
      .catch((error) => {
        if (!cancelled) {
          console.warn('Living Atlas unavailable', error)
          fallback()
        }
      })
    return () => {
      cancelled = true
      engine.current?.dispose()
      engine.current = null
    }
  }, [quality, fallback])

  useEffect(() => {
    if (folding) engine.current?.fold()
  }, [folding])

  function visit(index: number) {
    setOptions(false)
    setPlaying(false)
    setPaused(false)
    if (index >= tour.length || index < 0) {
      setStop(-1)
      fitWorld()
      return
    }
    setStop(index)
    setSelection({ kind: 'location', id: tour[index] })
  }
  useEffect(() => {
    if (!touring || folding) return
    if (selection?.kind !== 'location' || selection.id !== tour[stop]) {
      setStop(-1)
      return
    }
    if (paused) return
    const timer = setTimeout(() => visit(stop + 1), 8100)
    return () => clearTimeout(timer)
    // Stop changes drive the tour. The atlas setters used by visit are stable.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [stop, paused, selection, touring, folding])

  const adjust = (zoom: number, turn = 0, tilt = 0) => engine.current?.adjust(zoom, turn, tilt)
  const complete = revealFor === person
  const limit = complete && journey ? 8 : season
  const ids = travelling ? [person, ...(compare && compare !== person ? [compare] : [])] : []
  return (
    <div
      ref={root}
      inert={folding}
      className={'la-world' + (touring ? ' la-touring' : '') + (scenic ? ' la-scenic' : '')}
    >
      <canvas key={quality} aria-label="Living Atlas terrain" onPointerDown={() => setOptions(false)} />
      {scenic && (
        <button className="la-return" onClick={() => setScenic(false)} title="Show controls (H or Escape)">
          Show controls
        </button>
      )}
      {!ready && (
        <div className="la-loading" role="status">
          Raising the realms…
        </div>
      )}
      <div className="la-pins" aria-label="Map locations">
        <div className="la-chart" aria-hidden="true">
          <span>Westeros</span>
          <span>Essos</span>
        </div>
        {!touring && (
          <>
            {ids.map((id, i) => {
              const stops = routeFor(id, limit).filter((p) => journey || p.season === season)
              return (
                <div key={id} className={i ? 'la-other' : 'la-primary'}>
                  <svg aria-hidden="true">
                    <path data-trail={stops.map(({ place: p }) => p.x + ',' + p.y).join(' ')} />
                  </svg>
                  {stops
                    .slice()
                    .reverse()
                    .map(({ place: p, season: s }) => (
                      <button
                        key={s}
                        data-map-x={p.x}
                        data-map-y={p.y}
                        data-width={p.name.length * 4 + 28}
                        className="la-stop"
                        onClick={() => {
                          setPlaying(false)
                          atlas.setSeason(s)
                          if (id !== person) {
                            setCompare(person)
                            setSelection({ kind: 'character', id })
                            if (complete) setRevealFor(id)
                          }
                          atlas.flyTo(p.x, p.y)
                        }}
                        title={characterById[id].name + ' · ' + p.name}
                      >
                        <span>S{s}</span>
                        <span className="la-stop-name"> · {p.name}</span>
                      </button>
                    ))}
                </div>
              )
            })}
            {!travelling &&
              layers.battles &&
              battles
                .filter((b) => b.season === season)
                .map((b) => {
                  const p = locationById[b.locationId]
                  return (
                    p && (
                      <button
                        key={b.id}
                        data-map-x={p.x}
                        data-map-y={p.y}
                        data-offset="-27"
                        data-close="-78"
                        data-width="17"
                        data-max={
                          lens === 'History' || (selection?.kind === 'battle' && selection.id === b.id)
                            ? 10000
                            : 860
                        }
                        className={
                          'la-battle' +
                          (selection?.kind === 'battle' && selection.id === b.id ? ' current' : '')
                        }
                        onClick={() => {
                          setSelection({ kind: 'battle', id: b.id })
                          atlas.flyTo(p.x, p.y, 1.55)
                        }}
                        title={b.name}
                        aria-label={b.name}
                      >
                        ⚔
                      </button>
                    )
                  )
                })}
            {!travelling &&
              lens === 'Political' &&
              layers.banners &&
              regionFeatures.map(({ properties: r }) => {
                const house = houseById[controlBySeason[season][r.id]]
                return (
                  house && (
                    <button
                      key={r.id + house.id}
                      data-map-x={r.banner[0]}
                      data-map-y={r.banner[1]}
                      data-width="21"
                      className="la-banner"
                      title={house.name}
                      onClick={() => setSelection({ kind: 'region', id: r.id })}
                    >
                      <img src={sigilSrc(house.id)} alt={house.shortName} />
                    </button>
                  )
                )
              })}
            {!travelling &&
              ordered.map((p) => {
                const count = layers.characters
                  ? presenceBySeason[season].filter((pin) => pin.locationId === p.id).length
                  : 0
                const active = p.x === selected?.x && p.y === selected?.y
                if (!layers.places && !count && !active) return null
                const max = active || rank(p.id) < 13 ? 10000 : rank(p.id) === 20 || count ? 970 : 500
                return (
                  <button
                    key={p.id}
                    data-map-x={p.x}
                    data-map-y={p.y}
                    data-max={max}
                    data-offset="16"
                    data-close={active ? 172 : 72}
                    data-width={p.name.length * 4.5 + 16}
                    className={'la-location' + (active ? ' current' : '')}
                    onClick={() => {
                      setSelection({ kind: 'location', id: p.id })
                      atlas.flyTo(p.x, p.y, 1.5)
                    }}
                  >
                    {p.name}
                    {count > 0 && <small title={count + ' characters'}>{count}</small>}
                  </button>
                )
              })}
          </>
        )}
      </div>
      <div className="la-compass">
        <button aria-label="World view" title="World view" onClick={() => visit(-1)}>
          <span className="la-needle">
            <b>N</b>
            <svg viewBox="0 0 60 60" aria-hidden="true">
              <circle cx="30" cy="30" r="25" fill="none" stroke="currentColor" strokeDasharray="1 3" />
              <path d="M30 3 35 25 56 30 35 35 30 57 25 35 4 30 25 25Z" fill="#977342" stroke="#f0d698" />
              <path d="M30 3V30L25 25ZM30 30H56L35 35ZM30 30V57L25 35ZM30 30H4L25 25Z" fill="#ffe7af" />
            </svg>
          </span>
        </button>
        <button onClick={() => visit(-1)}>World</button>
      </div>
      <div className="la-move">
        <button onClick={() => adjust(0.74)} aria-label="Zoom in">
          +
        </button>
        <button onClick={() => adjust(1.35)} aria-label="Zoom out">
          −
        </button>
        <button onClick={() => adjust(1, -0.4)} aria-label="Rotate left">
          ↶
        </button>
        <button onClick={() => adjust(1, 0.4)} aria-label="Rotate right">
          ↷
        </button>
      </div>
      {place ? (
        <section className="la-story" key={place.id}>
          <small>
            Journey Through the Known World · {stop + 1} / {tour.length}
          </small>
          <h2>{place.name}</h2>
          <p>{place.lore}</p>
          <button
            onClick={() => {
              if (paused) atlas.flyTo(place.x, place.y)
              else engine.current?.stop()
              setPaused(!paused)
            }}
          >
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button onClick={() => visit(stop + 1)}>Skip</button>
          <button onClick={() => visit(-1)}>Exit</button>
        </section>
      ) : (
        <div className="la-dock">
          {options && (
            <div className="la-options">
              <label>
                Light
                <select aria-label="Light" value={light} onChange={(e) => setLight(e.target.value as Light)}>
                  {['Sunrise', 'Daylight', 'Sunset', 'Twilight', 'Night', 'Automatic'].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label>
                View
                <select aria-label="View" value={lens} onChange={(e) => setLens(e.target.value as Lens)}>
                  {['Landscape', 'Political', 'History'].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label>
                Detail
                <select
                  aria-label="Detail"
                  value={quality}
                  onChange={(e) => {
                    setReady(false)
                    setQuality(e.target.value as Quality)
                  }}
                >
                  {['Low', 'Balanced', 'High'].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <div>
                <button onClick={() => adjust(1, 0, -0.28)}>Overhead</button>
                <button onClick={() => adjust(1, 0, 0.28)}>Horizon</button>
              </div>
              <button
                onClick={() => {
                  setOptions(false)
                  setScenic(true)
                }}
              >
                Hide controls · H
              </button>
              <p>
                Drag to move. Pinch or scroll to zoom. Twist or Shift-drag to orbit. Relief is an artistic
                interpretation.
              </p>
            </div>
          )}
          {travelling && (
            <div className="la-journey">
              <span>
                {characterById[person]?.name} ·{' '}
                {selected && 'name' in selected ? String(selected.name) : 'No pin this season'}
              </span>
              <div>
                <button
                  onClick={() => {
                    setPlaying(!atlas.playing)
                    if (!atlas.playing && season === 8) atlas.setSeason(1)
                  }}
                >
                  {atlas.playing ? 'Pause' : '▶ Follow'}
                </button>
                <select
                  aria-label="Journey range"
                  value={journey ? (complete ? 'all' : 'past') : 'one'}
                  onChange={(e) => {
                    setJourney(e.target.value !== 'one')
                    setRevealFor(e.target.value === 'all' ? person : '')
                    if (e.target.value !== 'one') setOverview((i) => i + 1)
                  }}
                >
                  <option value="one">Season {season} only</option>
                  <option value="past">To S{season}</option>
                  <option value="all">All 8 seasons</option>
                </select>
                <button
                  onClick={() => {
                    setPlaying(false)
                    setOverview((i) => i + 1)
                  }}
                >
                  See route
                </button>
                <select
                  aria-label="Compare with"
                  value={compare === person ? '' : compare}
                  onChange={(e) => {
                    setCompare(e.target.value)
                    setOverview((i) => i + 1)
                  }}
                >
                  <option value="">Compare…</option>
                  {characters
                    .filter((c) => c.id !== person && routeFor(c.id, limit).length)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>
              <small>
                {journey
                  ? 'Season pins · Illustrative connections'
                  : 'Only documented seasonal locations are shown'}
              </small>
            </div>
          )}
          {!travelling && (lens === 'History' || atlas.playing) && (
            <p className="la-summary" key={season}>
              {SEASON_META[season].caption}
            </p>
          )}
          <div className="la-strip">
            <button onClick={() => visit(0)} title="Journey Through the Known World">
              <span>▶</span> Start tour
            </button>
            <button
              title="Light, view and graphics settings"
              aria-expanded={options}
              onClick={() => setOptions(!options)}
            >
              <span>{light === 'Night' ? '☾' : '☼'}</span> {light} · {lens} ▴
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
