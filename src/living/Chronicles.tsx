import { useState, useEffect } from 'react'
import { characterById } from '../data/characters'
import { useAtlas } from '../state/useAtlas'
import { battles } from '../data/battles'
import { locationById } from '../data/locations'
import { keepLocationId } from '../lib/keepLocation'

// Links point only to existing cards. A person's primary season pin is not
// evidence they fought in a battle, so use names from the event text itself.
const people: Record<string, string[]> = {
  'whispering-wood': ['robb', 'jaime'],
  'green-fork': ['tywin', 'roose', 'robb'],
  oxcross: ['robb'],
  'winterfell-theon': ['theon'],
  blackwater: ['stannis', 'joffrey'],
  'fist-of-first-men': ['jeor'],
  'red-wedding': ['robb', 'catelyn'],
  'castle-black': ['jon', 'stannis'],
  'hardhome-battle': ['jon', 'nightking'],
  'stannis-winterfell': ['stannis'],
  bastards: ['jon', 'sansa', 'ramsay'],
  'meereen-bay': ['daenerys'],
  'sept-baelor': ['cersei'],
  'loot-train': ['jaime'],
  'field-of-fire': ['jaime', 'olenna'],
  'long-night': ['arya', 'nightking'],
  'kings-landing-sack': ['cersei', 'jaime'],
}
const lairs: Record<string, string> = {
  dragonstone: 'dragonmont',
  'kings-landing': 'dragonpit',
  driftmark: 'driftmark',
  meereen: 'meereen',
  valyria: 'valyria',
  harrenhal: 'harrenhal',
}
const northern = ['hardhome', 'fist', 'raven-cave', 'haunted-forest', 'frostfangs', 'thenn', 'always-winter']
const steel: Record<string, string> = {
  jon: 'longclaw',
  arya: 'needle',
  ned: 'ice',
  brienne: 'oathkeeper',
  robert: 'roberts-warhammer',
}
const heroes: Record<string, string> = {
  jon: 'jon-snow',
  arya: 'arya-stark',
  jaime: 'jaime-lannister',
  ned: 'ned-stark',
  brienne: 'brienne-of-tarth',
  drogo: 'khal-drogo',
  hound: 'sandor-clegane',
  greyworm: 'grey-worm',
  robert: 'robert-baratheon',
  tormund: 'tormund-giantsbane',
  jeor: 'jeor-mormont',
  ygritte: 'ygritte',
  gendry: 'gendry',
  oberyn: 'oberyn-martell',
  yara: 'yara-greyjoy',
  barristan: 'barristan-selmy',
  bronn: 'bronn',
  daario: 'daario-naharis',
}

export function Chronicles() {
  const { selection, season, setSelection } = useAtlas()
  const [keeps, setKeeps] = useState<Record<string, string>>({})
  const place = selection?.kind === 'location'
  useEffect(() => {
    if (place)
      void import('../data/keeps')
        .then((m) => setKeeps(Object.fromEntries(m.keeps.map((k) => [keepLocationId(k.id), k.id]))))
        .catch(() => {})
  }, [place])
  if (!selection) return null
  const { id, kind } = selection
  const event = kind === 'battle' ? battles.find((b) => b.id === id) : null
  return (
    <div className="la-links">
      {place && (
        <>
          {keeps[id] && <a href={'#/keeps/' + keeps[id]}>Keep chronicle</a>}
          {northern.includes(id) && <a href={'#/north/' + id}>True North</a>}
          {id === 'the-wall' && <a href="#/north/wall">The Wall</a>}
          {lairs[id] && <a href={'#/dragons/' + lairs[id]}>Dragon lore</a>}
          {id === 'kings-landing' && <a href="#/throne/hall">The Iron Throne</a>}
          {[
            'the-trident',
            'tower-of-joy',
            'the-eyrie',
            'riverrun',
            'storms-end',
            'harrenhal',
            'summerhall',
            'dragonstone',
            'casterly-rock',
          ].includes(id) && <a href={'#/rebellion/' + id}>The Rebellion</a>}
          {battles
            .filter((b) => b.locationId === id && b.season === season)
            .map((b) => (
              <button key={b.id} onClick={() => setSelection({ kind: 'battle', id: b.id })}>
                ⚔ {b.name}
              </button>
            ))}
        </>
      )}
      {kind === 'character' && (
        <>
          {heroes[id] && <a href={'#/heroes/' + heroes[id]}>Hall of Heroes</a>}
          {steel[id] && <a href={'#/armory/' + steel[id]}>Named steel</a>}
          {[
            'ned',
            'tyrion',
            'tywin',
            'qyburn',
            'varys',
            'littlefinger',
            'stannis',
            'barristan',
            'cersei',
            'jaime',
            'oberyn',
            'bronn',
            'davos',
            'sam',
            'brienne',
          ].includes(id) && <a href={'#/council/face-' + id}>The Council</a>}
          {['jaime', 'robert', 'joffrey', 'ned', 'cersei', 'daenerys', 'bran'].includes(id) && (
            <a href={'#/throne/face-' + id}>The Iron Throne</a>
          )}
          {id === 'daenerys' && <a href="#/dragons/drogon">Drogon</a>}
        </>
      )}
      {kind === 'house' && <a href="#/words/houses">House words</a>}
      {event && (
        <>
          <button onClick={() => setSelection({ kind: 'location', id: event.locationId })}>
            {locationById[event.locationId].name}
          </button>
          {people[id]
            ?.filter((person) => characterById[person])
            .map((person) => (
              <button key={person} onClick={() => setSelection({ kind: 'character', id: person })}>
                {characterById[person].name}
              </button>
            ))}
        </>
      )}
    </div>
  )
}
