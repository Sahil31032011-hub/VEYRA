const MEDIA = import.meta.env.BASE_URL + 'media/'

export type AppearanceMode = 'paint' | 'wheels'
export const baseExterior = MEDIA + 'exterior-polished.png'
export type AppearanceOption = { id: string; label: string; image: string; color?: string }
export const appearanceOptions: Record<AppearanceMode, AppearanceOption[]> = {
  paint: [
    { id: 'silver', label: 'Studio Silver', color: '#c9cfd2', image: baseExterior },
    { id: 'electric', label: 'Electric Green', color: '#edff39', image: MEDIA + 'config/electric-green.png' },
    { id: 'lime', label: 'Lime Green', color: '#9fdc32', image: MEDIA + 'config/lime-green.png' },
    { id: 'sky', label: 'Sky Blue', color: '#708fa2', image: MEDIA + 'config/sky-blue.png' },
    { id: 'graphite', label: 'Graphite', color: '#30363c', image: MEDIA + 'config/graphite.png' },
  ],
  wheels: [
    { id: 'original', label: 'Multi-spoke', image: baseExterior },
    { id: 'aero', label: 'Aero Disc', image: MEDIA + 'config/wheels-aero.png' },
    { id: 'forged', label: 'Sport Forged', image: MEDIA + 'config/wheels-forged.png' },
  ],
}

export function canUseHotspot(active: AppearanceMode | null, id: string, closing: boolean) {
  return !closing && (!active || active === id)
}
