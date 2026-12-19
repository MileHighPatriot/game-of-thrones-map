// Sea level and the two river crossings cannot use the (submerged) height
// at the centre of their map pin. Keep camera and geometry on the same datum.
export function foundation(id: string, terrain: number) {
  switch (id) {
    case 'the-twins':
      return 10
    case 'braavos':
    case 'valyria':
    case 'the-trident':
    case 'blackwater-rush':
      return 0
    case 'casterly-rock':
      return 49
    case 'the-eyrie':
      return 67
    case 'pyke':
    case 'volantis':
    case 'riverrun':
    case 'pentos':
    case 'white-harbor':
    case 'kings-landing':
    case 'dragonstone':
    case 'castle-black':
      return 12
    default:
      return terrain
  }
}
