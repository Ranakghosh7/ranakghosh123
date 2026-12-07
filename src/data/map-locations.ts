export type PlaceCategory = 'current' | 'visited' | 'wishlist' | 'hometown'

export interface Place {
  name: string
  lat: number
  lng: number
  category: PlaceCategory
  description?: string
}

export interface MapLocationsData {
  currentLocation: Place
  places: Place[]
}

// Category descriptions for the legend/tooltip
export const categoryLabels: Record<PlaceCategory, string> = {
  current: 'Current Location',
  visited: 'Visited',
  wishlist: 'Want to Visit',
  hometown: 'Hometown',
}

export const mapLocations: MapLocationsData = {
  currentLocation: {
    name: 'Rome, Italy',
    lat: 41.9028,
    lng: 12.4964,
    category: 'current',
    description: 'Where I currently live',
  },
  // TODO: add my places
  places: [],
}

export default mapLocations
