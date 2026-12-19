import { Chronicles } from '../living/Chronicles'
import { useEffect, useState } from 'react'
import { fetchCharacter, fetchHouse } from '../api/iceAndFire.ts'
import { fetchPortrait } from '../api/thrones.ts'
import { battles } from '../data/battles.ts'
import { characterById } from '../data/characters.ts'
import { controlBySeason } from '../data/control.ts'
import { houseById } from '../data/houses.ts'
import { locationById, locations } from '../data/locations.ts'
import { presenceBySeason } from '../data/presence.ts'
import { regionById } from '../data/regions.ts'
import { routeById } from '../data/routes.ts'
import { siteById, sitesByParent } from '../data/sites.ts'
import { flyZoomFor } from '../map/zoom.ts'
import { seatPortraits } from '../data/portraits.ts'
import { bannerSvg } from '../lib/banners.ts'
import { compareCharacters, displayName, pinInitials, samePerson } from '../lib/people.ts'
import { useAtlas } from '../state/useAtlas.ts'
import type { Character, IceAndFireCharacter, IceAndFireHouse, ThronesPortrait } from '../types.ts'
import { CharacterBio } from './CharacterBio.tsx'

type ApiState = {
  key: string
  house: IceAndFireHouse | null
  source: 'live' | 'cache' | null
  character: IceAndFireCharacter | null
  portrait: ThronesPortrait | null
}

function emptyApi(key: string): ApiState {
  return { key, house: null, source: null, character: null, portrait: null }
}

function peopleHere(season: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8, locationId: string) {
  return presenceBySeason[season].flatMap((pin) => {
    if (pin.locationId !== locationId) return []
    const person = characterById[pin.characterId]
    return person ? [person] : []
  })
}

