// Keeps whose atlas pin is the surrounding city rather than a pin of their own.
const keepLocationAlias: Record<string, string> = {
  'red-keep': 'kings-landing',
  'new-castle': 'white-harbor',
  hightower: 'oldtown',
}

export function keepLocationId(id: string): string {
  return keepLocationAlias[id] ?? id
}