export function LorePanel({ living = false }: { living?: boolean }) {
  const { season, selection, setSelection, flyTo, setExpandedPresence } = useAtlas()
  const closePanel = () => {
    setSelection(null)
    setExpandedPresence(null)
  }
  const [api, setApi] = useState<ApiState | null>(null)

  const houseIdForSelection = (() => {
    if (!selection) return null
    if (selection.kind === 'house') return selection.id
    if (selection.kind === 'region') return controlBySeason[season][selection.id] ?? null
    if (selection.kind === 'character') return characterById[selection.id]?.houseId ?? null
    if (selection.kind === 'location') {
      const regionId = locationById[selection.id]?.regionId
      return regionId ? (controlBySeason[season][regionId] ?? null) : null
    }
    if (selection.kind === 'site') {
      const parentId = siteById[selection.id]?.parentId
      const regionId = parentId ? locationById[parentId]?.regionId : undefined
      return regionId ? (controlBySeason[season][regionId] ?? null) : null
    }
    return null
  })()

  const house = houseIdForSelection ? houseById[houseIdForSelection] : undefined

  const houseApiId = house?.iceAndFireId ?? null
  const characterId = selection?.kind === 'character' ? selection.id : null
  // API answers are filed under the selection they were fetched for, so a new selection
  // simply finds nothing filed yet instead of clearing state inside the effect.
  const apiKey = `${houseApiId ?? ''}|${characterId ?? ''}`

  useEffect(() => {
    let cancelled = false
    const file = (next: Partial<ApiState>) => {
      if (cancelled) return
      setApi((current) => ({ ...(current?.key === apiKey ? current : emptyApi(apiKey)), ...next }))
    }

    if (houseApiId) {
      void fetchHouse(houseApiId).then((record) => {
        if (record) file({ house: record.data, source: record.live ? 'live' : 'cache' })
      })
    }
    const character = characterId ? characterById[characterId] : undefined
    if (character?.iceAndFireId) {
      void fetchCharacter(character.iceAndFireId).then((record) => {
        if (record) file({ character: record.data })
      })
    }
    // A local portrait is already the one we want; only ask ThronesAPI when there is none.
    if (character && !character.portrait && character.thronesApiId != null) {
      void fetchPortrait(character.thronesApiId).then((shot) => {
        if (shot && samePerson(shot.fullName, character.name)) file({ portrait: shot })
      })
    }

    return () => {
      cancelled = true
    }
  }, [apiKey, houseApiId, characterId])

  const current = api?.key === apiKey ? api : null
  const apiHouse = current?.house ?? null
  const apiCharacter = current?.character ?? null
  const portrait = current?.portrait ?? null
  const source = current?.source ?? null

  if (!selection) return null

  if (selection.kind === 'region') {
    const region = regionById[selection.id]
    if (!region) return null
    const present = locations
      .filter((place) => place.regionId === region.properties.id)
      .flatMap((place) => peopleHere(season, place.id))
    return (
      <aside className="panel">
        <PanelHead
          eyebrow={`${region.properties.continent} · Season ${season}`}
          title={region.properties.name}
          onClose={closePanel}
        />
        {house && (
          <div className="banner-row" dangerouslySetInnerHTML={{ __html: bannerSvg(house.id) }} />
        )}
        <p className="panel-words">{house?.words}</p>
        <p>{region.properties.lore}</p>
        {house && (
          <p>
            Held this season by <button className="la-house" onClick={() => setSelection({ kind: 'house', id: house.id })}>{house.shortName}</button>.
          </p>
        )}
        <ApiHouseBlock house={apiHouse} source={source} />
        {present.length > 0 && (
          <PeoplePicker title="Present this season" people={present} />
        )}
      </aside>
    )
  }

  if (selection.kind === 'location') {
    const place = locationById[selection.id]
    if (!place) return null
    const present = peopleHere(season, place.id)
    return (
      <aside className="panel">
        <PanelHead
          eyebrow={`${place.kind} · ${regionById[place.regionId]?.properties.name ?? ''}`}
          title={place.name}
          onClose={closePanel}
        />
        {living && <CastleViews parentId={place.id} />}
        {seatPortraits[place.id] && (
          <img className="seat-art" src={seatPortraits[place.id]} alt="" decoding="async" />
        )}
        <p>{place.lore}</p>
        <Chronicles />
        {house && (
          <p>
            The surrounding land answers to <strong>{house.shortName}</strong> in season {season}.
          </p>
        )}
        <button
          className="dive"
          type="button"
          onClick={() => flyTo(place.x, place.y, flyZoomFor('location'))}
        >
          Fly to this place
        </button>
        <ApiHouseBlock house={apiHouse} source={source} />
        {present.length > 0 && (
          <PeoplePicker title="Present this season" people={present} />
        )}
        {!living && (sitesByParent[place.id] ?? []).length > 0 && (
          <GroundsList
            title="Inside this place"
            items={sitesByParent[place.id] ?? []}
            onPick={(site) => {
              setSelection({ kind: 'site', id: site.id })
              flyTo(site.x, site.y, flyZoomFor('site'))
            }}
          />
        )}
      </aside>
    )
  }

  if (selection.kind === 'site') {
    const site = siteById[selection.id]
    if (!site) return null
    const parent = locationById[site.parentId]
    const neighbors = (sitesByParent[site.parentId] ?? []).filter((item) => item.id !== site.id)
    return (
      <aside className="panel">
        <PanelHead
          eyebrow={`${site.kind} · ${parent?.name ?? 'Unknown keep'}`}
          title={site.name}
          onClose={closePanel}
        />
        {living && <CastleViews parentId={site.parentId} />}
        {parent && seatPortraits[parent.id] && (
          <img className="seat-art" src={seatPortraits[parent.id]} alt="" decoding="async" />
        )}
        <p>{site.lore}</p>
        {parent && (
          <p>
            Part of <strong>{parent.name}</strong>.
          </p>
        )}
        {house && (
          <p>
            The surrounding land answers to <strong>{house.shortName}</strong> in season {season}.
          </p>
        )}
        {!living && neighbors.length > 0 && (
          <GroundsList
            title="Also on these grounds"
            items={neighbors}
            onPick={(item) => {
              setSelection({ kind: 'site', id: item.id })
              flyTo(item.x, item.y, flyZoomFor('site'))
            }}
          />
        )}
      </aside>
    )
  }

  if (selection.kind === 'route') {
    const route = routeById[selection.id]
    if (!route) return null
    const mid = route.points[Math.floor(route.points.length / 2)]
    return (
      <aside className="panel">
        <PanelHead
          eyebrow={route.kind === 'road' ? 'Road' : route.kind === 'river' ? 'River' : 'The Wall'}
          title={route.name}
          onClose={closePanel}
        />
        <p>{route.lore}</p>
        {mid && (
          <button
            className="dive"
            type="button"
            onClick={() => flyTo(mid[0], mid[1], flyZoomFor('route'))}
          >
            Follow this line
          </button>
        )}
      </aside>
    )
  }

  if (selection.kind === 'house') {
    const selectedHouse = houseById[selection.id]
    if (!selectedHouse) return null
    return (
      <aside className="panel">
        <PanelHead
          eyebrow="Great house"
          title={selectedHouse.name}
          onClose={closePanel}
        />
        <div className="banner-row" dangerouslySetInnerHTML={{ __html: bannerSvg(selectedHouse.id) }} />
        <p className="panel-words">{selectedHouse.words}</p>
        <p>{selectedHouse.lore}</p>
        <Chronicles />
        <ApiHouseBlock house={apiHouse} source={source} />
      </aside>
    )
  }

  if (selection.kind === 'battle') {
    const battle = battles.find((item) => item.id === selection.id)
    if (!battle) return null
    const place = locationById[battle.locationId]
    return (
      <aside className="panel">
        <PanelHead
          eyebrow={`Battle · Season ${battle.season}`}
          title={battle.name}
          onClose={closePanel}
        />
        <p>{battle.lore}</p>
        <Chronicles />
        <p>
          <strong>Where:</strong> {place?.name ?? 'Unknown'}
        </p>
        <p>
          <strong>Factions:</strong> {battle.factions.join(', ')}
        </p>
        <p>
          <strong>Outcome:</strong> {battle.outcome}
        </p>
      </aside>
    )
  }

  if (selection.kind !== 'character') return null
  const character = characterById[selection.id]
  if (!character) return null
  const pin = presenceBySeason[season].find((item) => item.characterId === selection.id)
  const here = pin ? locationById[pin.locationId] : undefined
  const image = portrait?.imageUrl ?? character.portrait

  return (
    <aside className="panel panel-bio">
      <PanelHead
        eyebrow={house?.shortName ?? 'Wanderer'}
        title={character.name}
        onClose={closePanel}
      />
      <Chronicles />
      <CharacterBio
        showSeasonFirst={living}
        character={character}
        houseName={house?.name ?? ''}
        image={image}
        alsoHere={
          here ? (
            <PeoplePicker
              title="Also here this season"
              people={peopleHere(season, here.id).filter((person) => person.id !== character.id)}
            />
          ) : null
        }
        apiBlock={
          apiCharacter ? (
            <div className="api-block">
              <p className="eyebrow">From An API of Ice and Fire</p>
              {apiCharacter.titles.filter(Boolean).length > 0 && (
                <p>
                  <strong>Titles:</strong> {apiCharacter.titles.filter(Boolean).join(', ')}
                </p>
              )}
              {apiCharacter.aliases.filter(Boolean).length > 0 && (
                <p>
                  <strong>Aliases:</strong>{' '}
                  {apiCharacter.aliases.filter(Boolean).slice(0, 5).join(', ')}
                </p>
              )}
              {apiCharacter.born && (
                <p>
                  <strong>Born:</strong> {apiCharacter.born}
                </p>
              )}
              {apiCharacter.playedBy[0] && (
                <p>
                  <strong>Played by:</strong> {apiCharacter.playedBy[0]}
                </p>
              )}
            </div>
          ) : null
        }
      />
    </aside>
  )
}

function ApiHouseBlock({
  house,
  source,
}: {
  house: IceAndFireHouse | null
  source: 'live' | 'cache' | null
}) {
  if (!house) return null
  return (
    <div className="api-block">
      <p className="eyebrow">
        {source === 'live' ? 'Live from An API of Ice and Fire' : 'Cached Ice and Fire record'}
      </p>
      {house.words && (
        <p>
          <strong>Words:</strong> {house.words}
        </p>
      )}
      {house.coatOfArms && (
        <p>
          <strong>Arms:</strong> {house.coatOfArms}
        </p>
      )}
      {house.seats.filter(Boolean).length > 0 && (
        <p>
          <strong>Seats:</strong> {house.seats.join(', ')}
        </p>
      )}
      {house.titles.filter(Boolean).length > 0 && (
        <p>
          <strong>Titles:</strong> {house.titles.join(', ')}
        </p>
      )}
    </div>
  )
}

function PanelHead({
  eyebrow,
  title,
  onClose,
}: {
  eyebrow: string
  title: string
  onClose: () => void
}) {
  return (
    <div className="panel-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <button className="close" type="button" onClick={onClose}>
        Close
      </button>
    </div>
  )
}

function GroundsList({
  title,
  items,
  onPick,
}: {
  title: string
  items: { id: string; name: string; x: number; y: number }[]
  onPick: (item: { id: string; name: string; x: number; y: number }) => void
}) {
  return (
    <div className="people">
      <p className="eyebrow">{title}</p>
      <ul className="grounds">
        {items.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => onPick(item)}>
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PeoplePicker({ title, people }: { title: string; people: Character[] }) {
  const { season, setSelection, setExpandedPresence } = useAtlas()
  if (people.length === 0) return null
  const ordered = [...people].sort(compareCharacters)

  return (
    <div className="people">
      <p className="eyebrow">{title}</p>
      <div className="people-picker">
        {ordered.map((person) => (
          <button
            key={person.id}
            type="button"
            onClick={() => {
              setSelection({ kind: 'character', id: person.id })
              const pin = presenceBySeason[season].find((item) => item.characterId === person.id)
              if (pin) setExpandedPresence(pin.locationId)
            }}
          >
            {person.portrait ? (
              <img src={person.portrait} alt="" loading="lazy" decoding="async" width={40} height={40} />
            ) : (
              <span className="face">{pinInitials(person)}</span>
            )}
            <em>{displayName(person)}</em>
          </button>
        ))}
      </div>
    </div>
  )
}

const detailLabels: Record<string, string> = {
  winterfell: 'Gatehouse',
  'kings-landing': 'Keep gate',
  'castle-black': 'Great Hall',
  'the-wall': 'Wall walk',
  'the-eyrie': 'Upper towers',
  'casterly-rock': 'Upper ward',
  'the-twins': 'West Keep',
  riverrun: 'Gatehouse',
  harrenhal: 'Gatehouse',
  dragonstone: 'Sea gate',
  highgarden: 'Garden gate',
  'storms-end': 'Great tower',
  'white-harbor': 'Gatehouse',
  oldtown: 'Beacon',
  pyke: 'Great Keep',
  sunspear: 'Palace gate',
  braavos: 'Harbor',
  meereen: 'Colonnade',
  qarth: 'Outer gate',
  'vaes-dothrak': 'Horse gate',
  valyria: 'Sunken arches',
  pentos: 'Courtyard',
}
const siteLabels: Record<string, string> = {
  'wf-crypts': 'Crypt entrance',
  'ds-table': 'Chamber exterior',
  'eyrie-moon': 'Moon Door hall exterior',
  'cr-hall': 'Hall of Heroes exterior',
}
function CastleViews({ parentId }: { parentId: string }) {
  const { selection, setSelection, flyTo } = useAtlas()
  const place = locationById[parentId]
  function focus(detail: boolean) {
    setSelection({ kind: 'location', id: place.id })
    flyTo(place.x, place.y, flyZoomFor('location'), detail ? 'detail' : undefined)
  }
  return (
    <div className="la-links la-views" role="group" aria-label={`Explore ${place.name}`}>
      <button onClick={() => focus(false)}>Overview</button>
      <button onClick={() => focus(true)}>{detailLabels[parentId] ?? 'Close view'}</button>
      {sitesByParent[parentId]?.map((site) => (
        <button
          key={site.id}
          aria-pressed={selection?.id === site.id}
          onClick={() => {
            setSelection({ kind: 'site', id: site.id })
            flyTo(site.x, site.y, flyZoomFor('site'))
          }}
        >
          {siteLabels[site.id] ?? site.name}
        </button>
      ))}
    </div>
  )
}
